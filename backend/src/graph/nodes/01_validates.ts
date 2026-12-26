//This file is responsible for validates the user's input before the AI Agent starts working.
//It checks three things:
// 1. Is the input empty?
// 2. Is the input too long?
// 3. If everything is valid, return the cleaned input.

import type { State } from "../types"; // Describe the data available in your LangGraph workflow.
//ValidateNode checks the user's input before the AI Agent starts working.
export async function ValidateNode(state: State): Promise<Partial<State>> { 
  const raw = state.input ?? ""; //Gets the input from the state.
  const trimInput = raw.trim(); //Remove unnecessary spaces
  //Check if input is empty
  if (trimInput.length === 0) { 
    return {
      status: "cancelled", // Stop the workflow
      message: "Input is empty. Please provide a proper task to start", //Explain why the workflow was cancelled.
    };
  }
  const MAX = 300; //Define the maximum input length
  const safeInput =
    trimInput.length > MAX ? trimInput.slice(0, MAX) + "..." : trimInput;//If input is longer than 300 characters → Keep only the first 300 characters and add ....

  return {
    input: safeInput,
  };
}
