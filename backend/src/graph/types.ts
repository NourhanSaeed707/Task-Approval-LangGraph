// define the state that flows through the LangGraph
// GRAPH = STATE + NODES + EDGES
// STATE is a bag of fields that every node can read/update.
//planned -> plan is ready but not yet approved.
// done -> task is already exeucted and final result prepared.
// cancelled -> in this case user rejected the flow, we stop gracefully.

import {z} from 'zod';

export const ExecutionStatus = z.enum(["planned", "done", "cancelled"]);
export type ExecutionStatus = z.infer<typeof ExecutionStatus>
