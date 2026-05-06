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
        code: 'MAN-01-023',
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
    }
]