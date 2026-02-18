import {HTTP_INTERCEPTORS, HttpErrorResponse, HttpHandler, HttpInterceptor, HttpRequest, HttpEvent} from "@angular/common/http";
import {BehaviorSubject,Observable ,catchError, filter, switchMap, take, throwError} from "rxjs";
import {inject, Injectable} from "@angular/core";
import {TokenService} from "@services/storages/token.service";
import {AuthService} from "@services/auth.service";
import {constants} from "@models/constants/constants";
import { Router } from "@angular/router";

const errorDetail = 'No active account found with the given credentials'

@Injectable()
export class AuthInterceptor implements HttpInterceptor{
  private isRefreshing = false
  private refreshTokenSubject:  BehaviorSubject<any> = new BehaviorSubject<any>(null)
  private tokenService = inject(TokenService)
  private authService = inject(AuthService)
  private router = inject(Router)

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let authReq = req
    const token = this.tokenService.getAccessToken()
    if (token != null){
      authReq = this.addTokenHeader(req, token)
    }
    return next.handle(authReq).pipe(catchError(err => {
      if (err instanceof HttpErrorResponse && err.status === 401 && err.error.detail !== errorDetail){
        if (err.url && err.url.split('/').at(-1) === 'refresh') {
          this.tokenService.signOut()
        } else {
          return this.handle401Error(authReq, next)
        }  
      }
      return throwError(err)
    }))
  }

  private addTokenHeader(request: HttpRequest<any>, token: string) {
    return request.clone({
      headers: request.headers.set(constants.TOKEN_HEADER_KEY, 'Bearer ' + token)
    })
  }

  private handle401Error(request: HttpRequest<any>, next: HttpHandler) {
    if (!this.isRefreshing) {
      this.isRefreshing = true
      this.refreshTokenSubject.next(null)

      const token = this.tokenService.getRefreshToken()
      if (token)
        return this.authService.refreshToken(token).pipe(
        switchMap((token: any)=> {
          this.isRefreshing = false
          this.tokenService.saveAccessToken(token.access)
          this.refreshTokenSubject.next(token.access)
          return next.handle(this.addTokenHeader(request, token.access))
        }),
        catchError((err)=> {
          this.isRefreshing = false
          if(err.status === 401){
            this.tokenService.signOut()
            console.log('logout')
            this.router.navigate(['/auth/login']).then(r => r)
          }
          return throwError(err)
        })
      )
    }
    return this.refreshTokenSubject.pipe(
      filter(token => token !== null),
      take(1),
      switchMap((token)=> next.handle(this.addTokenHeader(request, token)))
    )
  }
}

export const authInterceptorProviders = [{
  provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true
}]

