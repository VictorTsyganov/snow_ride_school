import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {catchError, map, Observable, throwError} from "rxjs";
import {TokenService} from "@services/storages/token.service";
import {apiEndpoint} from "@models/constants/constants";
import {IChangePassword, ILogin, ILoginResponse, IResetPassword, IResetPasswordConfirm, ISignUpResponse, IUserProfileDelete} from "@models/auth";
import {ErrorService} from '@services/error.service';
import {ConfigService} from '@services/config.service';

const httpOptions = {
  headers: new HttpHeaders({
    "Content-type": "application/json",
    "withCredentials": "true"
  })
}


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient)
  private configService = inject(ConfigService)
  private tokenService = inject(TokenService)
  private errorService = inject(ErrorService)
  apiEndpoint!: any
  loggedIn: WritableSignal<boolean> = signal(false)

  constructor() {
    this.apiEndpoint = apiEndpoint
    this.loggedIn.set(!!this.token)
  }

  get token(): string | null {
    return this.tokenService.getAccessToken()
  }

  get userRole(): string | null {
    return this.tokenService.getUserRole()
  }

  login(data: ILogin): Observable<ILoginResponse> {
    return this.http.post<ILoginResponse>(this.configService.setBackendEndpoint(apiEndpoint.AuthEndpoint.login), data, httpOptions)
      .pipe(
        catchError(this.errorHandler.bind(this)),
        map((response) => {
          if (response) {
            this.tokenService.saveAccessToken(response.access)
            this.tokenService.saveRefreshToken(response.refresh)
            this.loggedIn.set(true)
          }
          return response
        }))
  }

  signUp(data: FormData): Observable<ISignUpResponse> {
    return this.http.post<ISignUpResponse>(this.configService.setBackendEndpoint(apiEndpoint.AuthEndpoint.users), data)
      .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  updateUser(data: FormData): Observable<ISignUpResponse> {
    return this.http.patch<ISignUpResponse>(this.configService.setBackendEndpoint(apiEndpoint.AuthEndpoint.authUserInfo), data)
      .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  deleteUser(password: IUserProfileDelete): Observable<any> {
    const options = {
      body: password
    }
    return this.http.delete<any>(this.configService.setBackendEndpoint(apiEndpoint.AuthEndpoint.authUserInfo), options)
      .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  getAuthUserInfo(): Observable<ISignUpResponse> {
    return this.http.get<any>(this.configService.setBackendEndpoint(apiEndpoint.AuthEndpoint.authUserInfo))
      .pipe(
        catchError(this.errorHandler.bind(this)),
        map((response: ISignUpResponse) => {
          if (response) {
            this.tokenService.saveUserRole(response.role)
            this.tokenService.saveUserName(response.username)
          }
          return response
        }))
  }

  refreshToken(token: string | null) {
    return this.http.post(this.configService.setBackendEndpoint(apiEndpoint.AuthEndpoint.refresh), {refresh: token})
  }

  changePassword(data: IChangePassword): Observable<any> {
    return this.http.post<IChangePassword>(this.configService.setBackendEndpoint(apiEndpoint.AuthEndpoint.changePassword), data)
      .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  resetPasswordConfirm(data: IResetPasswordConfirm): Observable<any> {
    return this.http.post<IResetPasswordConfirm>(this.configService.setBackendEndpoint(apiEndpoint.AuthEndpoint.resetPasswordConfirm), data)
      .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  logOut(): void {
    this.tokenService.signOut()
    this.loggedIn.set(false)
  }

  isAuthenticated(): boolean {
    return this.loggedIn() && !!this.token
  }

  isAdmin(): boolean {
    return this.userRole === 'admin'
  }

  isRider(): boolean {
    return this.userRole === 'rider'
  }

  isInstructor(): boolean {
    return this.userRole === 'instructor'
  }

  getUserRole(): string | null {
    return this.userRole
  }

  resetPassword(data: IResetPassword): Observable<any> {
    return this.http.post<IResetPassword>(this.configService.setBackendEndpoint(apiEndpoint.AuthEndpoint.resetPassword), data)
      .pipe(
        catchError(this.errorHandler.bind(this))
      )
  }

  private errorHandler(error: HttpErrorResponse) {
    this.errorService.handle(error)
    return throwError(() => error)
  }

}
