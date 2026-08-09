import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Academics } from './components/academics/academics';
import { StudentLogin } from './components/student-login/student-login';
import { StaffLogin } from './components/staff-login/staff-login';

export const routes: Routes = [
    {
        path:"",
        component:Home
    },
    {
        path:"about",
        component:About
    },
    {
        path:"academic",
        component:Academics
    },
    {
        path:"student-login",
        component:StudentLogin
    },
    {
        path:"staff-login",
        component:StaffLogin
    },
];
