import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import CubosService from '../../services/cubos.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu-component',
  imports: [RouterLink],
  templateUrl: './menu-component.html',
  styleUrl: './menu-component.css',
  providers: [CubosService]
})
export class MenuComponent implements OnInit {

  public marcas!: Array<string>
  public usuarioLogeado!: boolean

  constructor(private _service: CubosService, private _router: Router) { }

  ngOnInit(): void {
    this._service.getMarcasCubos().subscribe(response => {
      this.marcas = response
    })

    if(localStorage.getItem("currentToken") != null){
      this.usuarioLogeado = true
    }
  }

  cerrarSesion(){
    localStorage.removeItem("currentToken")
    console.log("Session Cerrada")
    this._router.navigate(['/'])
  }

}
