import { ProjectsStateInterface } from "@models/project";
import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { Events, on, withEffects, withReducer } from "@ngrx/signals/events";
import { loadProjects, loadProjectsFailure, loadProjectsNextPage, loadProjectsNextPageFailure, loadProjectsNextPageSuccess, loadProjectsSuccess } from "./projects-api-events";
import { inject } from "@angular/core";
import { ProjectsService } from "@services/projects.service";
import { catchError, map, mergeMap, of } from "rxjs";

export const initialProjectsState: ProjectsStateInterface = {
    projects: [],
    isLoading: false,
    errors: null,
    count: null,
    next: null,
    previous: null
}

export const ProjectsState = signalStore(
    { providedIn: 'root' },
    withState(initialProjectsState),
    withMethods((store) => ({
        setMyProject(myProject: ProjectsStateInterface) {
            patchState(store, myProject)
        }
    })),
    withReducer(
        on(loadProjects, () => ({
            isLoading: true,
        })),
        on(loadProjectsSuccess, 
            ({payload: projects}) => ({projects: projects.results, isLoading: false, count: projects.count, next: projects.next, previous: projects.previous})
        ),
        on(loadProjectsFailure, (errors) => ({
            isLoading: false,
            errors
        })),
        on(loadProjectsNextPage, () => ({
            isLoading: true,
        })),
        on(loadProjectsNextPageSuccess, 
            (state, projects) => ({
                ...state,
                projects: [...projects.projects, ...state.payload.results],
                isLoading: false,
                count: state.payload.count,
                next: state.payload.next,
                previous: state.payload.previous
            })
        ),
        on(loadProjectsNextPageFailure, (errors) => ({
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
                    mergeMap((payload) => 
                    projectService.getProjects(payload.payload).pipe(
                        map(projects => loadProjectsSuccess(projects)),
                        catchError(errors => of(loadProjectsFailure(errors)))
                    ))
                ),
            loadProjectsNextPage$: events
                .on(loadProjectsNextPage)
                .pipe(
                    mergeMap((payload) => 
                    projectService.getProjectsNextPage(payload.payload).pipe(
                        map(projects => loadProjectsNextPageSuccess(projects)),
                        catchError(errors => of(loadProjectsNextPageFailure(errors)))
                    ))
                )
        })    
    )
)