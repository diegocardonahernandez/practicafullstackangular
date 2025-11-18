import { Component, OnInit } from '@angular/core';
import CubosService from '../../services/cubos.service';
import Userauthorized from '../../models/userauthorized';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil-component',
  imports: [],
  templateUrl: './perfil-component.html',
  styleUrl: './perfil-component.css',
  providers: [CubosService]
})
export class PerfilComponent implements OnInit {

  public currentuser!: Userauthorized
  public userRecieved: boolean

  constructor(private _service: CubosService, private _router: Router) {
    this.userRecieved = false
  }

  ngOnInit(): void {

    if (localStorage.getItem("currentToken") == null) {
      this._router.navigate(['/login'])
    }

    else {
      const token = localStorage.getItem("currentToken")

      if (token != null) {
        this._service.getPerfilUsuario(token).subscribe((response) => {
          this.userRecieved = true
          this.currentuser = response
        })
      }
    }



  }

}
