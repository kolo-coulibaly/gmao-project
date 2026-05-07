import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { catchError, Observable, of, OperatorFunction } from "rxjs";
import { Level } from "./level.model";
import { Injectable } from "@angular/core";

@Injectable({providedIn:'root'})
export class LevelService {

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
        const url = '';
        return this.httpClient.post<any>(url, null);
    }

}