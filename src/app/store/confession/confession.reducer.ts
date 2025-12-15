import { createReducer, on } from "@ngrx/store";
import { Confession } from "../../models/confession.model";
import { confessionActions } from "./confession.actions";

export interface ConfessionState {
  loading: boolean;
  successMessage: string | null;
  error: string | null;
  lastConfession: Confession | null;
}

export const initialState: ConfessionState = {
  loading: false,
  successMessage: null,
  error: null,
  lastConfession: null,
};


export const confessionReducer = createReducer(
  initialState,

  // When form is submitted
  on(confessionActions.submitConfession, (state) => ({
    ...state,
    loading: true,
    error: null,
    successMessage: null,
  })),

  // When API call is successful
  on(confessionActions.submitConfessionSuccess, (state, { message, confession }) => ({
    ...state,
    loading: false,
    successMessage: message,
    lastConfession: confession,
  })),

  // When API call fails
  on(confessionActions.submitConfessionFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);