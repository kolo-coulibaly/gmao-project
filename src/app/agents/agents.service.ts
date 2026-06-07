import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Observable } from "rxjs";
import { Injectable } from "@angular/core";
import { Agent } from "./agents.model";

@Injectable({ providedIn: 'root' })
export class AgentsService {

    readonly resourceSvrBaseUrl = environment.resourcesSvrBaseUrl.identityAccessSvc;

    constructor(private httpClient: HttpClient) { }

    /**
     * Créer un nouvel agent
     */
    createAgent(data: any): Observable<any> {
        const url = this.resourceSvrBaseUrl + '/agents';
        return this.httpClient.post<any>(url, JSON.stringify(data), {
            headers: { 'Content-Type': 'application/json' }
        });
    }

    /**
     * Récupérer la liste des agents
     */
    getAgents(): Observable<Agent[]> {
        return this.httpClient.get<Agent[]>(this.resourceSvrBaseUrl + '/agents');
    }

    /**
     * Récupérer un agent par ID (optionnel mais utile)
     */
    // getAgentById(id: string): Observable<Agent> {
    //     return this.httpClient.get<Agent>(`${this.resourceSvrBaseUrl}/agents/${id}`);
    // }

    // /**
    //  * Mettre à jour un agent
    //  */
    // updateAgent(id: string, data: any): Observable<any> {
    //     const url = `${this.resourceSvrBaseUrl}/agents/${id}`;
    //     return this.httpClient.put<any>(url, JSON.stringify(data), {
    //         headers: { 'Content-Type': 'application/json' }
    //     });
    // }

    // /**
    //  * Supprimer un agent
    //  */
    // deleteAgent(id: string): Observable<any> {
    //     return this.httpClient.delete<any>(`${this.resourceSvrBaseUrl}/agents/${id}`);
    // }
}