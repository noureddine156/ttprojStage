document.addEventListener('DOMContentLoaded', function () {
    // Récupération des éléments du formulaire
    var nomInput = document.getElementById('nm');
    var cinInput = document.getElementById('cn');
    var prenomInput = document.getElementById('pr');
    var codeClientInput = document.getElementById('cdc');
    var regionSelect = document.getElementById('d');
    var contratRadios = document.querySelectorAll('input[name="contar"]');
    var genreRadios = document.querySelectorAll('input[name="genre"]');
    var rechercheButton = document.querySelector('.rch');
    var valideButton = document.querySelector('input[type="submit"][value="valide"]');
    
    // Fonction pour valider le formulaire
    function validerFormulaire() {
        // Vérification du nom
        if (nomInput.value === '') {
            alert('Veuillez entrer votre nom.');
            return false;
        }
        
        // Vérification du CIN
        if (cinInput.value === '' || isNaN(cinInput.value)) {
            alert('Veuillez entrer un numéro de CIN valide.');
            return false;
        }
        
        // Vérification du prénom
        if (prenomInput.value === '') {
            alert('Veuillez entrer votre prénom.');
            return false;
        }
        
        // Vérification du code client
        if (codeClientInput.value === '' || isNaN(codeClientInput.value)) {
            alert('Veuillez entrer un code client valide.');
            return false;
        }
        
        // Vérification de la région
        if (regionSelect.value === '0') {
            alert('Veuillez sélectionner une région.');
            return false;
        }
        
        // Vérification du contrat
        var contratChecked = false;
        for (var i = 0; i < contratRadios.length; i++) {
            if (contratRadios[i].checked) {
                contratChecked = true;
                break;
            }
        }
        if (!contratChecked) {
            alert('Veuillez sélectionner la durée du contrat.');
            return false;
        }
        
        // Vérification du genre
        var genreChecked = false;
        for (var j = 0; j < genreRadios.length; j++) {
            if (genreRadios[j].checked) {
                genreChecked = true;
                break;
            }
        }
        if (!genreChecked) {
            alert('Veuillez sélectionner votre genre.');
            return false;
        }
        
        // Si tout est valide
        alert('Formulaire valide !');
        return true;
    }
    
    // Écouteur d'événement pour le bouton de recherche
    rechercheButton.addEventListener('click', function (event) {
        event.preventDefault(); // Empêcher le rechargement de la page par défaut
        alert('Fonctionnalité de recherche non implémentée.');
    });
    
    // Écouteur d'événement pour le bouton de validation
    valideButton.addEventListener('click', function (event) {
        event.preventDefault(); // Empêcher le rechargement de la page par défaut
        validerFormulaire();
    });
});
