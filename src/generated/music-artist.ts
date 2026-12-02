// Generated from schemas/MusicArtist.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const MusicArtistType = 'uplink:MusicArtist/v1' as const

export const MusicArtistSchema = z
  .object({
    id: z.string().describe('Provider artist id.'),
    uri: z.string().describe("Provider URI (e.g. 'spotify:artist:…')."),
    name: z.string(),
    imageUrl: z.string().optional(),
    followedAt: z.string().optional(),
    url: z.string().optional().describe('Web link to the artist.'),
  })
  .describe('An artist the user follows on a music service.')

export type MusicArtist = z.infer<typeof MusicArtistSchema>
