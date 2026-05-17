import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private API = 'http://localhost:3000/api/usuarios';

  constructor(private http: HttpClient) {}

  getUsuarios() {
    return this.http.get<any>(this.API);
  }

  getUsuario(id: string) {
    return this.http.get<any>(`${this.API}/${id}`);
  }

  crear(usuario: any) {
    return this.http.post(this.API, usuario);
  }

  actualizar(id: string, usuario: any) {
    return this.http.put(`${this.API}/${id}`, usuario);
  }

  eliminar(id: string) {
    return this.http.delete(`${this.API}/${id}`);
  }
}