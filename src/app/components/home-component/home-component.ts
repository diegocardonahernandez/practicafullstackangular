import { Component, OnInit } from '@angular/core';
import CubosService from '../../services/cubos.service';
import Cubo from '../../models/cubo';

@Component({
  selector: 'app-home-component',
  imports: [],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
  providers: [CubosService]
})
export class HomeComponent implements OnInit {

  public cubos: Array<Cubo>

  constructor(private _service: CubosService) {
    this.cubos = []
  }


  ngOnInit(): void {
    this._service.getCubos().subscribe(response =>
      this.cubos = response)
  }


}
