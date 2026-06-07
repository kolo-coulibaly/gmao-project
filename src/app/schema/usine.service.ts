import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Observable } from "rxjs";
import { Injectable } from "@angular/core";

@Injectable({providedIn:'root'})
export class UsineService {
    readonly resourceSvrBaseUrl =  environment.resourcesSvrBaseUrl.identityAccessSvc;

    private constructor(private httpClient:HttpClient){}

    createSite(data:any):Observable<any> {
        const url = this.resourceSvrBaseUrl + '/sites'
        return this.httpClient.post<any>(url, JSON.stringify(data), {
            headers:{'Content-Type':'application/json'}
        })
    }

    getUsines():Observable<any[]> {
        return this.httpClient.get<any[]>(this.resourceSvrBaseUrl + '/sites');
    }

}
