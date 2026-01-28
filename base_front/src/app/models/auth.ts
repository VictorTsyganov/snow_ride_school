export interface ILogin {
  username: string
  password: string
}

export interface ILoginResponse {
  access: string
  refresh: string
}

export interface IChangePassword {
  new_password: string
  re_new_password: string
  current_password: string
}

export interface IResetPasswordConfirm {
  new_password: string
  re_new_password: string
  uid: string
  token: string
}

export interface IResetPassword {
  email: string
}