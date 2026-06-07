export interface Site {
    id:string;
    code:string;
    name:string;
    geographicalLocation:GeographicalLocation;
    gpsCordinate:GpsCordinate;
}


export interface Level {
    id:any;
    number:number;
    name:string;
    description:string;
    parent?:number;
    schemaId:string;
}

export interface Position {
    id:string;
    code:string;
    name:string;
    description:string;
    level:Level;
    parent:any;
    schema:string;
}

export interface GpsCordinate {
    latitude:number;
    longitue:number;
}

export interface GeographicalLocation {
    country:string;
    city:string;
    street:string;
}


