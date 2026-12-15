/**
 * Contenu des tuiles « Évaluation » (une entrée par module).
 * Activités notées : sort, match, order. Activités réflexives (non notées) : scale, situation.
 */
window.EVALUATION_BANK = {
    module1: {
        threshold: 70,
        intro: "Cette évaluation clôt le module 1 : onze activités pour faire le point sur ce que vous avez vu et sur votre propre projet. Comptez une quinzaine de minutes ; vos réponses sont enregistrées.",
        success: "Vous savez reconnaître d’où vient une innovation, distinguer un besoin identifié d’un besoin validé, passer d’une technologie à un problème et nommer le niveau de preuve d’un projet.",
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
                    { text: "Loïc travaille depuis des années sur la germination et la croissance des plantes.", cat: "pressenti" },
                    { text: "Muriel étudie le microbiote des seniors et des personnes malades.", cat: "pressenti" },
                    { text: "Yann s’intéresse à la fiabilité des chaînes de production automatisées.", cat: "pressenti" },
                    { text: "Chez Sylvia, un mécanisme étudié fait apparaître, de manière apparemment fortuite, un potentiel en communication de cellule à cellule.", cat: "revele" },
                    { text: "Un entrepreneur apporte à Jean-Jacques un problème de détection de virus de petite taille.", cat: "revele" },
                    { text: "Dans les années 1960, le laser est « une solution en quête de problème ».", cat: "revele" }
                ],
                feedback: "Les origines se combinent souvent : expertise accumulée, marché envisagé, problème exprimé par un acteur, observation, rencontre ou découverte inattendue."
            },
            {
                id: "m1_motivations",
                type: "match",
                label: "Relier",
                title: "Pourquoi ont-ils osé ?",
                consigne: "Reliez chaque témoin à la motivation ou à l’origine qu’il exprime dans la chorale.",
                pairs: [
                    { left: "Sylvia", right: "Chercher, c’est créer ; innover va plus loin, avec un impact sociétal." },
                    { left: "Loïc", right: "Se sentir utile et donner une inflexion différente à sa carrière." },
                    { left: "Muriel", right: "Une grosse source de développement personnel, d’apprentissage et de rencontres." },
                    { left: "Yann", right: "Éviter que des technologies restent sur les étagères du laboratoire." },
                    { left: "Jean-Jacques", right: "Une innovation tirée par le marché, née d’une rencontre avec une start-up." }
                ],
                feedback: "Les déclencheurs diffèrent, mais tous ont mis leurs connaissances au service d’un impact sociétal ou environnemental."
            },
            {
                id: "m1_identifier_valider",
                type: "sort",
                label: "Trier",
                title: "Identifier ou valider un besoin ?",
                consigne: "Grégoire le rappelle : identifier un problème ne signifie pas l’avoir validé. Rangez chaque démarche entendue dans le module.",
                categories: [
                    { id: "identifier", label: "Identifier le besoin" },
                    { id: "valider", label: "Valider le besoin" }
                ],
                items: [
                    { text: "Construire un sujet de thèse à partir de la bibliographie scientifique.", cat: "identifier" },
                    { text: "Consulter des rapports de cabinets de conseil sur l’économie du domaine.", cat: "identifier" },
                    { text: "Prendre conscience d’une application en rédigeant le contexte de demandes de financement.", cat: "identifier" },
                    { text: "Interroger un par un des industriels sur leurs problèmes quotidiens.", cat: "valider" },
                    { text: "Discuter très tôt avec des cliniciens dont les remarques réorientent la recherche.", cat: "valider" },
                    { text: "Faire réaliser une étude de marché quantitative avec la SATT.", cat: "valider" }
                ],
                feedback: "Le potentiel innovant ne se confirme pas uniquement au laboratoire : il se construit au contact des personnes concernées, de leurs attentes et de leurs contraintes."
            },
            {
                id: "m1_technopush",
                type: "order",
                label: "Remettre dans l’ordre",
                title: "De la technologie au marché",
                consigne: "Remettez dans l’ordre les étapes de la démarche technopush décrite par Joël.",
                items: [
                    "Comprendre ce que la technologie permet vraiment : forces, limites, différences avec l’existant.",
                    "Traduire ses caractéristiques en bénéfices attendus par les utilisateurs.",
                    "Explorer qui vit le problème, à quelle fréquence, à quel coût, et qui paierait pour le résoudre.",
                    "Comparer et prioriser les pistes pour retenir une première voie d’accès au marché.",
                    "Tester un prototype par itérations jusqu’à valider les performances attendues par ce marché."
                ],
                feedback: "« Apprendre à tomber amoureux du problème » : trouver un problème qui mérite d’être résolu, et pour lequel la technologie apporte une réponse différenciante."
            },
            {
                id: "m1_defis",
                type: "sort",
                label: "Trier",
                title: "Les défis de Muriel",
                consigne: "Muriel décrit trois défis. Rangez chaque élément dans le bon type de défi.",
                categories: [
                    { id: "techno", label: "Technologique" },
                    { id: "regl", label: "Réglementaire" },
                    { id: "corpo", label: "Corporatiste" }
                ],
                items: [
                    { text: "Travailler le goût, les saveurs, la couleur et les odeurs.", cat: "techno" },
                    { text: "Garder le probiotique stable dans la matrice alimentaire.", cat: "techno" },
                    { text: "Respecter les recommandations de la Haute Autorité de santé pour les compléments nutritionnels oraux.", cat: "regl" },
                    { text: "Convaincre les médecins et les diététiciens.", cat: "corpo" },
                    { text: "Convaincre les cuisiniers de l’établissement.", cat: "corpo" }
                ],
                feedback: "Même quand l’application est claire, de nombreuses étapes restent à franchir ; c’est parce que le problème est bien posé qu’on convainc toute la chaîne de valeur."
            },
            {
                id: "m1_maturite",
                type: "match",
                label: "Relier",
                title: "Parler le langage de la maturité",
                consigne: "Reliez chaque niveau de preuve à sa description (vidéo de Fatoumata).",
                pairs: [
                    { left: "TRL 1", right: "Un phénomène observé, une idée d’application et des hypothèses formulées." },
                    { left: "TRL 2", right: "On teste au laboratoire ce qui peut fonctionner ou pas." },
                    { left: "Preuve de concept (TRL 3)", right: "La validation technique démontrée en conditions contrôlées au laboratoire." },
                    { left: "Prototype (TRL 4 à 6)", right: "Une version opérationnelle dont on démontre l’utilité en environnement réel, même limité." },
                    { left: "MVP (TRL 7 à 9)", right: "La version minimale commercialisable, dont on teste la viabilité économique et l’adoption." }
                ],
                feedback: "Ces étapes réduisent le risque à chaque niveau, aident à convaincre des partenaires et permettent d’adapter la stratégie aux retours du terrain."
            },
            {
                id: "m1_demarche",
                type: "order",
                label: "Remettre dans l’ordre",
                title: "Progresser d’un niveau à l’autre",
                consigne: "Remettez dans l’ordre ce que Fatoumata recommande pour avancer d’un TRL à l’autre.",
                items: [
                    "Identifier les critères socio-économiques : application prioritaire, besoin adressé, concurrence, risques à lever.",
                    "Définir une feuille de route avec des jalons clairs : validation technique, tests utilisateurs, certification.",
                    "S’entourer : présenter le projet à un jury d’experts et intégrer leurs retours, même en cas de non-sélection."
                ],
                feedback: "L’innovation se construit à plusieurs : universités, organismes de recherche, SATT et incubateurs sont là pour accompagner."
            },
            {
                id: "m1_ingredient",
                type: "scale",
                label: "Me situer",
                title: "Les ingrédients de mon projet",
                question: "Bernard cite trois ingrédients. Lequel est aujourd’hui le plus solide dans votre projet (ou dans un résultat de votre recherche) ?",
                levels: [
                    { label: "Un potentiel scientifique singulier", feedback: "C’est le socle de toutes les histoires du module : quelque chose que vous maîtrisez particulièrement bien. Le prochain pas est de le rapprocher d’un besoin précis, comme le proposent Joël et Grégoire." },
                    { label: "Un potentiel d’utilité", feedback: "Vous voyez déjà quel problème votre travail pourrait résoudre. Reste à vérifier, sur le terrain, qu’il est important et insuffisamment traité par les solutions existantes." },
                    { label: "Une démarche organisée", feedback: "Vous explorez méthodiquement les applications et avancez par étapes. Veillez à ce que cette démarche s’appuie sur un potentiel singulier et sur un besoin confronté au terrain." },
                    { label: "Je ne sais pas encore", feedback: "C’est un bon point de départ : vous n’avez pas besoin d’avoir toutes les réponses. Les référents de valorisation de votre établissement peuvent vous aider à explorer." }
                ]
            },
            {
                id: "m1_ou_en_suis_je",
                type: "scale",
                label: "Me situer",
                title: "Où en est mon projet ?",
                question: "Virginia vous invite à vous situer. Où en est votre projet aujourd’hui ?",
                levels: [
                    { label: "Un résultat, sans application précise", feedback: "Explorez plusieurs domaines d’application et comparez-les, comme le propose Bernard. Un échange avec votre service de valorisation peut ouvrir une piste." },
                    { label: "Une application pressentie, pas encore confrontée au terrain", feedback: "Votre intuition donne une direction : confrontez-la. Qui est concerné ? Quelles difficultés ? Pourquoi les solutions existantes ne suffisent-elles pas ?" },
                    { label: "En prématuration : je lève un doute", feedback: "Doute technique ou doute de marché ? Les deux jalons s’alimentent en permanence : n’attendez pas la fin de la prématuration pour aller voir des utilisateurs." },
                    { label: "En maturation : je prépare une voie de valorisation", feedback: "Vous consolidez le projet en vue d’un éventuel transfert. Le module suivant aborde les freins, les leviers et la protection de vos travaux." }
                ],
                closing: "La question de Virginia : quel risque vous coûterait le plus cher si vous le découvriez dans six mois plutôt que maintenant ?"
            },
            {
                id: "m1_interlocuteur",
                type: "situation",
                label: "Mise en situation",
                title: "Qui aller voir en premier ?",
                question: "Vous pensez avoir identifié une application de vos travaux. Vers qui vous tournez-vous en premier ?",
                options: [
                    { text: "Le référent valorisation de mon établissement.", feedback: "C’est le réflexe rappelé en fin de grain 2 : avant d’engager des démarches ou de communiquer sur vos résultats, il aide à identifier les bonnes étapes et à sécuriser la démarche." },
                    { text: "De futurs utilisateurs, pour vérifier que le problème existe.", feedback: "Échanger tôt évite de consacrer temps et ressources à une solution inadaptée. Pensez simplement à sécuriser vos résultats avant de les divulguer." },
                    { text: "Un industriel du secteur, pour comprendre ses contraintes.", feedback: "Loïc le conseille : connaître le fonctionnement réel des acteurs industriels et anticiper le passage à l’échelle évite une rupture trop forte." },
                    { text: "Personne pour l’instant : je consolide d’abord la technologie.", feedback: "Virginia le rappelle : le vrai problème de marché, on ne le trouve jamais au banc d’essai. Plus l’information arrive tôt, moins elle coûte." }
                ],
                closing: "Avant tout engagement, posez-vous les deux questions de Virginia : quelle est ma prochaine étape décisive, et quel signal concret me conduirait à en changer ?"
            },
            {
                id: "m1_jalon",
                type: "situation",
                label: "Mise en situation",
                title: "Un jalon de marché remet en cause votre cible",
                question: "Une étude de marché montre que la cible que vous visiez n’est pas la bonne. Que faites-vous en premier ?",
                options: [
                    { text: "Je poursuis comme prévu : la technologie est solide.", feedback: "Virginia le dit sans détour : la solution technique la plus élégante ne vaut rien si personne sur le terrain n’en a besoin sous cette forme. Un signal de marché qui arrive tôt est une chance." },
                    { text: "Je pivote vers un autre besoin.", feedback: "C’est ce qu’a fait l’équipe de Jean-Jacques : « un pivot, pas un échec, une décision ». Vérifiez que le nouveau besoin est confronté au terrain, et pas seulement identifié." },
                    { text: "Je cherche d’abord ce que le terrain m’apprend d’inattendu.", feedback: "L’étude menée pour Muriel a révélé que beaucoup de compléments nutritionnels prescrits n’étaient pas consommés, une question que personne ne posait au départ. Le terrain peut ouvrir une opportunité." }
                ],
                closing: "Dérisquer, ce n’est pas seulement confirmer ce qu’on pensait : c’est accepter que le terrain vous apprenne ce que le laboratoire ne pouvait pas vous dire."
            }
        ]
    },
    module2: {
        threshold: 70,
        intro: "Cette évaluation clôt le module 2 : onze activités pour faire le point sur la protection de vos résultats, le choix d’une voie de valorisation et votre propre projet. Comptez une quinzaine de minutes ; vos réponses sont enregistrées.",
        success: "Vous savez quand déclarer une invention, arbitrer entre brevet et secret, et distinguer les voies et les contrats qui organisent un transfert.",
        activities: [
            {
                id: "m2_divulgation",
                type: "sort",
                label: "Trier",
                title: "Avant ou après en avoir parlé ?",
                consigne: "Stéphanie le rappelle : avant de publier, de présenter, de divulguer, prenez le temps d’en parler. Rangez chaque situation.",
                categories: [
                    { id: "risque", label: "Peut compromettre une protection par brevet" },
                    { id: "sur", label: "Se fait sans fermer de porte" }
                ],
                items: [
                    { text: "Présenter le résultat en colloque.", cat: "risque" },
                    { text: "Soutenir sa thèse en séance publique sur ce résultat.", cat: "risque" },
                    { text: "Mettre en ligne une description du procédé.", cat: "risque" },
                    { text: "Publier l’article avant tout dépôt.", cat: "risque" },
                    { text: "Remplir une déclaration d’invention.", cat: "sur" },
                    { text: "Exposer le résultat à son chargé de valorisation.", cat: "sur" },
                    { text: "Discuter avec un industriel sous accord de confidentialité.", cat: "sur" }
                ],
                feedback: "Les informations transmises aux équipes de valorisation sont traitées de manière confidentielle ; une communication publique, elle, peut détruire la nouveauté."
            },
            {
                id: "m2_declaration",
                type: "sort",
                label: "Trier",
                title: "Ce que contient une déclaration d’invention",
                consigne: "Rangez chaque élément selon que Stéphanie l’attend, ou non, dans une déclaration d’invention.",
                categories: [
                    { id: "oui", label: "Attendu dans la déclaration" },
                    { id: "non", label: "Pas nécessaire à ce stade" }
                ],
                items: [
                    { text: "L’origine de l’innovation.", cat: "oui" },
                    { text: "Les personnes qui y ont contribué.", cat: "oui" },
                    { text: "L’état d’avancement.", cat: "oui" },
                    { text: "Les communications déjà réalisées ou prévues.", cat: "oui" },
                    { text: "Un business plan complet.", cat: "non" },
                    { text: "Des revendications de brevet rédigées.", cat: "non" },
                    { text: "L’avis d’un conseil en propriété industrielle.", cat: "non" }
                ],
                feedback: "Vous n’avez pas besoin d’être spécialiste du brevet : votre rôle est d’identifier un résultat prometteur et d’en parler. La déclaration n’est pas, à elle seule, une protection juridique."
            },
            {
                id: "m2_brevet_secret",
                type: "sort",
                label: "Trier",
                title: "Brevet ou secret ?",
                consigne: "À partir des critères de Stanislas, rangez chaque cas selon le mode de protection qu’il oriente.",
                categories: [
                    { id: "brevet", label: "Oriente vers le brevet" },
                    { id: "secret", label: "Oriente vers le secret" }
                ],
                items: [
                    { text: "Le savoir-faire se retrouve par rétro-ingénierie à partir du produit vendu.", cat: "brevet" },
                    { text: "Vous préparez une levée de fonds et voulez rassurer les investisseurs.", cat: "brevet" },
                    { text: "Vous voulez une barrière à l’entrée claire, validée par une procédure de délivrance.", cat: "brevet" },
                    { text: "Une copie chez un concurrent serait indétectable (cas de Loïc).", cat: "secret" },
                    { text: "Un procédé de fabrication ou une recette impossible à retrouver dans le produit.", cat: "secret" },
                    { text: "Vous visez une protection non limitée dans le temps et maîtrisez la diffusion des informations.", cat: "secret" }
                ],
                feedback: "Secret et brevet sont incompatibles sur un même objet, mais complémentaires dans une même techno. Le secret suppose des mesures raisonnables : NDA, sécurité des locaux et des systèmes."
            },
            {
                id: "m2_demarche_pi",
                type: "order",
                label: "Remettre dans l’ordre",
                title: "De l’idée au brevet",
                consigne: "Remettez dans l’ordre la démarche que Stanislas propose au chercheur salarié.",
                items: [
                    "Explorer l’existant dans les bases de brevets et de publications.",
                    "Mener la R&D en documentant et datant chaque étape, en gardant secret.",
                    "Déclarer l’invention à son employeur.",
                    "Déterminer, avec la valorisation, ce qui est brevetable (recherche d’antériorité, FTO).",
                    "Décider de breveter ou non."
                ],
                feedback: "Pour un chercheur d’un organisme public, l’invention appartient à l’employeur, qui décide du dépôt : la déclaration d’invention est indispensable."
            },
            {
                id: "m2_outils_pi",
                type: "match",
                label: "Relier",
                title: "Un outil pour chaque actif",
                consigne: "Reliez chaque outil à ce qu’il protège ou permet, d’après Stanislas.",
                pairs: [
                    { left: "Brevet", right: "Une invention technique, publiée en échange d’une exclusivité temporaire." },
                    { left: "Secret des affaires", right: "Un savoir-faire indétectable ou non retrouvable par rétro-ingénierie." },
                    { left: "Droit d’auteur", right: "Le code source d’un logiciel et ses travaux préparatoires." },
                    { left: "Marque", right: "Les signes distinctifs." },
                    { left: "e-Soleau, cahier de laboratoire", right: "Dater et prouver l’existence d’un savoir-faire." },
                    { left: "Étude FTO", right: "Vérifier que l’on ne dépend pas d’un brevet tiers." }
                ],
                feedback: "Il n’existe pas de stratégie PI universelle : le brevet n’est qu’une option parmi d’autres, à choisir selon ce que vous voulez protéger, vos partenaires et votre voie de valorisation."
            },
            {
                id: "m2_voies",
                type: "match",
                label: "Relier",
                title: "Quatre voies de valorisation",
                consigne: "Reliez chaque voie à sa définition (Virginia).",
                pairs: [
                    { left: "Licence", right: "Un industriel déjà sur son marché exploite la technologie contre redevance ; l’établissement reste propriétaire." },
                    { left: "Création d’entreprise", right: "On porte soi-même le développement et la mise sur le marché, l’entreprise étant titulaire ou licenciée exclusive." },
                    { left: "Co-développement", right: "On avance avec un industriel dès la recherche, en partageant risques et résultats." },
                    { left: "Partenariat", right: "Des formes variées de collaboration, sans aller jusqu’à la création d’entreprise." }
                ],
                feedback: "Typologie du projet, écosystème, envie personnelle et maturité : le choix est structurant, à éclairer tôt avec votre service de valorisation."
            },
            {
                id: "m2_contrats",
                type: "sort",
                label: "Trier",
                title: "Collaboration de recherche ou prestation ?",
                consigne: "Soizic distingue deux contrats de recherche. Rangez chaque caractéristique.",
                categories: [
                    { id: "collab", label: "Contrat de collaboration de recherche" },
                    { id: "presta", label: "Contrat de prestation" }
                ],
                items: [
                    { text: "Obligation de moyens.", cat: "collab" },
                    { text: "Apports matériels, humains et financiers partagés, copropriété des résultats.", cat: "collab" },
                    { text: "Comprend souvent une option de licence d’exploitation.", cat: "collab" },
                    { text: "Obligation de résultat.", cat: "presta" },
                    { text: "Pas d’activité inventive : mise en œuvre de compétences maîtrisées.", cat: "presta" },
                    { text: "Le commanditaire paie tout et devient propriétaire des résultats.", cat: "presta" }
                ],
                feedback: "« Le contrat est la loi des parties » : toutes les clauses engagent. Rapprochez-vous au plus tôt d’un professionnel, et seules les personnes habilitées peuvent engager votre établissement."
            },
            {
                id: "m2_freins",
                type: "scale",
                label: "Me situer",
                title: "Mon principal frein",
                question: "Muriel cite trois freins. Lequel pèse le plus aujourd’hui quand vous envisagez de valoriser un résultat de votre recherche ?",
                levels: [
                    { label: "Le manque de temps", feedback: "Jean-Jacques montre que brevet et expériences avancent en parallèle, avec le soutien des établissements. Prendre quelques jours pour en parler à la valorisation ne ralentit pas la recherche, dit Stéphanie." },
                    { label: "La peur de perdre ma légitimité académique", feedback: "Sylvia et Loïc le rappellent : transférer et partager les connaissances fait partie de la mission académique. Entreprendre est un autre engagement, tout aussi légitime." },
                    { label: "La peur de l’échec", feedback: "« Il est impossible de tout maîtriser » : si ça ne marche pas, on essaie autre chose, dans le même projet ou dans un autre. Et un pivot, comme celui de Muriel, n’est pas un échec." },
                    { label: "Aucun pour l’instant", feedback: "Tant mieux. Gardez le réflexe central du module : en parler à la valorisation avant toute communication publique." }
                ]
            },
            {
                id: "m2_voie_projet",
                type: "scale",
                label: "Me situer",
                title: "Quelle voie pour mon projet ?",
                question: "Pour un résultat de votre recherche, vers quelle voie penchez-vous aujourd’hui ?",
                levels: [
                    { label: "Une licence à un industriel", feedback: "Vérifiez la question de Virginia : existe-t-il déjà des industriels capables et désireux d’exploiter votre technologie telle qu’elle ? Si oui, la licence est souvent plus rapide et moins risquée." },
                    { label: "La création d’une entreprise", feedback: "C’est l’option quand aucun acteur ne peut porter la techno, ou quand vous voulez capter davantage de valeur et êtes prêt à l’engagement que cela suppose. Pensez au montage : licence exclusive ou transfert de propriété." },
                    { label: "Un co-développement ou un partenariat", feedback: "Formalisez tôt : un contrat de collaboration prévoit partage, protection et exploitation des résultats, ainsi que confidentialité et publication." },
                    { label: "Je ne sais pas encore", feedback: "Normal : c’est une question de posture autant que de marché. Mais ne la laissez pas pour la fin : elle conditionne vos étapes de recherche et de maturation." }
                ],
                closing: "« Mieux vaut une bonne licence qu’une mauvaise start-up. » Ce n’est pas un choix qu’on fait seul, ni un choix qu’on fait par défaut."
            },
            {
                id: "m2_colloque",
                type: "situation",
                label: "Mise en situation",
                title: "Un abstract à envoyer vendredi",
                question: "Vous avez obtenu un résultat qui pourrait répondre à un besoin industriel. Votre abstract de colloque doit partir vendredi. Que faites-vous ?",
                options: [
                    { text: "J’envoie l’abstract : un résumé reste trop court pour poser problème.", feedback: "Prudence : une présentation en colloque ou une mise en ligne peut compromettre une protection par brevet. Stéphanie invite à prendre le temps d’en parler avant." },
                    { text: "Je contacte mon service de valorisation avant l’envoi.", feedback: "C’est le bon réflexe. L’échange est confidentiel, et la démarche n’a pas vocation à ralentir la publication : elle peut aider à choisir ce que vous dévoilez." },
                    { text: "Je renonce au colloque et garde tout secret, sans en parler.", feedback: "Inutile de vous taire seul : sans échange, vous ne saurez pas si un brevet, le secret ou une autre voie est pertinent. « Ne restez pas seul face à ces questions. »" }
                ],
                closing: "Avant toute divulgation, faites le point sur trois éléments : confidentialité, stratégie de propriété intellectuelle, prochaines étapes."
            },
            {
                id: "m2_industriel",
                type: "situation",
                label: "Mise en situation",
                title: "Un industriel vous contacte",
                question: "Un industriel a lu votre article et souhaite discuter d’une partie de votre savoir-faire non publiée. Que faites-vous en premier ?",
                options: [
                    { text: "Je présente tout lors d’une visio : la confiance suffit à ce stade.", feedback: "Soizic le souligne : une collaboration ne repose pas uniquement sur la confiance. Pour un savoir-faire tenu secret, un contrat de confidentialité est vital." },
                    { text: "Je passe par ma valorisation pour poser un accord de confidentialité avant d’en parler.", feedback: "Oui : c’est le préalable à toute discussion sereine, et seules les personnes habilitées peuvent engager votre établissement." },
                    { text: "Je signe moi-même un accord pour aller vite.", feedback: "Attention : seules les personnes habilitées peuvent engager juridiquement votre établissement. Rapprochez-vous de votre chargé de partenariat et de valorisation avant toute signature." }
                ],
                closing: "Qui, dans votre établissement, doit être associé dès maintenant à cette réflexion ?"
            }
        ]
    },
    module3: {
        threshold: 70,
        intro: "Cette évaluation clôt le module 3 : dix activités pour faire le point sur les acteurs qui accompagnent un projet d’innovation, les financements qui correspondent à chaque stade et la place de votre propre projet. Comptez une quinzaine de minutes ; vos réponses sont enregistrées.",
        success: "Vous savez distinguer prématuration, maturation et incubation, associer un financement au stade d’un projet et identifier les interlocuteurs à solliciter au bon moment.",
        activities: [
            {
                id: "m3_stade_financement",
                type: "sort",
                label: "Trier",
                title: "Avant ou après la création ?",
                consigne: "Jean-Jacques le rappelle : certaines aides se ferment dès la création de la société. Rangez chaque financement selon le moment où il est mobilisable, d’après la chorale.",
                categories: [
                    { id: "ante", label: "Avant la création de la société" },
                    { id: "post", label: "Après la création de la société" }
                ],
                items: [
                    { text: "Un financement POC in Lab qui rémunère le chercheur pendant un an via le laboratoire.", cat: "ante" },
                    { text: "Des aides de la BPI pour payer les avocats qui rédigent les statuts.", cat: "ante" },
                    { text: "Une aide pour l’étude de propriété industrielle et les frais de dépôt de brevet.", cat: "ante" },
                    { text: "Les programmes de valorisation des universités ou du CNRS.", cat: "ante" },
                    { text: "Le programme Émergence de la BPI, environ 90 000 €.", cat: "post" },
                    { text: "Des investisseurs ou des clients.", cat: "post" }
                ],
                feedback: "Jusqu’à 100 000 € d’aides peuvent être perdus si l’on crée trop tôt : la création se planifie."
            },
            {
                id: "m3_dilutif",
                type: "sort",
                label: "Trier",
                title: "Dilutif ou non dilutif ?",
                consigne: "Rangez chaque source de financement selon qu’elle implique ou non d’ouvrir le capital.",
                categories: [
                    { id: "non_dilutif", label: "Sans céder de parts du capital" },
                    { id: "dilutif", label: "En ouvrant le capital" }
                ],
                items: [
                    { text: "Un financement de prématuration de la tutelle.", cat: "non_dilutif" },
                    { text: "Un ERC Proof of Concept.", cat: "non_dilutif" },
                    { text: "Une subvention obtenue en étant lauréat d’un concours.", cat: "non_dilutif" },
                    { text: "Des investisseurs qui apportent fonds, réseau et expertise contre une participation.", cat: "dilutif" },
                    { text: "La prise de participation d’AgroParisTech Innovation dans la start-up de Loïc.", cat: "dilutif" },
                    { text: "Des « tickets » de proches investisseurs qui ont cru en l’équipe.", cat: "dilutif" }
                ],
                feedback: "Les deux logiques peuvent être complémentaires ; le choix dépend de la maturité du projet, des besoins et de la stratégie."
            },
            {
                id: "m3_acteurs",
                type: "match",
                label: "Relier",
                title: "Qui fait quoi ?",
                consigne: "Reliez chaque structure à ce qu’elle apporte, d’après les experts du module.",
                pairs: [
                    { left: "SATT Paris-Saclay", right: "Investit pour maturer une technologie et la transférer à un industriel ou une start-up." },
                    { left: "Design Spot", right: "Travaille les usages, l’expérience utilisateur et les matériaux dès la conception." },
                    { left: "Matériothèque", right: "Permet de voir, toucher et comparer des centaines de matériaux innovants, biosourcés ou recyclés." },
                    { left: "Fab Lab", right: "Permet de passer vite de l’idée à une maquette, une première pièce ou un mécanisme testé." },
                    { left: "FoodinLab", right: "Accompagne des projets liés à l’alimentation." },
                    { left: "Structure de valorisation de la tutelle", right: "Pose le diagnostic de départ et gère l’administratif des appels à projets." }
                ],
                feedback: "Il n’existe pas un parcours unique : l’enjeu est de trouver la bonne ressource au bon moment."
            },
            {
                id: "m3_montants",
                type: "match",
                label: "Relier",
                title: "Un dispositif, un ordre de grandeur",
                consigne: "Reliez chaque dispositif à l’ordre de grandeur cité dans les vidéos.",
                pairs: [
                    { left: "Prématuration (POC in Lab)", right: "Environ 100 000 € pendant un an." },
                    { left: "Maturation en SATT", right: "Environ 500 000 € en moyenne." },
                    { left: "ERC Proof of Concept", right: "Jusqu’à 150 000 € sur 18 mois." },
                    { left: "Concours i-Lab", right: "Entre 300 000 et 600 000 €." },
                    { left: "EIC Pathfinder", right: "Jusqu’à 3 millions d’euros." }
                ],
                feedback: "Chaque montant correspond à un stade : on ne finance pas une preuve de concept comme une conquête de marché."
            },
            {
                id: "m3_parcours_satt",
                type: "order",
                label: "Remettre dans l’ordre",
                title: "Le chemin vers la maturation",
                consigne: "Remettez dans l’ordre les étapes décrites par Stéphanie.",
                items: [
                    "Valider une première preuve de concept grâce à un financement de prématuration.",
                    "Mener une étude de positionnement technico-économique, à partir d’une étude de foisonnement.",
                    "Pitcher devant le comité de sélection de la SATT.",
                    "Co-construire le dossier d’investissement pendant trois à six mois.",
                    "Passer devant le comité d’investissement, puis le conseil d’administration.",
                    "Transférer la technologie vers une entreprise existante ou une start-up."
                ],
                feedback: "Environ 55 % des projets passent le comité de sélection, puis 80 % le comité d’investissement."
            },
            {
                id: "m3_etude_marche",
                type: "order",
                label: "Remettre dans l’ordre",
                title: "Mener une étude de marché",
                consigne: "Remettez dans l’ordre la démarche d’étude de marché décrite par Stéphanie.",
                items: [
                    "Rechercher des données bibliographiques et explorer les bases de données, brevets compris.",
                    "Interroger des experts industriels ou des cliniciens sur leurs pratiques.",
                    "Identifier ce qui marche, ce qui ne marche pas et le besoin non satisfait.",
                    "Échanger sur la réceptivité de la technologie et la faire challenger."
                ],
                feedback: "La technologie ne se présente qu’« après seulement » : on comprend d’abord le terrain."
            },
            {
                id: "m3_parcours_fatoumata",
                type: "order",
                label: "Remettre dans l’ordre",
                title: "Du diagnostic à la levée de fonds",
                consigne: "Remettez dans l’ordre le parcours de financement présenté par Fatoumata.",
                items: [
                    "Poser un diagnostic avec la structure de valorisation.",
                    "Prouver la faisabilité technique grâce à la prématuration.",
                    "Développer un démonstrateur ou un prototype opérationnel.",
                    "Monter en compétence sur le business (RISE, Lab2Biz, incubateur).",
                    "Pitcher lors d’événements et concours pour lever des fonds."
                ],
                feedback: "Choisir le bon dispositif au bon moment évite les ruptures de financement."
            },
            {
                id: "m3_besoin_accompagnement",
                type: "scale",
                label: "Me situer",
                title: "De quel accompagnement ai-je besoin ?",
                question: "Pour la prochaine étape de votre projet (ou d’un résultat de votre recherche), quel accompagnement vous semble le plus nécessaire ?",
                levels: [
                    { label: "Vérifier la faisabilité de ma technologie", feedback: "C’est le terrain de la prématuration : POC in Lab, financements des tutelles, et en Europe l’ERC Proof of Concept. Commencez par un diagnostic avec votre structure de valorisation." },
                    { label: "Consolider une preuve de concept", feedback: "La maturation en SATT suppose un TRL 3-4, un marché applicatif identifié et une stratégie de propriété intellectuelle. Où en êtes-vous sur chacun ?" },
                    { label: "Tester un usage, fabriquer une maquette", feedback: "Fab Labs, Design Spot, Matériothèque : expérimentez tôt, et pensez usages et matériaux dès la conception." },
                    { label: "Travailler mon modèle économique", feedback: "Incubateurs et programmes comme RISE ou Lab2Biz vous aident à affiner la proposition de valeur et à renforcer l’équipe, notamment si vous cherchez un CEO." }
                ],
                closing: "Ne choisissez pas une structure pour sa seule notoriété : vérifiez qu’elle correspond aux besoins réels de votre projet."
            },
            {
                id: "m3_capital",
                type: "scale",
                label: "Me situer",
                title: "Partager le capital ?",
                question: "Si votre projet menait à une start-up, seriez-vous prêt à partager le capital et certaines décisions avec des investisseurs ?",
                levels: [
                    { label: "Non, je privilégie le non dilutif", feedback: "Aides, concours, prématuration et maturation permettent d’aller loin sans céder de parts. Planifiez-les avant la création : beaucoup se ferment ensuite." },
                    { label: "Oui, mais avec des investisseurs qui accompagnent", feedback: "C’est le choix de l’équipe de Loïc : des profils plus raisonnables, moins d’attentes, plus d’accompagnement. Et vous, investiriez-vous aussi votre propre argent ?" },
                    { label: "Oui, si c’est nécessaire pour changer d’échelle", feedback: "Rappelez-vous Jean-Jacques : les investisseurs parient sur une équipe. Votre équipe est-elle complète et complémentaire ?" },
                    { label: "Je ne sais pas encore", feedback: "C’est légitime. Les chargés de partenariat et de valorisation de votre établissement peuvent vous aider à construire une stratégie de financement cohérente." }
                ],
                closing: "Une prise de participation d’une structure dans votre future entreprise est-elle acceptable, et selon quelles modalités ? La question mérite d’être posée tôt."
            },
            {
                id: "m3_competences",
                type: "situation",
                label: "Mise en situation",
                title: "Il vous manque des compétences",
                question: "Vous envisagez de valoriser un résultat, mais vous mesurez tout ce qui vous manque : marché, juridique, finance. Que faites-vous en premier ?",
                options: [
                    { text: "Je dresse la liste complète de ce qui me manque avant d’aller plus loin.", feedback: "Loïc met en garde : « si vous faites la liste des compétences qui vous manquent, vous n’y allez pas ». C’est en s’entourant qu’on les acquiert." },
                    { text: "Je contacte ma structure de valorisation pour un diagnostic.", feedback: "C’est le point de départ conseillé par Fatoumata et Yoann, même si le projet n’en est qu’au stade de l’idée." },
                    { text: "Je cherche un cofondateur aux compétences complémentaires.", feedback: "C’est ce qu’a fait Jean-Jacques : une équipe complémentaire a convaincu les investisseurs. Veillez simplement à ne pas créer la société trop tôt." }
                ],
                closing: "Personne ne maîtrise seul toutes les dimensions d’un projet : savoir qui solliciter, à quel moment et pour quel besoin est une compétence qui s’apprend."
            }
        ]
    },
    module4: {
        threshold: 70,
        intro: "Cette évaluation clôt le module 4 : onze activités pour revenir sur la construction de l’équipe, l’organisation des relations entre associés et l’apprentissage d’un nouveau langage, puis pour situer votre propre projet. Comptez une quinzaine de minutes ; vos réponses sont enregistrées.",
        success: "Vous savez identifier les compétences qui manquent à une équipe, distinguer parts sociales et propriété intellectuelle, et expliquer comment s’acquiert la langue de l’entrepreneuriat.",
        activities: [
            {
                id: "m4_equipe_bancale",
                type: "sort",
                label: "Trier",
                title: "Une équipe parfaite… pour quelle étape ?",
                consigne: "Jean-Jacques juge son équipe « parfaite » pour la preuve de concept, mais « bancale » pour l’entreprise. Rangez chaque compétence selon l’étape où elle était présente ou manquante.",
                categories: [
                    { id: "poc", label: "Présente : suffisait pour la preuve de concept" },
                    { id: "entreprise", label: "Manquante : requise pour l’entreprise" }
                ],
                items: [
                    { text: "Compétence d’ingénieur", cat: "poc" },
                    { text: "Expertise scientifique du domaine", cat: "poc" },
                    { text: "Marketing et ventes", cat: "entreprise" },
                    { text: "Comptabilité", cat: "entreprise" },
                    { text: "Ressources humaines", cat: "entreprise" },
                    { text: "Logistique et production", cat: "entreprise" }
                ],
                feedback: "« Là, on avait zéro compétence, zéro expérience. » Pascal Corbel le confirme : personne n’a tout, c’est l’équipe qui rassemble collectivement les compétences."
            },
            {
                id: "m4_cercles_equipe",
                type: "match",
                label: "Relier",
                title: "Les cercles autour d’une entreprise",
                consigne: "Reliez chaque composante de l’entourage décrit par Muriel, Sylvia et Loïc à son rôle.",
                pairs: [
                    { left: "Le noyau central", right: "Les cofondatrices et l’ingénieur qui conduit les développements cliniques et scientifiques." },
                    { left: "Le comité stratégique", right: "Des conseils, des orientations et l’ouverture d’un réseau." },
                    { left: "Le comité scientifique", right: "Des chercheurs qui guident et aident aux choix." },
                    { left: "La SATT", right: "Prématuration, maturation, réseau et appui au recrutement d’un dirigeant." },
                    { left: "Le CEO recruté par Sylvia", right: "La double culture pharma et biotech, et la confiance face aux investisseurs." }
                ],
                feedback: "« Plus un projet est ambitieux, plus l’entourage est important. » Chaque cercle a sa place : « il n’y a pas de place pour l’ego »."
            },
            {
                id: "m4_diriger_ou_non",
                type: "sort",
                label: "Trier",
                title: "Diriger son entreprise ou rester scientifique ?",
                consigne: "Pascal Corbel distingue deux voies. Rangez chaque démarche dans la voie à laquelle il la rattache.",
                categories: [
                    { id: "diriger", label: "Je veux diriger l’entreprise" },
                    { id: "rester", label: "Je préfère rester dans le domaine scientifique" }
                ],
                items: [
                    { text: "Constituer un socle minimal de connaissances pour interagir avec les spécialistes.", cat: "diriger" },
                    { text: "Déterminer quels domaines gérer en interne et lesquels sous-traiter.", cat: "diriger" },
                    { text: "Chercher des associés, salariés, fournisseurs ou partenaires pour les domaines retenus.", cat: "diriger" },
                    { text: "Recruter une dirigeante ou un dirigeant, avec un accompagnement fortement conseillé.", cat: "rester" },
                    { text: "Mener un « véritable casting » pour trouver la bonne double culture.", cat: "rester" },
                    { text: "Approfondir les échanges avec les candidats pour vérifier l’alignement sur les finalités et les valeurs.", cat: "rester" }
                ],
                feedback: "Aucun des quatre chercheurs n’a pris la direction opérationnelle de son entreprise, mais ce n’est pas la seule voie possible. Dans les deux cas, les réseaux d’aide aux entrepreneurs sont un appui."
            },
            {
                id: "m4_contrat_vrai_faux",
                type: "sort",
                label: "Trier",
                title: "Ce que dit le droit des relations entre associés",
                consigne: "D’après Antoine Latreille, rangez chaque affirmation.",
                categories: [
                    { id: "juste", label: "Conforme à ce qu’il explique" },
                    { id: "faux", label: "Contraire à ce qu’il explique" }
                ],
                items: [
                    { text: "Dans la majorité des cas, l’employeur détient les droits de PI sur l’innovation.", cat: "juste" },
                    { text: "Il faut acter les apports de chacun très en amont, même quand toute l’énergie va au développement.", cat: "juste" },
                    { text: "Un bon contrat reste dans un tiroir parce qu’il décrit la réalité.", cat: "juste" },
                    { text: "La répartition des parts de la société suit la propriété des droits de PI.", cat: "faux" },
                    { text: "Rédiger un contrat entre collègues traduit une forme de suspicion.", cat: "faux" },
                    { text: "Mieux vaut attendre le succès pour clarifier les rôles, afin de ne froisser personne.", cat: "faux" }
                ],
                feedback: "« Le non-dit est toujours source de tension en aval. » Le contrat clarifie, ne fige pas tout, et sert en cas de dissension ou de virage."
            },
            {
                id: "m4_apprentissage",
                type: "order",
                label: "Remettre dans l’ordre",
                title: "Une boucle d’apprentissage",
                consigne: "Remettez dans l’ordre le mécanisme décrit par Muriel et repris par Pascal Corbel à propos de l’article réécrit par Loïc.",
                items: [
                    "Écrire un premier texte avec ses termes de scientifique.",
                    "Le confronter à des lecteurs non académiques.",
                    "Sentir que le message ne passe pas.",
                    "Le reprendre en parlant de bénéfices et de retour sur investissement.",
                    "Recommencer, de façon graduelle, à chaque nouvel échange."
                ],
                feedback: "« Un essai, un retour, une correction. » Adapter son vocabulaire ne se décide ni en un jour, ni seul devant une feuille de papier."
            },
            {
                id: "m4_formations",
                type: "match",
                label: "Relier",
                title: "Trois formes de formation",
                consigne: "Reliez chaque forme de formation, citée par Pascal Corbel, à ce qu’en disent les témoins.",
                pairs: [
                    { left: "Formation courte et généraliste en incubateur", right: "Les « cours de B.A.-BA » de Jean-Jacques et son petit cahier de vocabulaire." },
                    { left: "Formation sectorielle proposée par la SATT", right: "Une sorte de MBA en santé : écosystème pharma, négociation, pitch, accès au marché." },
                    { left: "Plusieurs mois à HEC, financés par la SATT", right: "Deux jeunes scientifiques démoralisés au début, puis transformés et confiants." },
                    { left: "Le « deuxième niveau » de la langue", right: "Finance, comptabilité et droit : statuts et PI discutés avec les investisseurs." }
                ],
                feedback: "Les formations accélèrent l’apprentissage et évitent des erreurs inutiles ; elles proposent des méthodes à adapter à chaque cas, car aucun protocole ne se standardise."
            },
            {
                id: "m4_recit",
                type: "sort",
                label: "Trier",
                title: "Le mythe et la réalité",
                consigne: "Pascal Corbel oppose une image courante de l’entrepreneur à la réalité observée par la recherche. Rangez chaque énoncé.",
                categories: [
                    { id: "mythe", label: "L’image commode et valorisante" },
                    { id: "realite", label: "La réalité du processus" }
                ],
                items: [
                    { text: "Une capacité innée à détecter des besoins invisibles.", cat: "mythe" },
                    { text: "Une vision stratégique fixée d’avance, avec des étapes clairement identifiées.", cat: "mythe" },
                    { text: "Un profil type d’entrepreneur.", cat: "mythe" },
                    { text: "Des tâtonnements, des rencontres, des avancées avec les moyens du bord.", cat: "realite" },
                    { text: "On apprend sur le marché au fil des rencontres avec clients et partenaires.", cat: "realite" },
                    { text: "On apprend à mieux connaître ses associés et à surmonter les barrières.", cat: "realite" }
                ],
                feedback: "Créer une entreprise n’est « qu’un long processus d’apprentissage ». Les récits de fondateurs prennent souvent quelques raccourcis."
            },
            {
                id: "m4_competences_manquantes",
                type: "scale",
                label: "Me situer",
                title: "Les compétences qui manquent à mon projet",
                question: "Pensez à votre projet (ou à un résultat de votre recherche). Où en êtes-vous de l’identification des compétences complémentaires dont il aurait besoin ?",
                levels: [
                    { label: "Je n’y ai pas encore réfléchi", feedback: "C’est fréquent : Loïc et Jean-Jacques ont d’abord dû constater ce qu’ils « ne savaient pas faire ». Commencez par lister les domaines évoqués par Pascal Corbel : marché, finance, droit, marketing, logistique…" },
                    { label: "Je sais ce qui me manque, sans savoir où le trouver", feedback: "Les structures d’accompagnement et les réseaux d’aide aux entrepreneurs sont faits pour cela : Loïc retient surtout l’apport en réseau de la SATT." },
                    { label: "J’ai identifié des personnes, sans avoir vérifié notre alignement", feedback: "Pascal Corbel insiste : l’alignement sur les finalités et les valeurs « ne se vérifie pas sur un CV ». Prenez le temps d’approfondir les échanges." },
                    { label: "Mon équipe est constituée et complémentaire", feedback: "Posez-vous alors les questions de la conclusion : partageons-nous une vision commune ? Rôles et contributions sont-ils écrits ? Avons-nous anticipé la gestion des désaccords ?" }
                ]
            },
            {
                id: "m4_place",
                type: "situation",
                label: "Mise en situation",
                title: "Votre place dans la future entreprise",
                question: "Votre projet se dirige vers une création d’entreprise. Quelle place envisagez-vous d’y occuper ?",
                options: [
                    { text: "La direction opérationnelle.", feedback: "Constituez un socle minimal de connaissances pour dialoguer avec les spécialistes, puis décidez ce qui se gère en interne ou se sous-traite. Muriel, bien qu’entourée d’une dirigeante compétente, a ressenti le besoin de se former elle-même." },
                    { text: "Un rôle scientifique, avec un dirigeant recruté.", feedback: "C’est le choix de Sylvia, accompagnée par la SATT pour un « véritable casting ». L’accompagnement ne fait pas tout : vérifiez l’alignement sur les finalités et les valeurs." },
                    { text: "Un rôle de conseil, par exemple au comité scientifique.", feedback: "Muriel décrit un comité scientifique de chercheurs qui guident les choix. Quelle que soit la place, Antoine Latreille rappelle d’acter tôt les apports de chacun : chaque rôle ne confère pas les mêmes droits." },
                    { text: "Je ne sais pas encore.", feedback: "C’est une question que les quatre chercheurs ont tous fini par trancher. Pascal Corbel le rappelle : aucun n’a pris la direction opérationnelle, mais ce n’est pas la seule voie possible." }
                ],
                closing: "Quelle que soit votre place, souvenez-vous du mot de Sylvia : « Il n’y a pas de place pour l’ego. »"
            },
            {
                id: "m4_contrat_situation",
                type: "situation",
                label: "Mise en situation",
                title: "Entre collègues, faut-il un contrat ?",
                question: "Vous lancez le projet avec deux collègues dont vous êtes proche. L’une d’elles propose d’écrire dès maintenant qui apporte quoi. Comment réagissez-vous ?",
                options: [
                    { text: "J’hésite : cela risque de casser la confiance entre nous.", feedback: "C’est le risque que pointe Antoine Latreille : avec des relations fortes, on reste dans le flou. Or la rédaction d’un contrat clarifie ; elle n’est pas de la suspicion et ne déshumanise pas le projet." },
                    { text: "J’accepte, mais je préfère attendre les premiers financements.", feedback: "« L’anticipation est la règle d’or. » Les enjeux de gouvernance, de pouvoir ou financiers peuvent arriver vite avec le succès, et les arbitrages sont alors difficiles." },
                    { text: "J’accepte et je propose de nous faire aider.", feedback: "C’est le conseil d’Antoine Latreille : « Faites-vous aider. » Pensez aussi à l’employeur, qui détient le plus souvent les droits de PI." }
                ],
                closing: "« Un bon contrat est celui qui reste dans un tiroir » : il décrit une réalité partagée et devient utile en cas de crise."
            },
            {
                id: "m4_langage",
                type: "scale",
                label: "Me situer",
                title: "La langue de l’entrepreneuriat et moi",
                question: "Pour présenter votre recherche à un industriel, un investisseur ou un futur utilisateur, où en êtes-vous ?",
                levels: [
                    { label: "Je parle surtout en termes techniques", feedback: "C’est le point de départ de Loïc. Essayez de reformuler votre résultat en bénéfices et en gains pour votre interlocuteur, puis observez ce qui passe ou non." },
                    { label: "J’adapte mon discours, mais au cas par cas", feedback: "C’est ainsi que cela s’apprend : graduellement, en discutant avec les autres. Gardez une trace des mots qui fonctionnent, comme le petit cahier de Jean-Jacques." },
                    { label: "Je maîtrise le vocabulaire de base, pas la finance ni le droit", feedback: "C’est le « deuxième niveau » décrit par Jean-Jacques : une formation, ou une personne « bilingue » dans l’équipe, peut faire gagner beaucoup de temps." },
                    { label: "Je suis à l’aise avec la plupart des interlocuteurs", feedback: "Comme Muriel, vous pouvez encore enrichir votre posture : écosystème des investisseurs, pitch, accès au marché. Et rappelez-vous qu’on ne cesse pas d’être chercheur pour autant." }
                ]
            }
        ]
    },
    module5: {
        threshold: 70,
        intro: "Cette évaluation clôt le module 5 : dix activités pour faire le point sur l’évolution du métier de chercheur, sur les collaborations et sur votre propre projet. Comptez une quinzaine de minutes ; vos réponses sont enregistrées.",
        success: "Vous savez articuler recherche et engagement entrepreneurial, distinguer une collaboration d’une prestation et repérer ce qui sécurise un partenariat.",
        activities: [
            {
                id: "m5_concilier",
                type: "sort",
                label: "Trier",
                title: "Articuler ou rompre ?",
                consigne: "Bernard parle d’articuler plutôt que de choisir. Rangez chaque situation selon ce qu’en disent les vidéos.",
                categories: [
                    { id: "articuler", label: "Une forme d’engagement compatible avec le métier académique" },
                    { id: "vigilance", label: "Un point de vigilance à concilier" }
                ],
                items: [
                    { text: "Siéger au comité scientifique de l’entreprise en restant enseignant-chercheur.", cat: "articuler" },
                    { text: "Siéger au conseil de surveillance et réinvestir cette expérience dans les instances de l’université.", cat: "articuler" },
                    { text: "Encourager des collègues à se lancer, en ambassadeur de l’entrepreneuriat.", cat: "articuler" },
                    { text: "Le temps long de la recherche n’est pas toujours celui du marché.", cat: "vigilance" },
                    { text: "L’exigence de publication doit s’articuler avec la protection de la propriété intellectuelle.", cat: "vigilance" },
                    { text: "Préserver son indépendance et la confiance attachée à sa fonction.", cat: "vigilance" }
                ],
                feedback: "Ces exigences ne rendent pas les activités incompatibles : elles appellent un cadre clair, un accompagnement adapté et une vigilance constante."
            },
            {
                id: "m5_financement",
                type: "order",
                label: "Remettre dans l’ordre",
                title: "Financer un projet qui apprend",
                consigne: "Pascal décrit un financement progressif. Remettez les étapes dans l’ordre.",
                items: [
                    "Investir environ 100 000 euros pour voir.",
                    "Recueillir des retours clients et des données d’utilisation.",
                    "Investir environ 1,5 million pour l’industrialisation et la commercialisation à petite échelle.",
                    "Prouver qu’il existe une réponse du marché.",
                    "Lever environ 15 millions pour accélérer la croissance."
                ],
                feedback: "« On mise rarement 15 millions d’euros sur la base d’un simple prototype de laboratoire. » Les ordres de grandeur varient selon les secteurs, mais la logique d’apprentissage demeure."
            },
            {
                id: "m5_experimenter",
                type: "sort",
                label: "Trier",
                title: "Qu’est-ce qu’une expérimentation ?",
                consigne: "Pour Pascal, on tente de concevoir le plus d’activités possible comme des expérimentations. Rangez chaque énoncé.",
                categories: [
                    { id: "oui", label: "Conforme à la posture décrite par Pascal" },
                    { id: "non", label: "Contraire à cette posture" }
                ],
                items: [
                    { text: "Tester un concept lors d’une rencontre avec un client potentiel.", cat: "oui" },
                    { text: "Trouver un client pilote qui teste l’offre en conditions réelles.", cat: "oui" },
                    { text: "Commercialiser une première version un peu fruste pour glaner des retours.", cat: "oui" },
                    { text: "Tout miser d’emblée sur un coup de poker.", cat: "non" },
                    { text: "Se fier à l’évaluation technique initiale et ne plus en changer.", cat: "non" },
                    { text: "Considérer qu’un pivot est un échec à éviter à tout prix.", cat: "non" }
                ],
                feedback: "La grande majorité des projets pivotent : ce qui compte, c’est la capacité à prendre un virage. Cette posture est loin d’être antinomique de celle d’un chercheur."
            },
            {
                id: "m5_collab_prestation",
                type: "sort",
                label: "Trier",
                title: "Collaboration ou prestation ?",
                consigne: "Rémi distingue deux cadres contractuels. Rangez chaque situation.",
                categories: [
                    { id: "collab", label: "Collaboration" },
                    { id: "presta", label: "Prestation" }
                ],
                items: [
                    { text: "Le laboratoire apporte l’encadrement, l’entreprise des moyens financiers et des cas d’usage.", cat: "collab" },
                    { text: "L’entreprise fournit des données et des moyens d’essai, le laboratoire son savoir-faire.", cat: "collab" },
                    { text: "Chacun apporte, chacun attend quelque chose, tout le monde y trouve un bénéfice.", cat: "collab" },
                    { text: "L’entreprise commande des mesures et achète les résultats.", cat: "presta" },
                    { text: "Une partie se positionne uniquement en acheteuse.", cat: "presta" }
                ],
                feedback: "La complémentarité ne se résume pas à « encadrement contre financement » : moyens d’essai, données, cas d’usage, savoir-faire peuvent aussi s’échanger."
            },
            {
                id: "m5_reperes",
                type: "match",
                label: "Relier",
                title: "Les repères d’une collaboration équilibrée",
                consigne: "Reliez chaque repère cité par Rémi à la question qu’il pose.",
                pairs: [
                    { left: "Se protéger en amont", right: "Qu’est-ce que je risque de perdre en parlant d’un résultat, d’un prototype, d’une donnée ?" },
                    { left: "Objectifs partagés", right: "Pourquoi collaborer, sans que l’un travaille pour l’agenda de l’autre ?" },
                    { left: "Complémentarité", right: "Qui apporte quoi ?" },
                    { left: "Ressources et engagement", right: "Combien de temps, quelles personnes, quels moyens de chaque côté ?" },
                    { left: "Gouvernance", right: "Qui décide quoi quand ça coince ?" },
                    { left: "Bénéfices", right: "Comment se partage ce qui sera créé ensemble ?" }
                ],
                feedback: "Pas besoin d’un organigramme complexe : il s’agit d’anticiper. Et de garder en tête ses lignes rouges, comme pouvoir publier dans un délai raisonnable."
            },
            {
                id: "m5_contrat",
                type: "match",
                label: "Relier",
                title: "Le vocabulaire du contrat",
                consigne: "Reliez chaque notion à ce qu’en dit Nelly.",
                pairs: [
                    { left: "Accord de confidentialité", right: "Conserve le caractère confidentiel des informations échangées et limite le risque de vol de savoir-faire." },
                    { left: "Connaissances propres", right: "Ce qui appartient à une partie avant la collaboration ou est acquis en dehors d’elle." },
                    { left: "Copropriété des résultats", right: "Adaptée quand chaque partie apporte moyens et connaissances à un projet commun." },
                    { left: "Domaine d’exploitation exclusif", right: "À préciser pour la start-up ou le partenaire quand le projet vise un transfert." },
                    { left: "Clause de résiliation", right: "La porte de sortie en cas de non-respect des obligations contractuelles." }
                ],
                feedback: "Le réflexe utile : contacter sa structure de valorisation le plus tôt possible, pour l’accord de confidentialité, les connaissances propres et le contrat de collaboration."
            },
            {
                id: "m5_etapes",
                type: "order",
                label: "Remettre dans l’ordre",
                title: "De la prospection à la négociation",
                consigne: "Remettez dans l’ordre les phases décrites par Rémi.",
                items: [
                    "Prospecter : salons, rendez-vous d’affaires, réseau.",
                    "Faire émerger l’expression du besoin de l’interlocuteur.",
                    "Présenter son travail avec précision, sous accord de confidentialité si des éléments sont protégés.",
                    "Confirmer l’intérêt mutuel et réciproque.",
                    "Dimensionner le projet : objectifs, moyens, temporalité.",
                    "Négocier, entouré de son service de valorisation."
                ],
                feedback: "« Une collaboration qui démarre sur de mauvaises bases se passera mal. » On cherche des conditions acceptables pour toutes les parties, pas les meilleures à tout prix."
            },
            {
                id: "m5_casquette",
                type: "scale",
                label: "Me situer",
                title: "Quelle casquette pour moi ?",
                question: "Bernard décrit plusieurs façons d’élargir le métier. Laquelle vous semble aujourd’hui la plus proche de votre situation ?",
                levels: [
                    { label: "Conseiller scientifique", feedback: "C’est la posture de Loïc au comité scientifique : un apport réel, à condition de préserver votre impartialité et de bien distinguer vos responsabilités." },
                    { label: "Acteur stratégique", feedback: "Comme Jean-Jacques au conseil de surveillance, vous apprendrez beaucoup du monde de l’entreprise. Pensez à réinvestir cette expérience dans votre établissement." },
                    { label: "Médiateur entre la science et la société", feedback: "Rendre visible l’utilité de la recherche, c’est ce que Muriel appelle un « fabuleux intégrateur social ». Un produit concret parle à tous." },
                    { label: "Je ne me projette pas encore", feedback: "La conclusion du grain le rappelle : entreprendre s’apprend, et il n’est pas nécessaire de tout maîtriser dès le départ." }
                ],
                closing: "L’enjeu n’est pas de choisir entre recherche et innovation, mais de les faire dialoguer."
            },
            {
                id: "m5_partenariat",
                type: "scale",
                label: "Me situer",
                title: "Mon partenariat est-il prêt ?",
                question: "Pensez à un partenariat, actuel ou envisagé, autour de votre recherche. Quel repère vous semble le moins clair aujourd’hui ?",
                levels: [
                    { label: "L’objectif commun", feedback: "Si les objectifs restent flous, l’un des deux travaillera pour l’agenda de l’autre. Vérifiez que l’objectif est compris de la même façon par tous." },
                    { label: "La répartition des rôles et des décisions", feedback: "Sans organigramme complexe : qui décide quoi, à quel moment, et que fait-on quand ça coince ?" },
                    { label: "Les connaissances antérieures de chacun", feedback: "Dressez-en l’état des lieux et formalisez-les avec votre structure de valorisation, pour qu’elles ne se confondent pas avec les résultats communs." },
                    { label: "Le cadre juridique", feedback: "Accord de confidentialité, contrat de collaboration, clauses de publication : sollicitez les référents de votre établissement." }
                ],
                closing: "Collaborer n’est pas seulement réunir des expertises : c’est organiser leur complémentarité pour atteindre un objectif commun."
            },
            {
                id: "m5_publication",
                type: "situation",
                label: "Mise en situation",
                title: "Publier pendant une collaboration",
                question: "En cours de collaboration, vous obtenez un résultat important et souhaitez le soumettre rapidement à une conférence. Que faites-vous en premier ?",
                options: [
                    { text: "Je soumets : la liberté académique prime.", feedback: "Nelly rappelle que les projets de publication doivent être validés au préalable par les parties, et qu’un brevet éventuel doit être déposé avant la divulgation, sinon le résultat tombe dans le domaine public." },
                    { text: "Je soumets le projet aux partenaires pour validation.", feedback: "C’est le cadre prévu. Le savoir-faire stratégique peut être retiré du texte, mais ces modifications doivent préserver la qualité scientifique de la publication." },
                    { text: "J’en parle d’abord à ma structure de valorisation.", feedback: "Bon réflexe : elle peut vérifier ce que prévoit le contrat et s’il faut déposer une demande de brevet avant toute divulgation, y compris orale." }
                ],
                closing: "Pour un académique, pouvoir publier dans un délai raisonnable est une ligne rouge légitime : mieux vaut l’écrire dans le contrat dès le départ."
            }
        ]
    },
    module6: {
        threshold: 70,
        intro: "Cette évaluation clôt le parcours : dix activités pour relier ce que vous avez vu dans les six modules et vous situer sur votre propre projet. Comptez une quinzaine de minutes ; vos réponses sont enregistrées.",
        success: "Vous savez situer un projet dans le cycle de l’innovation, choisir les bons réflexes de protection, de valorisation et de financement, et identifier votre prochaine étape.",
        activities: [
            {
                id: "m6_phases",
                type: "sort",
                label: "Trier",
                title: "Les trois phases du cycle",
                consigne: "Monica décrit trois phases. Rangez chaque action dans la phase correspondante.",
                categories: [
                    { id: "recherche", label: "Recherche et expérimentation" },
                    { id: "propulsion", label: "Propulsion des résultats" },
                    { id: "collectif", label: "Mise au service du collectif" }
                ],
                items: [
                    { text: "Sélectionner les hypothèses les plus prometteuses et les mettre à l’épreuve.", cat: "recherche" },
                    { text: "Accepter essais et erreurs, parfois changer de direction.", cat: "recherche" },
                    { text: "Évaluer le potentiel d’un résultat prometteur et envisager comment le valoriser.", cat: "propulsion" },
                    { text: "Solliciter des spécialistes de la PI, du transfert ou de l’entrepreneuriat.", cat: "propulsion" },
                    { text: "Concevoir une solution adaptée aux usages et organiser sa production.", cat: "collectif" },
                    { text: "Tenir compte des contraintes réglementaires et organisationnelles pour la diffusion.", cat: "collectif" }
                ],
                feedback: "Ces phases ne s’enchaînent pas de façon strictement linéaire : les retours du terrain peuvent faire revenir en arrière."
            },
            {
                id: "m6_maturite",
                type: "match",
                label: "Relier",
                title: "Les jalons de maturité",
                consigne: "Reliez chaque notion à ce qu’elle permet (conclusion du grain 3).",
                pairs: [
                    { left: "Preuve de concept", right: "Tester une hypothèse." },
                    { left: "Prototype", right: "Éprouver une solution." },
                    { left: "MVP", right: "Confronter une première version aux besoins des utilisateurs." },
                    { left: "TRL", right: "Situer la maturité technologique, entre 1 et 9." },
                    { left: "Maturation", right: "Consolider le projet en vue d’un éventuel transfert." }
                ],
                feedback: "Avancer par étapes selon la maturité réduit les incertitudes. La prématuration, elle, explore le potentiel et teste les hypothèses."
            },
            {
                id: "m6_protection",
                type: "sort",
                label: "Trier",
                title: "Brevet ou secret ?",
                consigne: "Il n’existe pas de stratégie de propriété intellectuelle universelle. Rangez chaque caractéristique.",
                categories: [
                    { id: "brevet", label: "Brevet" },
                    { id: "secret", label: "Secret" }
                ],
                items: [
                    { text: "Implique une divulgation de l’invention dans une procédure définie.", cat: "brevet" },
                    { text: "Suppose de vérifier quels brevets existent déjà et à qui ils appartiennent.", cat: "brevet" },
                    { text: "Vise à prévenir la contrefaçon d’une avancée technologique publiée.", cat: "brevet" },
                    { text: "Suppose de maîtriser la diffusion des informations sensibles.", cat: "secret" },
                    { text: "Repose sur des mesures de confidentialité adaptées.", cat: "secret" }
                ],
                feedback: "Le brevet n’est qu’une option parmi d’autres (secret, droit d’auteur pour les logiciels…). Les juristes PI de votre établissement aident à choisir."
            },
            {
                id: "m6_financement",
                type: "sort",
                label: "Trier",
                title: "Dilutif ou non dilutif ?",
                consigne: "Rangez chaque situation de financement.",
                categories: [
                    { id: "non_dilutif", label: "Financement non dilutif" },
                    { id: "dilutif", label: "Financement dilutif" }
                ],
                items: [
                    { text: "Une aide publique qui soutient le projet sans céder de parts.", cat: "non_dilutif" },
                    { text: "Un prix remporté à un concours d’innovation.", cat: "non_dilutif" },
                    { text: "Un investisseur apporte des fonds et un réseau contre une participation.", cat: "dilutif" },
                    { text: "Ouvrir le capital et partager certaines décisions avec des investisseurs.", cat: "dilutif" }
                ],
                feedback: "Les deux logiques peuvent être complémentaires ; le choix dépend de la maturité, des besoins financiers et de la stratégie."
            },
            {
                id: "m6_accompagnement",
                type: "match",
                label: "Relier",
                title: "Qui fait quoi dans l’écosystème ?",
                consigne: "Reliez chaque dispositif à ce qu’il apporte (modules 2 et 3).",
                pairs: [
                    { left: "Prématuration", right: "Explorer le potentiel et tester les hypothèses." },
                    { left: "Maturation", right: "Lever les incertitudes et consolider en vue d’un transfert." },
                    { left: "Incubation", right: "Accompagner le développement entrepreneurial." },
                    { left: "Fab Labs, plateformes d’expérimentation", right: "Concevoir, tester et améliorer une solution." },
                    { left: "Déclaration d’invention", right: "Signaler formellement une invention à son établissement, sans protéger juridiquement à elle seule." }
                ],
                feedback: "Ne choisissez pas une structure pour sa seule notoriété : vérifiez qu’elle répond aux besoins réels de votre projet et examinez ses conditions."
            },
            {
                id: "m6_divulgation",
                type: "order",
                label: "Remettre dans l’ordre",
                title: "Avant de présenter un résultat prometteur",
                consigne: "Remettez dans un ordre cohérent les réflexes rappelés au module 2.",
                items: [
                    "Repérer un résultat prometteur.",
                    "Contacter le service de valorisation ou le référent PI, sans attendre le prochain séminaire.",
                    "Faire une déclaration d’invention pour engager son évaluation.",
                    "Définir la stratégie : confidentialité, forme de protection, prochaines étapes.",
                    "Communiquer ou s’engager avec un partenaire, dans un cadre sécurisé."
                ],
                feedback: "Protéger ne s’improvise pas, cela s’anticipe. Seules les personnes habilitées peuvent engager juridiquement votre établissement."
            },
            {
                id: "m6_collaboration",
                type: "sort",
                label: "Trier",
                title: "Ce qui fonde une collaboration solide",
                consigne: "Selon les modules 4 et 5, rangez chaque pratique.",
                categories: [
                    { id: "solide", label: "Consolide la collaboration" },
                    { id: "fragile", label: "Fragilise la collaboration" }
                ],
                items: [
                    { text: "Définir clairement les rôles, responsabilités et contributions de chacun.", cat: "solide" },
                    { text: "Anticiper les modalités de décision et la gestion des désaccords.", cat: "solide" },
                    { text: "Formaliser les engagements dans un contrat adapté.", cat: "solide" },
                    { text: "Adapter son discours aux critères de décision de ses interlocuteurs.", cat: "solide" },
                    { text: "S’en remettre à la seule confiance pour un transfert.", cat: "fragile" },
                    { text: "Supposer que tous les partenaires partagent l’objectif sans l’expliciter.", cat: "fragile" }
                ],
                feedback: "Collaborer, ce n’est pas seulement réunir des expertises : c’est organiser leur complémentarité pour un objectif commun."
            },
            {
                id: "m6_phase_projet",
                type: "scale",
                label: "Me situer",
                title: "Où en est mon projet dans le cycle ?",
                question: "En pensant à une idée ou une hypothèse issue de vos travaux, dans quelle phase du cycle décrit par Monica se situe-t-elle ?",
                levels: [
                    { label: "Recherche et expérimentation", feedback: "Posez-vous dès maintenant la question de Monica : à quel besoin concret cette solution pourrait-elle répondre, et pour qui ? Échanger tôt avec de futurs utilisateurs évite d’investir dans une solution inadaptée." },
                    { label: "Propulsion des résultats", feedback: "C’est le moment de mobiliser les compétences complémentaires : service de valorisation, juristes PI, chargés de partenariat. Avant toute communication, sécurisez votre démarche." },
                    { label: "Mise au service du collectif", feedback: "Le transfert ne garantit pas l’adoption : tenez compte des usages, des contraintes et mobilisez les bons partenaires et financeurs." },
                    { label: "Je n’ai pas encore de projet", feedback: "Comme le disent les témoins, on n’a pas besoin d’une idée pour commencer, mais d’un problème de terrain. Se former et entrer dans l’écosystème est déjà un premier pas." }
                ]
            },
            {
                id: "m6_posture",
                type: "scale",
                label: "Me situer",
                title: "Ma relation à l’innovation",
                question: "Aujourd’hui, comment envisagez-vous l’innovation dans votre métier de chercheur ou de chercheuse ?",
                levels: [
                    { label: "Je veux porter un projet de création", feedback: "Allez discuter avec des entrepreneurs : les témoins n’ont essuyé aucun refus, et c’est ainsi qu’on mesure si l’innovation vaut une création d’entreprise." },
                    { label: "Je veux contribuer sans quitter la recherche", feedback: "C’est possible, par exemple en participant à un comité scientifique d’entreprise. L’enjeu n’est pas de choisir entre recherche et innovation, mais de les faire dialoguer." },
                    { label: "Je veux d’abord me former", feedback: "Les témoins le disent : ce que vous apprendrez sera utile dans toute votre carrière, même si vous n’entreprenez pas. Entreprendre s’apprend." },
                    { label: "J’hésite encore", feedback: "« Si vous attendez d’être sûr que ça va marcher, vous ne sauterez jamais. » Le doute n’empêche pas un petit pas : un échange, une formation, un rendez-vous avec votre service de valorisation." }
                ]
            },
            {
                id: "m6_prochaine_etape",
                type: "situation",
                label: "Mise en situation",
                title: "Votre prochaine action",
                question: "Vous avez un résultat qui pourrait intéresser un industriel rencontré en conférence. Quelle est votre prochaine action ?",
                options: [
                    { text: "Je lui présente tout de suite le résultat en détail, pour ne pas perdre le contact.", feedback: "Avant toute divulgation, faites le point sur la confidentialité : que pouvez-vous communiquer, à qui, dans quelles conditions ? Une communication prématurée peut fermer des possibilités de valorisation." },
                    { text: "Je contacte d’abord le service de valorisation de mon établissement.", feedback: "C’est le réflexe rappelé tout au long du parcours : ne restez pas seul, sollicitez un accompagnement le plus tôt possible pour sécuriser la démarche." },
                    { text: "J’attends d’être certain que le résultat a un marché.", feedback: "Le cycle n’est pas linéaire et le terrain fait partie de la démarche : attendre la certitude, c’est risquer de ne jamais se lancer. Un premier échange accompagné vous apprendra beaucoup." }
                ],
                closing: "La question finale du parcours : quelle sera votre prochaine action pour tester, développer et favoriser l’adoption de votre idée ?"
            }
        ]
    }
};
