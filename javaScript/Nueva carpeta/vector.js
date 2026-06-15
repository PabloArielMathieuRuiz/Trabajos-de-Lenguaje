class Pokemon {
    constructor(hp,atk,SpcAtk,DF,SpcDF,Sp,nivel,Movimientos,FutureMov){
        this.hp=hp;
        this.atk=atk;
        this.SpcAtk=SpcAtk;
        this.DF=DF;
        this.SpcDF=SpcDF;
        this.Sp=Sp;
        this.nivel=nivel;
        this.Movimientos=;
        this.Movimientos = Movimientos;
        this.FutureMov = FutureMov;
    }
    recibirDaño(Daño){

        this.hp=this.hp-Daño;
    }

    Buff(){

       let opcion = Math.floor(Math.random() * 5);

       switch (opcion) {
            case 1:
                this.atk=this.atk*1.5;
                break;
            case 2:
                this.SpcAtk=this.SpcAtk*1.5;
                break;
            case 3:
                this.DF=this.DF*1.5;
                break;
            case 4:
                this.SpcDF=this.SpcDF*1.5;
                break;
            case 5:
                this.Sp=this.Sp*1.5;
                break;
        }
        
    }

    cambiarMov(){
        
    };

}

let pikachu = new Pokemon(50 ,20 ,100, 25 ,75, 125, 8, 
    ["arañazo", "chispas", "cola ferrea", "gruñido"]
    ["Impactrueno", "Rayo"]);