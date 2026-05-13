import { Equipe } from './equipe.model';

export class Joueur {
    idJoueur? : number;
    nomJoueur? : string;
    poste? : string;
    dateCreation? : Date;
    equipe? : Equipe;
}
