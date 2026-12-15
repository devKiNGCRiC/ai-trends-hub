import * as mobilenet from '@tensorflow-models/mobilenet'
import * as cocoSsd from '@tensorflow-models/coco-ssd'
import '@tensorflow/tfjs'

let imageClassificationModel: mobilenet.MobileNet | null = null
let objectDetectionModel: cocoSsd.ObjectDetection | null = null

// Image Classification
export async function loadImageClassificationModel() {
  if (!imageClassificationModel) {
    imageClassificationModel = await mobilenet.load()
  }
  return imageClassificationModel
}

export async function classifyImage(imageElement: HTMLImageElement) {
  const model = await loadImageClassificationModel()
  const predictions = await model.classify(imageElement)
  return predictions
}

// Object Detection
export async function loadObjectDetectionModel() {
  if (!objectDetectionModel) {
    objectDetectionModel = await cocoSsd.load()
  }
  return objectDetectionModel
}

export async function detectObjects(imageElement: HTMLImageElement | HTMLVideoElement) {
  const model = await loadObjectDetectionModel()
  const predictions = await model.detect(imageElement)
  return predictions
}

// Helper: Convert File to Image Element
export function fileToImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = e.target?.result as string
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// Helper: URL to Image Element
export function urlToImageElement(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = url
  })
}
