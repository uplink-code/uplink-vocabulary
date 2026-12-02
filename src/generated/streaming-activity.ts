// Generated from schemas/StreamingActivity.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const StreamingActivityType = 'uplink:StreamingActivity/v1' as const

export const StreamingWatchSchema = z.object({
  title: z
    .string()
    .describe(
      'Primary title of the content (series title for episodes, movie title for movies).',
    ),
  episodeTitle: z
    .string()
    .optional()
    .describe(
      'Episode title when the content is a series episode. Absent for movies / single-item content.',
    ),
  seasonDescriptor: z
    .string()
    .optional()
    .describe(
      "Provider-formatted season/episode label ('Season 3: Episode 5', 'S3:E5'). Free-form because providers format inconsistently.",
    ),
  contentId: z
    .string()
    .optional()
    .describe(
      'Provider-stable identifier for the specific piece of content watched. Kept as string for the same reason `profileId` is.',
    ),
  seriesId: z
    .string()
    .optional()
    .describe(
      'Provider-stable identifier for the parent series (when the watched content is an episode). Absent for movies.',
    ),
  watchedAt: z
    .string()
    .optional()
    .describe('Timestamp of this consumption event, provider-formatted.'),
})

export type StreamingWatch = z.infer<typeof StreamingWatchSchema>

export const StreamingActivitySchema = z
  .object({
    profileId: z
      .string()
      .describe(
        'Provider-stable identifier for the profile (Netflix profile GUID, Spotify username, etc.). Kept as a string to accommodate providers with non-numeric IDs.',
      ),
    profileName: z
      .string()
      .optional()
      .describe(
        "Display name the provider shows for this profile ('Scott', 'Kids'). Empty when the provider doesn't expose it (single-profile services).",
      ),
    lastWatchedAt: z
      .string()
      .optional()
      .describe(
        'Timestamp of the most-recent content-consumption event for this profile, provider-formatted (usually ISO-8601). Convenient for sorting; equal to `recentWatches[0].watchedAt` when watches is non-empty.',
      ),
    recentWatches: z
      .array(StreamingWatchSchema)
      .describe(
        'Recent content-consumption events, most-recent first. Providers cap this differently — consumers should not treat the array length as the total lifetime count. Length 0 is legal (fresh profile, never watched anything).',
      ),
  })
  .describe(
    'Content-consumption snapshot for one profile on a streaming service (Netflix profile, Spotify listening context, HBO viewer, YouTube watch history). Groups the recent watches/listens under the profile they belong to so consumers can render per-profile detail without joining flat lists client-side.',
  )

export type StreamingActivity = z.infer<typeof StreamingActivitySchema>
