import { HttpClient, HttpHeaders } from "@angular/common/http";
import Cubo from "../models/cubo";
import User from "../models/user";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../environments/environment.development";
import { Observable } from "rxjs";
import Userauthorized from "../models/userauthorized";
import Compra from "../models/compra";

@Injectable()

export default class CubosService {

    constructor(private _http: HttpClient) { }

    getCubos(): Observable<Array<Cubo>> {
        let request = environment.apiUrl + "api/Cubos"
        return this._http.get<Array<Cubo>>(request)
    }

    getMarcasCubos(): Observable<Array<string>> {
        let request = environment.apiUrl + "api/Cubos/Marcas"
        return this._http.get<Array<string>>(request)
    }

    getCubosMarca(marca: string): Observable<Array<Cubo>> {
        let request = environment.apiUrl + "api/Cubos/CubosMarca/" + marca
        return this._http.get<Array<Cubo>>(request)
    }

    getToken(user: User): Observable<any> {
        let request = environment.apiUrl + "api/Manage/Login"
        let json = JSON.stringify(user)
        const header = new HttpHeaders()
            .set('Content-Type', 'application/json')
            .set('Authorization', 'Bearer ' + user);
        return this._http.post<any>(request, json, { headers: header })
    }

    getPerfilUsuario(token: string): Observable<Userauthorized> {
        let request = environment.apiUrl + "api/Manage/PerfilUsuario"
        const header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + token);
        return this._http.get<Userauthorized>(request, { headers: header })
    }

    getComprasUsuario(token: string): Observable<Array<Compra>> {
        let request = environment.apiUrl + "api/Compra/ComprasUsuario"
        const header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + token);
        return this._http.get<Array<Compra>>(request, { headers: header })
    }

    comprarCubo(idcubo: number): Observable<any> {
        let request = environment.apiUrl + "api/Compra/InsertarPedido/" + idcubo
        const header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + localStorage.getItem("currentToken"));
        return this._http.post(request, null, { headers: header })
    }

}