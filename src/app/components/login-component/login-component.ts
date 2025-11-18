import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import CubosService from '../../services/cubos.service';
import User from '../../models/user';

@Component({
  selector: 'app-login-component',
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
  providers: [CubosService]
})
export class LoginComponent implements OnInit {

  // public token!: string
  public userLoged: User

  constructor(private _service: CubosService, private _router: Router) {
    this.userLoged = {
      "email": "",
      "password": ""
    }
  }

  ngOnInit(): void {
    if(localStorage.getItem("currentToken") == null){
      this._router.navigate(['/login'])
    }
  }

  iniciarSesion() {
    this._service.getToken(this.userLoged).subscribe((response) => {
      localStorage.setItem("currentToken", response.response)
      this._router.navigate(['/perfil'])
    })
  }

}
