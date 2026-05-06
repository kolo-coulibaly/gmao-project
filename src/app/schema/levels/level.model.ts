export interface Level {
    id:any;
    number:number;
    name:string;
    description:string;
    parent?:number;
    schemaId:string;
}

export const stubLevels:Level[] = [
    {
        id:'',
        number: 0,
        name: 'High Level equipment',
        description:'Lorem upsumdbhbdhfduddhgfdufye',
        schemaId:'schema001'
    },
    {
        id:'',
        number: 1,
        name: 'Sub equipment',
        description:'Lorem upsumdbhbdhfduddhgfdufye',
        parent: 0,
        schemaId:'schema001'
    },
    {
        id:'',
        number: 2,
        name: 'Sub equipment',
        description:'Lorem upsumdbhbdhfduddhgfdufye',
        parent: 1,
        schemaId:'schema001'
    },
    {
        id:'',
        number: 3,
        name: 'Function position level',
        description:'Lorem upsumdbhbdhfduddhgfdufye',
        parent: 2,
        schemaId:'schema001'
    },
    {
        id:'',
        number: 4,
        name: 'Equipment position',
        description:'Lorem upsumdbhbdhfduddhgfdufye',
        parent: 3,
        schemaId:'schema001'
    }
] 