import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {catchError, map, Observable, throwError} from "rxjs";
import {TokenService} from "@services/storages/token.service";
import {apiEndpoint} from "@models/constants/constants";
import {IChangePassword, ILogin, ILoginResponse, IResetPassword, IResetPasswordConfirm} from "@models/auth";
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

  login(data: ILogin): Observable<any> {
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
