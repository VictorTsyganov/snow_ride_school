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

export interface ISignUpRequsest {
    username: string
    email: string
    phone: string
    first_name: string
    last_name: string
    password: string
    role: string | null
}

export interface ISignUpResponse {
    id: number
    username: string
    email: string
    phone: string
    first_name: string
    last_name: string
    ru_first_name: null,
    ru_last_name: null,
    role: string,
    existing_image: string,
    small_thumbnail: string,
    vertical_thumbnail: string,
    messangers: IUserMessanger[]
}

export interface AuthUserStateInterface {
    authUser: ISignUpResponse,
    isLoading: boolean,
    successUpdate: boolean,
    successDelete: boolean,
    errors: any 
}

export interface IUserMessanger {
    id: any
    messanger_name: string,
    icon: string,
    link: string,
    info?: string,
    ru_info?: string
}

export interface IUserSelectMessanger {
    messanger_name: string,
    ru_name: string,
    icon: string,
    info?: string,
    ru_info?: string
}

export interface IUserProfileDelete {
    current_password: string
}