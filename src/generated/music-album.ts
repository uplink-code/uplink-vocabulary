// Generated from schemas/MusicAlbum.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const MusicAlbumType = 'uplink:MusicAlbum/v1' as const

export const MusicAlbumSchema = z
  .object({
    id: z.string().describe('Provider album id.'),
    uri: z.string().describe("Provider URI (e.g. 'spotify:album:…')."),
    name: z.string(),
    artistId: z
      .string()
      .optional()
      .describe('Provider id of the primary artist.'),
    artistName: z.string(),
    year: z.number().int().optional().describe('Release year.'),
    imageUrl: z.string().optional(),
    savedAt: z.string().optional(),
    url: z.string().optional().describe('Web link to the album.'),
  })
  .describe("An album saved to the user's library on a music service.")

export type MusicAlbum = z.infer<typeof MusicAlbumSchema>
