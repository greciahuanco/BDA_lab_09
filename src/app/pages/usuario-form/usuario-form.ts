import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './usuario-form.html'
})
export class UsuarioFormComponent implements OnInit {
  id: string = '';
  usuario = {
    nombre: '',
    email: '',
    edad: null as number | null
  };

  constructor(
    private usuarioService: UsuarioService,
    private router: Router,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if(params['id']) {
        this.id = params['id'];
        this.usuarioService.getUsuario(this.id)
          .subscribe((res: any) => {
            console.log(res);
            this.usuario = { ...res.data };
            this.cd.detectChanges();
          });
      }
    });
  }

  guardar(): void {
    if(this.id) {
      this.usuarioService.actualizar(this.id, this.usuario)
        .subscribe(() => {
          alert('Usuario actualizado');
          this.router.navigate(['/']);
        });
    } else {
      this.usuarioService.crear(this.usuario)
        .subscribe(() => {
          alert('Usuario registrado');
          this.router.navigate(['/']);
        });
    }
  }
}