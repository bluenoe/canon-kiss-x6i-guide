import type { ComponentType } from 'react'
import type { FigureId } from '../../data/types.ts'
import { CameraBack, CameraSide, CameraTop, ModeDial } from './camera.tsx'
import { Aperture, IsoScale, Meter, ShutterScale, Triangle } from './exposure.tsx'
import { AfPoints, DepthOfField, PortraitDistance } from './focus.tsx'
import { Crop, FocalLength, VariableAperture } from './lens.tsx'

export const figures: Record<FigureId, ComponentType> = {
  'camera-top': CameraTop,
  'camera-back': CameraBack,
  'camera-side': CameraSide,
  'mode-dial': ModeDial,
  meter: Meter,
  triangle: Triangle,
  aperture: Aperture,
  'shutter-scale': ShutterScale,
  'iso-scale': IsoScale,
  'focal-length': FocalLength,
  crop: Crop,
  'variable-aperture': VariableAperture,
  'af-points': AfPoints,
  'portrait-distance': PortraitDistance,
  'depth-of-field': DepthOfField,
}
