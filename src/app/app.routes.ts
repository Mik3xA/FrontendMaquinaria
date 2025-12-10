import { Routes } from '@angular/router';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { HomeComponent } from './pages/home/home.component';
import { MachineDetailComponent } from './pages/machine-detail/machine-detail.component';
import { MyRentalsComponent } from './pages/user/my-rentals/my-rentals.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { InventoryComponent } from './pages/admin/inventory/inventory.component';
import { ProfileComponent } from './pages/admin/profile/profile.component';
import { DashboardComponent } from './pages/admin/dashboard/dashboard.component';
import { authGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        component: PublicLayoutComponent,
        children: [
            { path: '', component: HomeComponent },
            { path: 'catalog/:id', component: MachineDetailComponent },
            { 
                path: 'mis-rentas', 
                component: MyRentalsComponent,
                canActivate: [authGuard]
            }
        ]
    },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    {
        path: 'admin',
        component: AdminLayoutComponent,
        canActivate: [adminGuard],
        children: [
            { path: 'dashboard', component: DashboardComponent },
            
            { path: 'inventory', component: InventoryComponent },
            { path: 'profile', component: ProfileComponent },
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },

    { path: '**', redirectTo: '' }
];