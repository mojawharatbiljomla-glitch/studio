'use server';

/**
 * @fileOverview AI tool to monitor incoming orders and allow waiving the minimum order value.
 *
 * - checkOrderException - A function that checks if an order qualifies for a minimum order exception.
 * - CheckOrderExceptionInput - The input type for the checkOrderException function.
 * - CheckOrderExceptionOutput - The return type for the checkOrderException function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CheckOrderExceptionInputSchema = z.object({
  orderTotal: z
    .number()
    .describe('The total value of the order in Moroccan Dirhams (MAD).'),
  customerId: z.string().describe('The ID of the customer placing the order.'),
  customerOrderHistory: z
    .string()
    .describe('A summary of the customer order history.'),
  customerAccountStatus: z
    .string()
    .describe('The status of the customer account (e.g., good standing, VIP).'),
});
export type CheckOrderExceptionInput = z.infer<typeof CheckOrderExceptionInputSchema>;

const CheckOrderExceptionOutputSchema = z.object({
  allowException: z
    .boolean()
    .describe(
      'Whether to allow an exception to the minimum order value requirement.'
    ),
  confirmationMessage: z
    .string()
    .describe(
      'A message to be displayed to the client confirming whether the exception was granted.'
    ),
  reason: z
    .string()
    .optional()
    .describe('The reason for allowing or denying the exception.'),
});
export type CheckOrderExceptionOutput = z.infer<typeof CheckOrderExceptionOutputSchema>;

export async function checkOrderException(
  input: CheckOrderExceptionInput
): Promise<CheckOrderExceptionOutput> {
  return checkOrderExceptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'checkOrderExceptionPrompt',
  input: {schema: CheckOrderExceptionInputSchema},
  output: {schema: CheckOrderExceptionOutputSchema},
  prompt: `You are an AI assistant that helps determine whether to waive the minimum order value for a customer.

  Consider the following information about the order and the customer:

  Order Total: {{{orderTotal}}} MAD
  Customer ID: {{{customerId}}}
  Customer Order History: {{{customerOrderHistory}}}
  Customer Account Status: {{{customerAccountStatus}}}

  Determine whether to allow an exception to the minimum order value requirement of 300 MAD.

  If the order total is close to 300 MAD, the customer has a good order history, or the customer is a VIP, then you should allow the exception.

  If you allow the exception, set allowException to true and provide a confirmation message to the client, such as "The minimum order value requirement has been waived for this order."

  If you deny the exception, set allowException to false and provide a message such as "The minimum order value requirement of 300 MAD must be met to proceed with the order."

  Explain your reasoning for allowing or denying the exception in the reason field.
`,
});

const checkOrderExceptionFlow = ai.defineFlow(
  {
    name: 'checkOrderExceptionFlow',
    inputSchema: CheckOrderExceptionInputSchema,
    outputSchema: CheckOrderExceptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
