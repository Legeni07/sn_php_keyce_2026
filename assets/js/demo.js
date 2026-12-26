// Données du mode démonstration (FOURNI, NE PAS MODIFIER)
// Ce sont les réponses attendues de l'API avec la base de test d'origine.
const DONNEES_DEMO = {
    session: {"id":1,"nom":"Responsable RH","email":"admin@gestion-rh.test"},
    statistiques: {"nb_employes":7,"nb_departements":5,"nb_bulletins":3,"masse_salariale":2310000,"repartition":[{"departement":"Informatique","total":2},{"departement":"Ressources humaines","total":2},{"departement":"Commercial","total":1},{"departement":"Comptabilité","total":1},{"departement":"Direction générale","total":1}]},
    departements: [
        {"id":5,"nom":"Commercial"},
        {"id":3,"nom":"Comptabilité"},
        {"id":1,"nom":"Direction générale"},
        {"id":2,"nom":"Informatique"},
        {"id":4,"nom":"Ressources humaines"},
    ],
    employes: [
        {"id":5,"matricule":"EMP-0005","nom":"ABENA","prenom":"Solange","email":"solange.abena@gestion-rh.test","telephone":"600 00 00 05","poste":"Assistante RH","departement_id":4,"date_embauche":"2023-02-01","numero_cnps":"CNPS-000005","salaire_base":180000,"taux_logement":0,"statut":"actif","departement":"Ressources humaines"},
        {"id":7,"matricule":"EMP-0007","nom":"EKOTTO","prenom":"Paul","email":"paul.ekotto@gestion-rh.test","telephone":null,"poste":"Agent d'accueil","departement_id":4,"date_embauche":"2024-07-01","numero_cnps":null,"salaire_base":60000,"taux_logement":0,"statut":"actif","departement":"Ressources humaines"},
        {"id":4,"matricule":"EMP-0004","nom":"FOTSING","prenom":"Mireille","email":"mireille.fotsing@gestion-rh.test","telephone":"600 00 00 04","poste":"Chef comptable","departement_id":3,"date_embauche":"2019-05-20","numero_cnps":"CNPS-000004","salaire_base":420000,"taux_logement":25,"statut":"actif","departement":"Comptabilité"},
        {"id":6,"matricule":"EMP-0006","nom":"HAMADOU","prenom":"Ibrahim","email":"ibrahim.hamadou@gestion-rh.test","telephone":"600 00 00 06","poste":"Commercial terrain","departement_id":5,"date_embauche":"2022-11-14","numero_cnps":"CNPS-000006","salaire_base":150000,"taux_logement":40,"statut":"actif","departement":"Commercial"},
        {"id":8,"matricule":"EMP-0008","nom":"KAMDEM","prenom":"Josiane","email":"josiane.kamdem@gestion-rh.test","telephone":"600 00 00 08","poste":"Commerciale","departement_id":5,"date_embauche":"2020-01-06","numero_cnps":"CNPS-000008","salaire_base":160000,"taux_logement":0,"statut":"suspendu","departement":"Commercial"},
        {"id":1,"matricule":"EMP-0001","nom":"MBARGA","prenom":"Alain","email":"alain.mbarga@gestion-rh.test","telephone":"600 00 00 01","poste":"Directeur général","departement_id":1,"date_embauche":"2018-01-08","numero_cnps":"CNPS-000001","salaire_base":850000,"taux_logement":25,"statut":"actif","departement":"Direction générale"},
        {"id":2,"matricule":"EMP-0002","nom":"NGONO","prenom":"Clarisse","email":"clarisse.ngono@gestion-rh.test","telephone":"600 00 00 02","poste":"Développeuse web","departement_id":2,"date_embauche":"2021-03-15","numero_cnps":"CNPS-000002","salaire_base":350000,"taux_logement":40,"statut":"actif","departement":"Informatique"},
        {"id":3,"matricule":"EMP-0003","nom":"TCHOUA","prenom":"Bertrand","email":"bertrand.tchoua@gestion-rh.test","telephone":"600 00 00 03","poste":"Administrateur réseau","departement_id":2,"date_embauche":"2020-09-01","numero_cnps":"CNPS-000003","salaire_base":300000,"taux_logement":0,"statut":"actif","departement":"Informatique"},
    ],
    bulletins: [
        {"id":3,"reference":"BUL-2026-11-0007","employe_id":7,"mois":11,"annee":2026,"jours_travailles":20,"salaire_base":60000,"prime_anciennete":2400,"indemnite_logement":0,"indemnite_transport":26000,"prime_exceptionnelle":0,"salaire_taxable":62400,"salaire_brut":88400,"cnps":2621,"irpp":0,"cac":0,"credit_foncier":624,"rav":750,"tdl":0,"total_retenues":3995,"salaire_net":84405,"date_generation":"2026-11-28 10:00:00","matricule":"EMP-0007","nom":"EKOTTO","prenom":"Paul","poste":"Agent d'accueil","date_embauche":"2024-07-01","numero_cnps":null,"departement":"Ressources humaines"},
        {"id":2,"reference":"BUL-2026-11-0004","employe_id":4,"mois":11,"annee":2026,"jours_travailles":22,"salaire_base":420000,"prime_anciennete":58800,"indemnite_logement":119700,"indemnite_transport":28600,"prime_exceptionnelle":50000,"salaire_taxable":648500,"salaire_brut":677100,"cnps":27237,"irpp":62928,"cac":6293,"credit_foncier":6485,"rav":8450,"tdl":2250,"total_retenues":113643,"salaire_net":563457,"date_generation":"2026-11-28 10:00:00","matricule":"EMP-0004","nom":"FOTSING","prenom":"Mireille","poste":"Chef comptable","date_embauche":"2019-05-20","numero_cnps":"CNPS-000004","departement":"Comptabilité"},
        {"id":1,"reference":"BUL-2026-11-0002","employe_id":2,"mois":11,"annee":2026,"jours_travailles":22,"salaire_base":350000,"prime_anciennete":35000,"indemnite_logement":154000,"indemnite_transport":28600,"prime_exceptionnelle":10000,"salaire_taxable":549000,"salaire_brut":577600,"cnps":23058,"irpp":46560,"cac":4656,"credit_foncier":5490,"rav":7150,"tdl":2250,"total_retenues":89164,"salaire_net":488436,"date_generation":"2026-11-28 10:00:00","matricule":"EMP-0002","nom":"NGONO","prenom":"Clarisse","poste":"Développeuse web","date_embauche":"2021-03-15","numero_cnps":"CNPS-000002","departement":"Informatique"},
    ],
};
