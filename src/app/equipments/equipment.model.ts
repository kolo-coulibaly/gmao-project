export interface Equipment {
    id?: string;
    code: string;
    name: string;
    reference: string;
    serialNumber: string;
    manufacturer?:string;
    model?:string;
    category: string;
    type?:string;
    positionCode?:string
    state: 'En-service' | 'En-maintenance' | 'En-panne' | 'Hors-service';
    status?:string;
    dateOfComminsioning: string;
    comment: string;
    cost?:number;
    plant?: string;
    installationCost?:number;
    parentPosition?: string;
    positionId?: string;
    characterics?:Characteristic; // Objet de valeur
    criticiy?:Criticty;
   
}


export interface Criticty {
    frequence:number;
    gravity:number;
    value:number;
}

export interface Characteristic {
    heigth:number;
    weigth:number;
    power:number
    supplyVotage:number;
}


