 var compteur = 0;
var compteur2 = 0;
var compteur3 = 0;

// remettre la div survole
var resetButton = document.getElementById("button");
resetButton.addEventListener("click", RemettreLaDivSurvole);



// MÉTHODE 2 : Au clic de souris, changer la classe CSS
var MaDiv = document.getElementById("Methode2");
MaDiv.addEventListener("click", UneProcedureQuiChangeLetext);

// MÉTHODE 3 : Au survol de souris, changer la visibilité
MaDiv3 = document.getElementById("Methode3");
MaDiv3.addEventListener("mouseover", UneProcedureQuiSurvole);
MaDiv3.addEventListener("mouseout", UneProcedureQuiSortDuSurvol);

// MÉTHODE 4 : Au clavier (keydown)
MaDiv = document.getElementById("Methode4");
MaDiv.addEventListener("keydown", UneProcedureQuiEcrit);

// Fonction pour le clic (Méthode 2)
function UneProcedureQuiChangeLetext(evenement) {
    compteur++;
    
    // Mise à jour du compteur
    evenement.target.querySelector('.compteur').innerHTML = compteur;
}

// Fonction pour le survol (Méthode 3) - entrée
function UneProcedureQuiSurvole(evenement) {
    compteur2++;
    evenement.target.classList.add("survole");
    evenement.target.querySelector('.compteur').innerHTML = compteur2;
    if(compteur2 > 5){
        
        evenement.target.style.display = "none";
        // evenement.target.style.opacity = "50%";
    }
}
function RemettreLaDivSurvole(evenement) {
    if (compteur2 > 5){
    evenement.MaDiv3.style.display = "block";
    }
}

// Fonction pour le survol (Méthode 3) - sortie
 function UneProcedureQuiSortDuSurvol(evenement) {
// evenement.target.classList.remove("survole");
// evenement.target.style.opacity = "100%";

}

// Fonction pour le clavier (Méthode 4)
function UneProcedureQuiEcrit(evenement) {
    compteur3++;
     evenement.target.querySelector('.compteur').innerHTML = compteur3;
            
// Afficher quelle touche a été pressée
    console.log("Touche pressée : " + evenement.key);
    }