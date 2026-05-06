export interface Equipment {
    id: string;
    code: string;
    reference: string;
    numeroSerie: string;
    codeBarre: string;
    nom: string;
    categorie: string;
    localisation: string;
    etat: 'En service' | 'En maintenance' | 'En panne' | 'Hors service';
    dateAcquisition: string;
    description: string;
}