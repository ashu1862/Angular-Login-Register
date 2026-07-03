import { Routes } from '@angular/router';
import { LoginSignup } from './Pages/login-signup/login-signup';
import { Layout } from './Pages/layout/layout';
import { Dashboard } from './Pages/dashboard/dashboard';

export const routes: Routes = [
    {path:"",redirectTo:"login-signup",pathMatch:"full"},
    {path:"login-signup",component:LoginSignup},
    {
        path:"main",
        component:Layout,
        children:[
            {path:'dashboard',component:Dashboard}
        ]
    }

];
