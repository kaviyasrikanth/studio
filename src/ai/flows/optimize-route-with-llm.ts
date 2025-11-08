'use server';
/**
 * @fileOverview Optimizes routes to parking spots using real-time traffic, parking availability, and user preferences, leveraging an LLM.
 *
 * - optimizeRoute - A function that handles the route optimization process.
 * - OptimizeRouteInput - The input type for the optimizeRoute function.
 * - OptimizeRouteOutput - The return type for the optimizeRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeRouteInputSchema = z.object({
  startLocation: z
    .string()
    .describe('The starting location for the route, e.g., an address or GPS coordinates.'),
  endLocation: z
    .string()
    .describe('The destination parking spot location, e.g., an address or GPS coordinates.'),
  trafficConditions: z
    .string()
    .describe('Real-time traffic conditions along potential routes.'),
  parkingAvailability: z
    .string()
    .describe('Information on parking availability at the destination.'),
  userPreferences: z
    .string()
    .describe(
      'User preferences for routing, such as avoiding toll roads or highways.'
    ),
});
export type OptimizeRouteInput = z.infer<typeof OptimizeRouteInputSchema>;

const OptimizeRouteOutputSchema = z.object({
  optimizedRoute: z
    .string()
    .describe('The optimized route considering traffic, parking, and preferences.'),
  estimatedTravelTime: z
    .string()
    .describe('The estimated travel time for the optimized route.'),
  routeSummary: z
    .string()
    .describe('A summary of the optimized route and considerations.'),
});
export type OptimizeRouteOutput = z.infer<typeof OptimizeRouteOutputSchema>;

export async function optimizeRoute(input: OptimizeRouteInput): Promise<OptimizeRouteOutput> {
  return optimizeRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeRoutePrompt',
  input: {schema: OptimizeRouteInputSchema},
  output: {schema: OptimizeRouteOutputSchema},
  prompt: `You are a route optimization expert. Given the following information, provide an optimized route to the destination parking spot.

Starting Location: {{{startLocation}}}
Destination Parking Spot: {{{endLocation}}}
Traffic Conditions: {{{trafficConditions}}}
Parking Availability: {{{parkingAvailability}}}
User Preferences: {{{userPreferences}}}

Consider all factors to provide the best route.  Provide an optimized route, estimated travel time, and a summary of the route and considerations.
`,
});

const optimizeRouteFlow = ai.defineFlow(
  {
    name: 'optimizeRouteFlow',
    inputSchema: OptimizeRouteInputSchema,
    outputSchema: OptimizeRouteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
