import { ForgotPassword } from "./pages/forgot-password/forgot-password";
import { Login } from "./pages/login/login";
import { Register } from "./pages/register/register";
import { ResetPassword } from "./pages/reset-password/reset-password";
import { Routes } from '@angular/router';
import { AuthLayout } from "./auth-layout/auth-layout";
import { guestGuard } from "../core/guards/guest-guard";

export const authRoutes: Routes = [
    {
        path: '',
        component: AuthLayout,
        canActivate: [guestGuard],
        children: [
            { path: 'login', component: Login },
            { path: 'register', component: Register },
            { path: 'forgot-password', component: ForgotPassword },
            { path: 'reset-password', component: ResetPassword },
            { path: '', redirectTo: 'login', pathMatch: 'full' }
        ],
    },
];
