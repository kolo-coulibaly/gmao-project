import { Level, stubLevels } from "../levels/level.model";

export interface Position {
    id:string;
    code:string;
    name:string;
    description:string;
    level:Level;
    parent:any;
    schemaId:string
}

export const stubPositions:Position[] = [
    {
        id: "",
        code: 'MAN-01',
        name: 'Site Man',
        description:'',
        level: stubLevels[0],
        parent: null,
        schemaId:'schema001'
    },
    {
        id: "",
        code: 'MAN-01-02',
        name: 'Pompe',
        description:'Pompe',
        level: stubLevels[1],
        parent: {
            name: 'Site Man',
            code: 'MAN-01',
            levelName:stubLevels[0].name,
            levelNumber:stubLevels[0].number,
        },
        schemaId:'schema001'
    },
    {
        id: "",
        code: 'MAN-01-02-002',
        name: 'Pompe a eau',
        description:'Pompe',
        level: stubLevels[2],
        parent: {
            name: 'Pompe',
            code: 'MAN-01-02',
            levelName:stubLevels[1].name,
            levelNumber:stubLevels[1].number,
        },
        schemaId:'schema001'
    },
    {
        id: "",
        code: 'MAN-01-02-003',
        name: 'Pompe a huile',
        description:'Pompe',
        level: stubLevels[2],
        parent: {
            name: 'Pompe',
            code: 'MAN-01-02',
            levelName:stubLevels[1].name,
            levelNumber:stubLevels[1].number,
        },
        schemaId:'schema001'
    },
    {
        id: "",
        code: 'MAN-01-02-003-01',
        name: 'Vanne',
        description:'Pompe',
        level: stubLevels[4],
        parent: {
            name: 'Pompe a huile',
            code: 'MAN-01-02-003',
            levelName:stubLevels[3].name,
            levelNumber:stubLevels[3].number,
        },
        schemaId:'schema001'
    },
    {
        id: "",
        code: 'MAN-01-02-003-02',
        name: 'Vanne X',
        description:'Pompe',
        level: stubLevels[4],
        parent: {
            name: 'Pompe a huile',
            code: 'MAN-01-02-003',
            levelName:stubLevels[3].name,
            levelNumber:stubLevels[3].number,
        },
        schemaId:'schema001'
    }
]