import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, AfterViewInit, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import {
    ButtonModule,
    ModalModule,
    ModalService,
    UIShellModule,
    TableModule,
    TableModel,
    TableItem,
    TableHeaderItem,
    PaginationModule,
    PlaceholderModule,
    TagModule,
    IconModule
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
import { AgentsService } from '../agents.service';
import { Agent } from '../agents.model';

@Component({
    selector: 'app-agents-list',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        ModalModule,
        UIShellModule,
        GridModule,
        ButtonModule,
        TableModule,
        PaginationModule,
        PlaceholderModule,
        TagModule,
        IconModule
    ],
    templateUrl: './agents-list.component.html',
    styleUrl: './agent-list.component.scss'
})
export class AgentsListComponent implements OnInit, AfterViewInit {

    @ViewChild('actionsTemplate') actionsTemplate!: TemplateRef<any>;

    model = new TableModel();
    skeleton = false;
    showSelectionColumn = true;
    stickyHeader = false;
    selectedAgent: Agent | null = null;

    batchText = {
        SINGLE: '1 élément sélectionné',
        MULTIPLE: '{{count}} éléments sélectionnés'
    };

    private agents: Agent[] = [];

    constructor(
        private agentsService: AgentsService,
        @Inject(ModalService) protected modalService: ModalService,
        private route: ActivatedRoute
    ) { }

    ngOnInit(): void {
        this.model.header = [
            new TableHeaderItem({ data: 'Code' }),
            new TableHeaderItem({ data: 'Nom et Prénoms' }),
            new TableHeaderItem({ data: 'Nom utilisateur' }),
            new TableHeaderItem({ data: 'Email' }),
            new TableHeaderItem({ data: 'Classe' }),
            new TableHeaderItem({ data: 'Spécialité' }),
            new TableHeaderItem({ data: 'Fonction' }),
            new TableHeaderItem({ data: 'Departement' }),
            new TableHeaderItem({ data: "Date d'embauche" }),
        ];
        this.loadAgents();
    }

    loadAgents(): void {
        this.skeleton = true;
        this.agentsService.getAgents().subscribe({
            next: (agents) => {
                this.agents = agents;
                this.refreshTable();
                this.skeleton = false;
            },
            error: (err) => {
                console.error(err);
                this.skeleton = false;
            }
        });
    }

    ngAfterViewInit(): void {
        this.refreshTable();
    }

    refreshTable(): void {
        this.model.data = this.agents.map(a => [
            new TableItem({ data: a.code }),
            new TableItem({ data: a.nomPrenoms }),
            new TableItem({ data: a.nomUser }),
            new TableItem({ data: a.email }),
            new TableItem({ data: a.classe }),
            new TableItem({ data: a.specialite }),
            new TableItem({ data: a.fonction}),
            new TableItem({ data: a.departement }),
            new TableItem({ data: a.dateEmbauche }),
        ]);
        this.model.totalDataLength = this.agents.length;
    }

    selectAgent(agent: Agent): void {
        this.selectedAgent = agent;
    }

    clearSelection(): void {
        this.selectedAgent = null;
    }

    selectPage(page: number): void {
        this.model.currentPage = page;
    }
}