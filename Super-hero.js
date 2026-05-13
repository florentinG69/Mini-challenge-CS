

/*
Créer un site qui cree un nom de super hero avec l'accrementation d'un adjectif piocher aleatoirement dans un tableau et un animale lui aussi choisis aleatoirement dans un tableau
Indice : il faudra utiliser `Math.floor` et `Math.random`
*/

//fonction 1 : 
//role: choisi aleatoirement un adjectif dans un tableau adjectif
//parametre: un tableau d'adjectif
//retour: un adjectif



//tableau adjectf
let tabAdjectif = ["Incroyable", "Mysterieux", "Rapide",]



//je cree la fonction
function selectionAdjectif(tabAdjectif){
    let adjectifSelect = []

    //va récuperer le code tant que i est plus petit que tabadjectif.length
    for(let i=0;i<tabAdjectif.length; i++)

        //tirer 1 chiffre aleatoire Math.floor(Math.random()*tabAdjectif.length)
        let chiffreAleatoire = Math.floor(Math.random()*tabAdjectif.length)

        //attribuer un adjectif à un chiffre aleatoire si on tire 0 on va charcher l'adjectif a la position 0 dans le tableau 
        let adjectifPioche = tabAdjectif[chiffreAleatoire];




    

}


