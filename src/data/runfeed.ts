// The example in the home hero: one after-hours enquiry handled from form to booked call.
// The times are illustrative, and the panel says it is an example.
export interface RunStep {
  time: string;
  text: string;
  tool: string;
}

export interface Run {
  title: string;
  steps: RunStep[];
  result: string;
}

export const enquiryRun: Run = {
  title: 'Example: an enquiry after hours',
  steps: [
    { time: '21:47:03', text: 'Quote request for 40 office desks, Sandton', tool: 'Website form' },
    { time: '21:47:05', text: 'Contact and deal created', tool: 'Pipedrive' },
    { time: '21:47:09', text: 'Budget and timeline match what you sell', tool: 'AI agent' },
    { time: '21:47:31', text: 'Reply sent with three times for a call', tool: 'WhatsApp' },
    { time: '21:52:12', text: 'They picked Wednesday at 09:00, invite sent', tool: 'Outlook' },
    { time: '21:52:14', text: 'Brief ready for the sales rep in the morning', tool: 'Slack' },
  ],
  result: 'Call booked 5 minutes 11 seconds after the enquiry came in.',
};
