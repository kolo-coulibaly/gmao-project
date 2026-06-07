import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, Subject } from "rxjs";

@Injectable({providedIn: 'root'})
export class AppStateService {
    readonly STORAGE_KEY_LABEL = "site";
    private siteStore = new BehaviorSubject<any>(null);
    site$:Observable<any> = this.siteStore.asObservable();

    constructor() {
        const site = localStorage.getItem(this.STORAGE_KEY_LABEL);
        if (site) {
            console.log(site)
           this.siteStore.next(JSON.parse(atob(site)))
        }
    }

    changeSiteValue(site:any) {
        console.log(JSON.stringify(site))
        if(site) {
            this.siteStore.next(site);
            localStorage.setItem(this.STORAGE_KEY_LABEL, btoa(JSON.stringify(site)))
        }
        
    }

    siteValue() {
        return this.siteStore.value;
    }

}