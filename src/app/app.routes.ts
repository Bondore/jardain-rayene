import { Routes } from '@angular/router';
import { JardinListComponent } from './features/jardin/jardin-list/jardin-list.component';
import { JardinAddComponent } from './features/jardin/jardin-add/jardin-add.component';
import { JardinEditComponent } from './features/jardin/jardin-edit/jardin-edit.component';
import { JardinDetailComponent } from './features/jardin/jardin-detail/jardin-detail.component';

export const routes: Routes = [
	{ path: 'jardins', component: JardinListComponent },
	{ path: 'jardins/add', component: JardinAddComponent },
	{ path: 'jardins/edit/:id', component: JardinEditComponent },
	{ path: 'jardins/detail/:id', component: JardinDetailComponent }
];
