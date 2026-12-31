// define the state that flows through the LangGraph
// GRAPH = STATE + NODES + EDGES
// STATE is a bag of fields that every node can read/update.
//planned -> plan is ready but not yet approved.
// done -> task is already exeucted and final result prepared.
// cancelled -> in this case user rejected the flow, we stop gracefully.

import { input, z } from "zod";

export const ExecutionStatus = z.enum(["planned", "done", "cancelled"]);
export type ExecutionStatus = z.infer<typeof ExecutionStatus>;

export const StepResult = z.object({
  steps: z.string(),
  note: z.string(),
});

export const StateSchema = z.object({
  input: z.string().min(5, "input is required"),
  steps: z.array(z.string()).optional(),
  approved: z.boolean().optional(),
  results: z.array(StepResult).optional(),
  status: ExecutionStatus.optional(),
  message: z.string().optional(),
});

export type State = z.infer<typeof StateSchema>;

export function makeInitialState(input: string): State {
  return {
    input,
    status: "planned",
  };
}


