import { Routes } from '@angular/router';
import { authRoutes } from './auth/auth.routes';
import { NotFound } from './shared/pages/not-found/not-found';
import { dashboardRoutes } from './features/dashboard/dashboard.routes';
import { usersRoutes } from './features/users/users.routes';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    // Auth routes (login, register)
    ...authRoutes,

    // Admin routes (all behind authGuard)
    {
        path: '',
        component: AdminLayout,
        canActivate: [authGuard],
        children: [
            ...dashboardRoutes,
            ...usersRoutes,
            // { path: 'settings', component: SettingsComponent },
            // { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },

    // 404 page
    { path: '**', component: NotFound },
];


