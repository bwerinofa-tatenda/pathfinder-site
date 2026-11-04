// The example assessment roadmap on the home page. The figures are illustrative and the chart
// says so; `working` shows how each value a year is reached.
export const HOURLY = 350;
export const DEAL = 10_000;
/** One block in the chart is this much value a year. */
export const UNIT = 10_000;

export interface RoadmapRow {
  task: string;
  gain: string;
  working: string;
  value: number;
  payback: string;
}

const hours = (task: string, h: number, payback: string): RoadmapRow => ({
  task,
  gain: `${h} hours a month`,
  working: `${h} hours × R${HOURLY} × 12 months`,
  value: h * HOURLY * 12,
  payback,
});

export const roadmap: RoadmapRow[] = [
  {
    task: 'Reply to every new enquiry within five minutes',
    gain: '2 more deals a month',
    working: `2 deals × R${DEAL.toLocaleString('en-US')} × 12 months`,
    value: 2 * DEAL * 12,
    payback: '3 weeks',
  },
  hours('Capture supplier invoices straight into Xero', 30, '2 months'),
  hours('Onboard new clients, FICA checks included', 24, '2 months'),
  hours('Chase overdue invoices automatically', 16, '6 weeks'),
  hours('Build the Monday management report', 10, '3 months'),
];

export const roadmapNote = `Illustrative figures. Staff time is valued at R${HOURLY} an hour and a deal at R${DEAL.toLocaleString('en-US')}. Your assessment uses your own numbers.`;
