/**
 * Contenu des tuiles « Évaluation » (une entrée par module).
 * Activités notées : sort, match, order. Activités réflexives (non notées) : scale, situation.
 */
window.EVALUATION_BANK = {
    module1: {
        threshold: 70,
        intro: "Cette évaluation clôt le module 1 : sept activités pour faire le point sur ce que vous avez vu et sur votre propre projet. Comptez une dizaine de minutes ; vos réponses sont enregistrées.",
        success: "Vous savez reconnaître d’où vient une innovation, distinguer un besoin identifié d’un besoin validé et nommer le niveau de preuve d’un projet.",
        activities: [
            {
                id: "m1_origines",
                type: "sort",
                label: "Trier",
                title: "D’où vient l’innovation ?",
                consigne: "Bernard distingue deux situations. Rangez chaque cas dans la bonne colonne.",
                categories: [
                    { id: "pressenti", label: "Le domaine d’application est pressenti dès le départ" },
                    { id: "revele", label: "Le marché est révélé par une découverte ou une rencontre" }
                ],
                items: [
                    { text: "Loïc travaille depuis longtemps sur la germination des semences.", cat: "pressenti" },
                    { text: "Muriel étudie le microbiote des seniors et des personnes malades.", cat: "pressenti" },
                    { text: "Yann s’intéresse à la fiabilité des chaînes de production automatisées.", cat: "pressenti" },
                    { text: "Chez Sylvia, un mécanisme étudié fait apparaître, presque par hasard, un potentiel en communication de cellule à cellule.", cat: "revele" },
                    { text: "Un entrepreneur apporte à Jean-Jacques un problème de détection de petits virus.", cat: "revele" },
                    { text: "Dans les années 1960, le laser est « une solution en quête de problèmes ».", cat: "revele" }
                ],
                feedback: "Les origines se combinent souvent : expertise accumulée, marché envisagé, problème exprimé par un acteur, observation, rencontre ou découverte inattendue."
            },
            {
                id: "m1_identifier_valider",
                type: "sort",
                label: "Trier",
                title: "Identifier ou valider un besoin ?",
                consigne: "Grégoire le rappelle : identifier un problème ne signifie pas l’avoir validé. Rangez chaque action.",
                categories: [
                    { id: "identifier", label: "Identifier le besoin" },
                    { id: "valider", label: "Valider le besoin" }
                ],
                items: [
                    { text: "Repérer, dans la littérature, un problème mal résolu.", cat: "identifier" },
                    { text: "Lister les domaines où le résultat pourrait servir.", cat: "identifier" },
                    { text: "Formuler une première hypothèse d’usage.", cat: "identifier" },
                    { text: "Interroger des acteurs de terrain sur leurs difficultés réelles.", cat: "valider" },
                    { text: "Vérifier si c’est un « must have » ou seulement un « nice to have ».", cat: "valider" },
                    { text: "Faire tester une première version par de futurs utilisateurs.", cat: "valider" }
                ],
                feedback: "Valider suppose de se confronter à la réalité : c’est souvent là que la première vision s’élargit ou se reformule."
            },
            {
                id: "m1_maturite",
                type: "match",
                label: "Relier",
                title: "Parler le langage de la maturité",
                consigne: "Reliez chaque terme à sa définition (vidéo de Fatoumata).",
                pairs: [
                    { left: "Résultat de recherche", right: "Une connaissance nouvelle, issue du laboratoire, sans usage encore démontré." },
                    { left: "Preuve de concept (POC)", right: "La démonstration que le principe fonctionne." },
                    { left: "Prototype", right: "Une version qui fonctionne dans des conditions proches de l’usage réel." },
                    { left: "MVP", right: "La version minimale d’un produit, mise entre les mains de vrais utilisateurs pour apprendre." },
                    { left: "TRL", right: "Une échelle de 1 à 9 qui situe le niveau de maturité d’une technologie." }
                ],
                feedback: "Nommer le niveau de preuve de son projet permet de parler le même langage que l’écosystème qui l’accompagne."
            },
            {
                id: "m1_demarche",
                type: "order",
                label: "Remettre dans l’ordre",
                title: "Du problème à la solution",
                consigne: "Remettez dans l’ordre la démarche décrite par Grégoire.",
                items: [
                    "Formuler le problème que l’on pense résoudre.",
                    "Échanger avec les acteurs du terrain.",
                    "Faire évoluer le problème, voire pivoter.",
                    "Mettre au point la solution qui y répond.",
                    "Convaincre la chaîne de valeur et trouver son marché."
                ],
                feedback: "« Si j’avais une heure pour résoudre un problème, j’en passerais 55 à le définir. » La solution vient après un problème bien posé et validé."
            },
            {
                id: "m1_ingredient",
                type: "scale",
                label: "Me situer",
                title: "Les ingrédients de mon projet",
                question: "Bernard cite trois ingrédients. Lequel est aujourd’hui le plus solide dans votre projet (ou dans un résultat de votre recherche) ?",
                levels: [
                    { label: "Un potentiel scientifique singulier", feedback: "C’est le socle de toutes les histoires du module : quelque chose que vous maîtrisez particulièrement bien. Le prochain pas est souvent de le rapprocher d’un usage précis — c’est l’objet des grains 2 et 3." },
                    { label: "Un potentiel d’utilité", feedback: "Vous voyez déjà quel problème important votre travail pourrait résoudre. Reste à vérifier, sur le terrain, qu’il est insuffisamment traité par les solutions existantes." },
                    { label: "Une démarche organisée", feedback: "Vous explorez méthodiquement les applications et avancez par étapes. Veillez à ce que cette démarche s’appuie sur un potentiel scientifique singulier et un besoin réellement validé." },
                    { label: "Je ne sais pas encore", feedback: "C’est un bon point de départ. Les cinq témoins ont commencé par des années de recherche, sans savoir où elles les mèneraient. Revenez à ces trois ingrédients après le module 2." }
                ]
            },
            {
                id: "m1_ou_en_suis_je",
                type: "scale",
                label: "Me situer",
                title: "Où en est mon projet ?",
                question: "Virginia vous invite à vous situer. Où en est votre projet aujourd’hui ?",
                levels: [
                    { label: "Un résultat, sans application précise", feedback: "Explorez plusieurs domaines d’application et comparez-les, comme le propose Bernard. Une rencontre ou un échange avec votre service de valorisation peut ouvrir une piste." },
                    { label: "Une application pressentie, pas encore testée", feedback: "Votre intuition donne une direction : confrontez-la au terrain. Qui est concerné ? Quelles difficultés ? Pourquoi les solutions existantes ne suffisent-elles pas ?" },
                    { label: "En prématuration : je lève un doute", feedback: "Doute technique ou doute de marché ? Les deux jalons s’alimentent en permanence : n’attendez pas la fin de la prématuration pour aller voir des utilisateurs." },
                    { label: "En maturation : je prépare une voie de valorisation", feedback: "Vous construisez ce qui vous permettra de choisir une voie : licence, création, partenariat. C’est l’objet du module 2." }
                ],
                closing: "La question de Virginia : quel risque vous coûterait le plus cher si vous le découvriez dans six mois plutôt que maintenant ?"
            },
            {
                id: "m1_jalon",
                type: "situation",
                label: "Mise en situation",
                title: "Un jalon de marché remet en cause votre cible",
                question: "Une étude de marché montre que la cible que vous visiez n’est pas la bonne. Que faites-vous en premier ?",
                options: [
                    { text: "Je poursuis comme prévu : la technologie est solide.", feedback: "Virginia le dit sans détour : la solution technique la plus élégante ne vaut rien si personne sur le terrain n’en a besoin sous cette forme. Un signal de marché qui arrive tôt est une chance." },
                    { text: "Je pivote vers un autre besoin.", feedback: "C’est ce qu’a fait l’équipe de Jean-Jacques : « un pivot, pas un échec, une décision ». Vérifiez simplement que le nouveau besoin est validé, et pas seulement identifié." },
                    { text: "Je cherche d’abord ce que le terrain m’apprend d’inattendu.", feedback: "L’étude menée pour Muriel a révélé que beaucoup de compléments nutritionnels prescrits n’étaient jamais consommés — une question que personne ne se posait. Le terrain peut ouvrir une opportunité." }
                ],
                closing: "Avant chaque engagement, posez-vous les deux questions de Virginia : quelle est ma prochaine étape décisive, et quel signal concret me conduirait à en changer ?"
            }
        ]
    }
};
