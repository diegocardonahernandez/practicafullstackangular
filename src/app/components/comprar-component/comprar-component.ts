import { Component, OnInit } from '@angular/core';
import CubosService from '../../services/cubos.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-comprar-component',
  imports: [FormsModule],
  templateUrl: './comprar-component.html',
  styleUrl: './comprar-component.css',
  providers: [CubosService]
})
export class ComprarComponent implements OnInit {

  public idcomprar!: number

  constructor(private _service: CubosService, private _router: Router) { }

  ngOnInit(): void {
    if (localStorage.getItem("currentToken") == null) {
      this._router.navigate(['/login'])
    }
  }

  comprar() {

    const token = localStorage.getItem("currentToken")
    if (token != null) {
      this._service.comprarCubo(this.idcomprar).subscribe(response => {
        console.log("Producto Comprado!")
        this._router.navigate(['/compras'])
      })
    }
  }


}
