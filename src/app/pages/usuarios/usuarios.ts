import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { UsuarioService } from '../../services/usuario.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './usuarios.html'
})
export class Usuarios implements OnInit {
  usuarios: any[] = [];

  constructor(
    private usuarioService: UsuarioService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: (res: any) => {
        console.log('RESPUESTA API:', res);
        this.usuarios = [...res.data];
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  eliminar(id: string): void {
    const confirmar = confirm('¿Desea eliminar este usuario?');
    if(confirmar) {
      this.usuarioService.eliminar(id).subscribe({
        next: () => {
          this.usuarios = this.usuarios.filter(u => u._id !== id);
          this.cd.detectChanges();
        },
        error: (err) => {
          console.error(err);
        }
      });
    }
  }

  trackByUsuario(index: number, usuario: any): string {
    return usuario._id;
  }
}