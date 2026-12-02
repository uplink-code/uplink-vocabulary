// Generated from schemas/Route.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const RouteType = 'uplink:Route/v1' as const

export const RouteCoordsSchema = z
  .object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
  })
  .describe('Start point in WGS84 lat/lon, if the source provides it.')

export type RouteCoords = z.infer<typeof RouteCoordsSchema>

export const RouteSchema = z
  .object({
    name: z.string().describe('Display title of the route.'),
    url: z.string().describe('Canonical URL on the source platform.'),
    distance: z
      .string()
      .describe(
        "Human-formatted total distance (e.g. '18.4 km', '11.4 mi'). Unit belongs to the string.",
      ),
    elevation: z
      .string()
      .describe(
        "Human-formatted total elevation gain (e.g. '312 m', '1024 ft').",
      ),
    durationSeconds: z
      .number()
      .optional()
      .describe('Estimated moving time in seconds, if the source provides it.'),
    startCoords: RouteCoordsSchema.optional(),
    createdAt: z
      .string()
      .optional()
      .describe('When the route was saved / created on the source platform.'),
  })
  .describe(
    'A saved route on a fitness / mapping platform (e.g. Strava, Komoot, RideWithGPS).',
  )

export type Route = z.infer<typeof RouteSchema>
