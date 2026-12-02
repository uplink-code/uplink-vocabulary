// Generated from schemas/Reservation.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const ReservationType = 'uplink:Reservation/v1' as const

export const ReservationKindSchema = z
  .enum(['flight', 'hotel', 'car', 'rail'])
  .describe('What was booked. Flights carry `segments`; hotels carry `stay`.')

export type ReservationKind = z.infer<typeof ReservationKindSchema>

export const FlightSegmentSchema = z.object({
  carrier: z
    .string()
    .optional()
    .describe("Operating carrier code or name ('WN', 'Delta')."),
  flightNumber: z.string().optional(),
  origin: z.string().describe("Departure airport code ('SFO')."),
  destination: z.string().describe("Arrival airport code ('AUS')."),
  departsAt: z
    .string()
    .optional()
    .describe(
      'Scheduled departure, provider-formatted (usually ISO-8601 with offset).',
    ),
  arrivesAt: z
    .string()
    .optional()
    .describe('Scheduled arrival, provider-formatted.'),
  cabin: z
    .string()
    .optional()
    .describe(
      "Fare or cabin name as the provider words it ('Wanna Get Away', 'Comfort+').",
    ),
  seat: z.string().optional(),
  status: z
    .string()
    .optional()
    .describe("Per-leg status ('on time', 'delayed', 'cancelled'). Free-form."),
})

export type FlightSegment = z.infer<typeof FlightSegmentSchema>

export const HotelStaySchema = z
  .object({
    property: z.string().describe("Hotel name ('Hilton Austin')."),
    address: z.string().optional(),
    checkIn: z
      .string()
      .optional()
      .describe('Check-in date or date-time, provider-formatted.'),
    checkOut: z
      .string()
      .optional()
      .describe('Check-out date or date-time, provider-formatted.'),
    roomType: z.string().optional(),
    nights: z.number().optional(),
    guests: z.number().optional(),
    rate: z
      .string()
      .optional()
      .describe('Nightly rate, human-formatted with currency.'),
  })
  .describe("Lodging details. Present when `kind` is 'hotel'.")

export type HotelStay = z.infer<typeof HotelStaySchema>

export const ReservationSchema = z
  .object({
    confirmationCode: z
      .string()
      .describe(
        "Provider confirmation or record locator ('ABC123', '1234567890'). Kept as a string.",
      ),
    kind: ReservationKindSchema,
    status: z
      .string()
      .optional()
      .describe(
        "Booking status as the provider words it ('confirmed', 'checked in', 'cancelled', 'completed'). Free-form.",
      ),
    provider: z
      .string()
      .optional()
      .describe(
        "Airline, hotel brand, or rental company ('Southwest', 'Hilton', 'Hertz').",
      ),
    startDate: z
      .string()
      .optional()
      .describe(
        'First travel date — departure or check-in — provider-formatted.',
      ),
    endDate: z
      .string()
      .optional()
      .describe(
        'Last travel date — final arrival or check-out — provider-formatted.',
      ),
    travelers: z
      .array(z.string())
      .optional()
      .describe('Names on the booking as the provider shows them.'),
    total: z
      .string()
      .optional()
      .describe(
        'Amount paid or due, human-formatted with currency. Omit for award bookings with no cash total.',
      ),
    currency: z
      .string()
      .optional()
      .describe("ISO 4217 code for `total` ('USD')."),
    pointsUsed: z
      .number()
      .optional()
      .describe(
        'Points or miles redeemed for this booking, when it was an award.',
      ),
    segments: z
      .array(FlightSegmentSchema)
      .optional()
      .describe(
        "Flight legs in travel order. Present when `kind` is 'flight'.",
      ),
    stay: HotelStaySchema.optional(),
    url: z.string().optional().describe('Manage-booking page on the provider.'),
  })
  .describe(
    'One travel booking — a flight itinerary, hotel stay, car rental, or rail ticket — under a single confirmation code. `kind` says which of `segments` or `stay` carries the detail, so one trips renderer covers every travel connector.',
  )

export type Reservation = z.infer<typeof ReservationSchema>
