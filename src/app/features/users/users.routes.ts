import { Routes } from "@angular/router";
import { UserCreate } from "./pages/user-create/user-create";
import { UserEdit } from "./pages/user-edit/user-edit";
import { UserList } from "./pages/user-list/user-list";

export const usersRoutes: Routes = [
    {
        path: 'users', // Base path: /users
        children: [
            { path: '', component: UserList }, // Route: /users
            { path: 'create', component: UserCreate }, // Route: /users/create
            { path: 'edit/:id', component: UserEdit }, // Route: /users/edit/:id
        ],
    },
];