
//Shop-en-ligne

//cree une page web avec 3 produit a vendre sous forme de petit crate simple a produire, quand on clique ça ajoute +1 au panier


//function 1
//role: compter le nombre de carte produit qui on la classe bg-gray
//parametre : 
//retour: le nombre de produit

function compterBgGray() {
    let divSelectionne = document.querySelectorAll(".bg-gray")
    console.log(divSelectionne)
    return divSelectionne.length
}


//je cherche mes div/produits
let produits = document.querySelectorAll(".bg-beige")
console.log(produits)

//function 2 
//role : afficher le nombre d'article panier et change la couleur 
//parametre: nombre d'article dans le panier
//retour: rien

function nombrePanieretCouleur() {
    //parcourir le tableu des div
    produits.forEach(produit => {
        produit.addEventListener("click", function() {


            //j'ai la div sur laquel j'ai cliquer
            produit.classList.toggle("bg-gray")
            document.querySelector("#panier").innerHTML = compterBgGray()
            console.log(compterBgGray())

        })
    });
}


nombrePanieretCouleur()

