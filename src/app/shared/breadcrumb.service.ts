import { Injectable } from "@angular/core";

@Injectable({providedIn: 'root'})
export class BreadcrumbService {
    private breadcrumbList = [];

    public updateLast(breadcrumbList:string[]) {}

    get():string[] {
        return this.breadcrumbList;
    }
}