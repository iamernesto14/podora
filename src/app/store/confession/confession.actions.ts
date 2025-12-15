import { createAction, createActionGroup, props } from "@ngrx/store";
import { Confession } from "../../models/confession.model";


export const confessionActions = createActionGroup({
    source: 'Confession',
    events: {
        'Submit Confession': props<{ confession: Confession }>(),
        'Submit Confession Success': props<{ message: string, confession: Confession }>(),
        'Submit Confession Failure': props<{ error: string }>(),
    }
})
