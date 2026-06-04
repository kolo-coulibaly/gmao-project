import { HttpClient } from "@angular/common/http";
import { environment } from "../../../environments/environment";
import { Observable } from "rxjs";
import { Injectable } from "@angular/core";


@Injectable({providedIn: 'root'})
export class ManufacturerService {
    readonly resourcesSvrBaseUrl = environment.resourcesSvrBaseUrl.assetsMgtSvc;

  constructor(private httpClient:HttpClient) {}



  // Add manuacturer Rest API call
  getManufacturers():Observable<any> {
    return this.httpClient.get(this.resourcesSvrBaseUrl + "/manufacturers");
  }

  addManufacturer(data:any) {
    const url = this.resourcesSvrBaseUrl + "/manufacturers";
    return this.httpClient.post<any>(url, JSON.stringify(data), {
        headers: {"Content-Type":'application/json'}
    })
  }
}