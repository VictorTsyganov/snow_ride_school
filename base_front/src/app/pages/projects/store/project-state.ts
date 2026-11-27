import { ProjectInterface, ProjectStateInterface } from "@models/project";
import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { Events, on, withEffects, withReducer } from "@ngrx/signals/events";
import { inject } from "@angular/core";
import { ProjectsService } from "@services/projects.service";
import { catchError, map, mergeMap, of } from "rxjs";
import { createProject, createProjectFailure, createProjectSuccess, deleteProject, deleteProjectFailure, deleteProjectSuccess, loadMyProject, loadMyProjectFailure, loadMyProjectSuccess, loadProjectById, loadProjectByIdFailure, loadProjectByIdSuccess, updateProject, updateProjectFailure, updateProjectSuccess } from "./project-api-events";

export const initialProjectState: ProjectStateInterface = {
    project: {
        id: 0,
        title: "",
        description: "",
        images: [],
        show_contacts: false,
        author: {
            id: 0,
            username: "",
            email: "",
            phone: undefined,
            first_name: "",
            last_name: "",
            ru_first_name: null,
            ru_last_name: null,
            role: "",
            existing_image: null,
            small_thumbnail: null,
            vertical_thumbnail: null,
            messangers: []
        },
        bio: "",
        instructor_category: null,
        experience: 0,
        rating: null,
        riding_type: null,
        region: null
    },
    isLoading: false,
    projectLoaded: false,
    successUpdate: false,
    successDelete: false,
    errors: null
}

export const ProjectState = signalStore(
    { providedIn: 'root' },
    withState(initialProjectState),
    withMethods((store) => ({
        reset() {
            patchState(store, initialProjectState);
        },
        isInitialProjectState(project: ProjectInterface): boolean {
            return project === initialProjectState.project || project === null;
        },
        setFalseProjectLoaded() {
            patchState(store, { projectLoaded: false });
        }
    })),
    withReducer(
        on(loadProjectById, () => ({
            isLoading: true,
            projectLoaded: false,
            successUpdate: false,
            successDelete: false
        })),
        on(loadProjectByIdSuccess, 
            ({payload: project}) => ({
                project,
                isLoading: false,
                projectLoaded: true,
                successUpdate: false,
                successDelete: false
            })
        ),
        on(loadProjectByIdFailure, (errors) => ({
            isLoading: false,
            projectLoaded: false,
            successUpdate: false,
            successDelete: false,
            errors
        })),
        on(loadMyProject, () => ({
            isLoading: true,
            projectLoaded: false,
            successUpdate: false,
            successDelete: false
        })),
        on(loadMyProjectSuccess, 
            ({payload: project}) => ({
                project: project || initialProjectState.project,
                isLoading: false,
                projectLoaded: true,
                successUpdate: false,
                successDelete: false
            })
        ),
        on(loadMyProjectFailure, (errors) => ({
            isLoading: false,
            projectLoaded: false,
            successUpdate: false,
            successDelete: false,
            errors
        })),
        on( createProject, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( createProjectSuccess, 
            ({payload: project}) => ({
                project,
                isLoading: false,
                successUpdate: true,
                successDelete: false
            })
        ),
        on( createProjectFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        })),
        on( updateProject, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( updateProjectSuccess, 
            ({payload: project}) => ({
                project,
                isLoading: false,
                successUpdate: true,
                successDelete: false
            })
        ),
        on( updateProjectFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        })),
        on( deleteProject, () => ({
            isLoading: true,
            successUpdate: false,
            successDelete: false
        })),
        on( deleteProjectSuccess, () => ({
            isLoading: false,
            successUpdate: false,
            successDelete: true
        })
        ),
        on( deleteProjectFailure, (errors) => ({
            isLoading: false,
            successUpdate: false,
            successDelete: false,
            errors
        }))
    ),
    withEffects(
        (   
            store,
            events = inject(Events),
            projectService = inject(ProjectsService)
        ) => ({
            loadProject$: events
                .on(loadProjectById)
                .pipe(
                    mergeMap((payload) => 
                    projectService.getProject(payload.payload).pipe(
                        map(project => loadProjectByIdSuccess(project)),
                        catchError(errors => of(loadProjectByIdFailure(errors)))
                    ))
                ),
            loadMyProject$: events
                .on(loadMyProject)
                .pipe(
                    mergeMap(() => 
                    projectService.myProject().pipe(
                        map(project => loadMyProjectSuccess(project)),
                        catchError(errors => of(loadMyProjectFailure(errors)))
                    ))
                ),
            createProject$: events
                .on(createProject)
                .pipe(
                    mergeMap((payload) => 
                    projectService.createUpdateProject(payload.payload).pipe(
                        map(project => createProjectSuccess(project)),
                        catchError(errors => of(createProjectFailure(errors)))
                    ))
                ),
            updateProject$: events
                .on(updateProject)
                .pipe(
                    mergeMap((payload) => 
                    projectService.createUpdateProject(payload.payload.data, payload.payload.id).pipe(
                        map(project => updateProjectSuccess(project)),
                        catchError(errors => of(updateProjectFailure(errors)))
                    ))
                ),
            deleteProject$: events
                .on(deleteProject)
                .pipe(
                    mergeMap((payload) => 
                    projectService.delProject(payload.payload).pipe(
                        map(() => deleteProjectSuccess()),
                        catchError(errors => of(deleteProjectFailure(errors)))
                    ))
                )

        })    
    )
)