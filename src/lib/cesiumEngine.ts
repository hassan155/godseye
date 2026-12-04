import {
  BillboardCollection,
  BoundingSphere,
  Cartesian2,
  Cartesian3,
  Cartographic,
  Color,
  CustomDataSource,
  Ellipsoid,
  HeadingPitchRange,
  HorizontalOrigin,
  ImageryLayer,
  LabelStyle,
  Math as CesiumMath,
  ScreenSpaceEventHandler,
  ScreenSpaceEventType,
  UrlTemplateImageryProvider,
  VerticalOrigin,
  Viewer,
  createGooglePhotorealistic3DTileset,
} from 'cesium'
import { cameraMarkerDataUri } from './markers'
import type { GlobeEngine, GlobeEngineOptions } from './engine'
import { tokens } from '../tokens'

const WORLD_HEIGHT = 20000000

function position(latitude: number, longitude: number, height = 0): Cartesian3 {
  return Cartesian3.fromDegrees(longitude, latitude, height)
}

function getCoordinate(viewer: Viewer, point: Cartesian2): { latitude: number; longitude: number } | null {
  const cartesian = viewer.scene.pickPositionSupported
    ? viewer.scene.pickPosition(point)
    : viewer.camera.pickEllipsoid(point, Ellipsoid.WGS84)
  if (!cartesian) return null
  const coordinate = Cartographic.fromCartesian(cartesian)
  return { latitude: CesiumMath.toDegrees(coordinate.latitude), longitude: CesiumMath.toDegrees(coordinate.longitude) }
}

export async function createCesiumEngine(container: HTMLDivElement, options: GlobeEngineOptions): Promise<GlobeEngine> {
  const imagery = new UrlTemplateImageryProvider({
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    credit: '© OpenStreetMap contributors',
    maximumLevel: 19,
  })
  const viewer = new Viewer(container, {
    baseLayer: new ImageryLayer(imagery),
    baseLayerPicker: false,
    geocoder: false,
    homeButton: false,
    sceneModePicker: false,
    navigationHelpButton: false,
    animation: false,
    timeline: false,
    fullscreenButton: false,
    infoBox: false,
    selectionIndicator: false,
    requestRenderMode: true,
  })
  viewer.scene.globe.baseColor = Color.fromCssColorString(tokens.color.primary)
  viewer.scene.globe.enableLighting = true
  viewer.scene.screenSpaceCameraController.minimumZoomDistance = 120
  viewer.scene.screenSpaceCameraController.maximumZoomDistance = 35000000
  viewer.camera.setView({ destination: position(20, 0, WORLD_HEIGHT) })
  const cameras = new CustomDataSource('public-cameras')
  const selected = new CustomDataSource('selected-location')
  await viewer.dataSources.add(cameras)
  await viewer.dataSources.add(selected)
  const markerLayer = viewer.scene.primitives.add(new BillboardCollection({ scene: viewer.scene }))
  const handler = new ScreenSpaceEventHandler(viewer.scene.canvas)
  let destroyed = false
  let previousHover: { x: number; y: number; time: number } | null = null

  handler.setInputAction((event: { position: Cartesian2 }) => {
    const picked = viewer.scene.pick(event.position)
    const id = picked?.id
    const cameraId = id?.properties?.cameraId?.getValue(viewer.clock.currentTime)
    if (typeof cameraId === 'string') { options.onCameraSelect(cameraId); return }
    if (id === 'selected-location') return
    const point = getCoordinate(viewer, event.position)
    if (point) options.onLocationSelect({ ...point, name: 'Selected location' })
  }, ScreenSpaceEventType.LEFT_CLICK)

  handler.setInputAction((event: { endPosition: Cartesian2 }) => {
    const now = Date.now()
    if (previousHover && now - previousHover.time < 50) return
    previousHover = { x: event.endPosition.x, y: event.endPosition.y, time: now }
    const picked = viewer.scene.pick(event.endPosition)
    viewer.canvas.style.cursor = picked?.id?.properties?.cameraId ? 'pointer' : 'default'
  }, ScreenSpaceEventType.MOUSE_MOVE)

  if (options.mode === 'google' && options.googleKey) {
    try {
      const next = await createGooglePhotorealistic3DTileset({ key: options.googleKey, onlyUsingWithGoogleGeocoder: true })
      if (destroyed) return { flyTo: () => {}, zoom: () => {}, resetNorth: () => {}, home: () => {}, setCameras: () => {}, setSelectedLocation: () => {}, destroy: () => {} }
      viewer.scene.primitives.add(next)
    } catch (error: unknown) {
      console.error('Google 3D tiles could not initialize', error)
      options.onDegraded('Photorealistic 3D tiles could not load. Check the Maps JavaScript API and Map Tiles API key, billing, and restrictions. Open Earth imagery is still available.')
    }
  }
  if (destroyed) return { flyTo: () => {}, zoom: () => {}, resetNorth: () => {}, home: () => {}, setCameras: () => {}, setSelectedLocation: () => {}, destroy: () => {} }

  return {
    flyTo: (place, height = 15000) => {
      viewer.camera.flyToBoundingSphere(new BoundingSphere(position(place.latitude, place.longitude), 100), {
        offset: new HeadingPitchRange(0, CesiumMath.toRadians(-35), height),
        duration: options.reducedMotion ? 0 : 1.8,
      })
    },
    zoom: (direction) => {
      const height = viewer.camera.positionCartographic.height
      viewer.camera.moveForward(height * (direction === 'in' ? 0.4 : -0.4))
    },
    resetNorth: () => {
      const heading = CesiumMath.toRadians(0)
      viewer.camera.flyTo({ destination: viewer.camera.position, orientation: { heading, pitch: viewer.camera.pitch, roll: 0 }, duration: options.reducedMotion ? 0 : 0.6 })
    },
    home: () => viewer.camera.flyTo({ destination: position(20, 0, WORLD_HEIGHT), duration: options.reducedMotion ? 0 : 1.5 }),
    setCameras: (items) => {
      cameras.entities.removeAll()
      markerLayer.removeAll()
      items.forEach((camera) => {
        cameras.entities.add({ id: `camera-${camera.id}`, position: position(camera.latitude, camera.longitude, 100), properties: { cameraId: camera.id } })
        markerLayer.add({ position: position(camera.latitude, camera.longitude, 100), image: cameraMarkerDataUri(), width: 34, height: 42, verticalOrigin: VerticalOrigin.BOTTOM, id: cameras.entities.getById(`camera-${camera.id}`) })
      })
      viewer.scene.requestRender()
    },
    setSelectedLocation: (place) => {
      selected.entities.removeAll()
      if (!place) { viewer.scene.requestRender(); return }
      selected.entities.add({
        id: 'selected-location',
        position: position(place.latitude, place.longitude, 50),
        label: { text: place.name, font: '600 14px sans-serif', fillColor: Color.WHITE, style: LabelStyle.FILL_AND_OUTLINE, outlineWidth: 4, pixelOffset: new Cartesian2(0, -24), verticalOrigin: VerticalOrigin.BOTTOM, horizontalOrigin: HorizontalOrigin.CENTER, disableDepthTestDistance: Number.POSITIVE_INFINITY },
        point: { pixelSize: 12, color: Color.fromCssColorString(tokens.color.accent), outlineColor: Color.WHITE, outlineWidth: 2, disableDepthTestDistance: Number.POSITIVE_INFINITY },
      })
      viewer.scene.requestRender()
    },
    destroy: () => {
      if (destroyed) return
      destroyed = true
      handler.destroy()
      if (!viewer.isDestroyed()) viewer.destroy()
    },
  }
}
