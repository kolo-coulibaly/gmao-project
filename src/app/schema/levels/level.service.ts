import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { catchError, Observable, of, OperatorFunction } from "rxjs";
import { Level } from "./level.model";
import { Injectable } from "@angular/core";

@Injectable({providedIn:'root'})
export class LevelService {
    readonly baseApiUrl = 'http;//localhost:8080/api';
    constructor(private httpClient:HttpClient){}

    allLevels():Observable<Level[]> {
        const url = '';
        return this.httpClient.get<Level[]>(url).pipe(
            catchError(err => {
                if (err instanceof HttpErrorResponse && err.status === 404) {
                    return of([]);
                }
                throw(err);
            })
        )
    }

    createLevel(data:any):Observable<any>{
        const resourcePath = '/levels';
        const url = this.baseApiUrl  + resourcePath;
        
        console.log("(Create level): Make http request to server")
        return this.httpClient.post<any>(url, JSON.stringify(data), {
            headers: {'Content-Type':'application/json'}
        });
    }

}