import { Routes } from '@angular/router';
import { Usuarios } from './pages/usuarios/usuarios';
import { UsuarioFormComponent } from './pages/usuario-form/usuario-form';

export const routes: Routes = [
  { path: '', component: Usuarios },
  { path: 'crear', component: UsuarioFormComponent },
  { path: 'editar/:id', component: UsuarioFormComponent }
];