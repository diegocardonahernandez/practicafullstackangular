import { Component, DoCheck, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import CubosService from '../../services/cubos.service';
import Cubo from '../../models/cubo';

@Component({
  selector: 'app-cubosmarca-component',
  imports: [],
  templateUrl: './cubosmarca-component.html',
  styleUrl: './cubosmarca-component.css',
  providers: [CubosService]
})
export class CubosmarcaComponent implements OnInit {

  public cubosmarca!: Array<Cubo>
  public marca!: string

  constructor(private _service: CubosService, private _activatedRouter: ActivatedRoute) { }

  ngOnInit(): void {

    this._activatedRouter.params.subscribe((parametros: Params) => {
      this.marca = parametros['marca']
    })

    this._service.getCubosMarca(this.marca).subscribe(response => {
      this.cubosmarca = response
    })
  }
}
