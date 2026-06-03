import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, Subject } from "rxjs";

@Injectable({providedIn: 'root'})
export class AppStateService {
    private siteStore = new BehaviorSubject<any>(null);
    site$:Observable<any> = this.siteStore.asObservable();

    constructor() {}

    changeSiteValue(site:any) {
        this.siteStore.next(site);
    }

    siteValue() {
        return this.siteStore.value;
    }

}