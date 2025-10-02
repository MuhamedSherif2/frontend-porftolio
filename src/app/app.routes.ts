import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home } from './layout/home/home';
import { Message } from './layout/message/message';
import { Projects } from './layout/projects/projects';
import { Admin } from './admin/admin';
import { Certfication } from './admin/certfication/certfication';
import { MessagesUser } from './admin/messages-user/messages-user';
import { Projects as ProjectsAdmin } from './admin/projects/projects';
import { NotFounded } from './components/not-founded/not-founded';

export const routes: Routes = [
    {path:'', component:Layout, children:[
        {path:'home', component:Home},
        {path:'contact', component:Message},
        {path:'projects', component:Projects},
        {path:'', redirectTo:'home', pathMatch:'full'},
    ]},

    {path:'admin', component:Admin, children:[
        {path:'certfication', component:Certfication},
        {path:'message', component:MessagesUser},
        {path:'projectsAdmin', component:ProjectsAdmin}
    ]},

    {path:'**', component:NotFounded }
];
