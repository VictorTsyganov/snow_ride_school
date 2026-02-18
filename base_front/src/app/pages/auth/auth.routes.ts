import { Routes } from '@angular/router';
import { Login } from './login';
import { SignUp } from './sign-up';

export default [
    { path: 'login', component: Login },
    { path: 'sign-up', component: SignUp }
] as Routes;
