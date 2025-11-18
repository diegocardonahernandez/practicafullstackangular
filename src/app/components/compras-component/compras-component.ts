import { Component, OnInit } from '@angular/core';
import Compra from '../../models/compra';
import CubosService from '../../services/cubos.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-compras-component',
  imports: [],
  templateUrl: './compras-component.html',
  styleUrl: './compras-component.css',
  providers: [CubosService]
})
export class ComprasComponent implements OnInit {

  public compras!: Array<Compra>

  constructor(private _service: CubosService, private _router: Router) { }

  ngOnInit(): void {

    if (localStorage.getItem("currentToken") == null) {
      this._router.navigate(['/login'])
    } else {
      const token = localStorage.getItem("currentToken")

      if (token != null) {
        this._service.getComprasUsuario(token).subscribe((response) => {
          this.compras = response
        })
      }
    }


  }

}
