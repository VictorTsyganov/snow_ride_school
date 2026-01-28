import { ProjectsStateInterface } from "@models/project";
import { signalStore, withState } from "@ngrx/signals";
import { Events, on, withEffects, withReducer } from "@ngrx/signals/events";
import { loadProjects, loadProjectsFailure, loadProjectsSuccess } from "./projects-api-events";
import { inject } from "@angular/core";
import { ProjectsService } from "@services/projects.service";
import { catchError, map, mergeMap, of } from "rxjs";

export const initialProjectsState: ProjectsStateInterface = {
    projects: [],
    isLoading: false,
    errors: null
}

export const ProjectsState = signalStore(
    { providedIn: 'root' },
    withState(initialProjectsState),
    withReducer(
        on(loadProjects, () => ({
            isLoading: true,
        })),
        on(loadProjectsSuccess, 
            ({payload: projects}) => ({projects, isLoading: false})
        ),
        on(loadProjectsFailure, (errors) => ({
            isLoading: false,
            errors
        }))
    ),
    withEffects(
        (   
            store,
            events = inject(Events),
            projectService = inject(ProjectsService)
        ) => ({
            loadProjects$: events
                .on(loadProjects)
                .pipe(
                    mergeMap(() => 
                    projectService.getProjects().pipe(
                        map(projects => loadProjectsSuccess(projects)),
                        catchError(errors => of(loadProjectsFailure(errors)))
                    ))
                )
        })    
    )
)