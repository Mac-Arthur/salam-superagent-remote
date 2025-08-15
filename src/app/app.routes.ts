import { Routes } from '@angular/router';
import { LayoutComponent } from '../components/layout/layout.component';
import { HomeComponent } from '../pages/home/home.component';
import { FloatComponent } from '../pages/float/float.component';
import { SubagentsComponent } from '../pages/subagents/subagents.component';
import { ReportsComponent } from '../pages/reports/reports.component';
import { CommissionsComponent } from '../pages/commissions/commissions.component';
import { UsersComponent } from '../pages/users/users.component';
import { SettingsComponent } from '../pages/settings/settings.component';
import { NotFoundComponent } from '../pages/not-found/not-found.component';
import { authGuard } from '../guards/auth/auth.guard';
import { permissionGuard } from '../guards/permissions/permission.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  {
    path: '',
    component: LayoutComponent,
    // canActivate: [authGuard],
    // canActivateChild: [permissionGuard],
    children: [
      {
        path: 'home',
        component: HomeComponent,
        // data: { permission: 'viewDashboard' },
        title: 'Home',
      },
      {
        path: 'float',
        component: FloatComponent,
        // data: { permission: 'viewFloat' },
        title: 'Float',
      },
      {
        path: 'subagents',
        component: SubagentsComponent,
        // data: { permission: 'viewSubagents' },
        title: 'SubAgents',
      },
      {
        path: 'reports',
        component: ReportsComponent,
        // data: { permission: 'viewReports' },
        title: 'Reports',
      },
      {
        path: 'commission',
        component: CommissionsComponent,
        // data: { permission: 'viewCommission' },
        title: 'Commission',
      },
      {
        path: 'users',
        component: UsersComponent,
        // data: { permission: 'manageUsers' },
        title: 'Users',
      },
      {
        path: 'settings',
        component: SettingsComponent,
        // data: { permission: 'manageSettings' },
        title: 'Settings',
      },
    ],
  },

  { path: '**', component: NotFoundComponent, title: 'NotFound' },
];
