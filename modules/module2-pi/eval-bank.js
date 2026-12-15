window.EVAL_BANK = (function () {
    function mr(file, title, why) {
        return {
            title: title,
            why: why,
            href: file
        };
    }

    return {
grain_t1_pourquoi_oser: {
            micro: [
                {
                    objectif: "Distinguer les origines d’innovation racontées par les témoins",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Parmi ces témoins, lequel affirme que son innovation n’est pas issue d’une recherche fondamentale, mais « tirée par le marché » ?",
                    options: [
                        { text: "Jean-Jacques, sollicité par une start-up qui cherchait à détecter des virus plus petits que ce qu’elle savait voir.", correct: true },
                        { text: "Loïc, après des années de recherche exploratoire sur la germination.", correct: false },
                        { text: "Yann, à partir de quinze ans de résultats du laboratoire et de sa thèse.", correct: false },
                        { text: "Sylvia, grâce au pas de côté sur un récepteur du système nerveux central.", correct: false }
                    ],
                    feedbackOk: "Jean-Jacques répond à une question posée par une start-up, avec trente ans de recherche derrière lui.",
                    feedbackKo: "Loïc, Yann et Sylvia partent de leurs travaux de laboratoire ; seul Jean-Jacques décrit une demande venue du marché."
                },
                {
                    objectif: "Identifier le « pas de côté » de Sylvia",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "En quoi consiste le « pas de côté » à l’origine de l’innovation de Sylvia ?",
                    options: [
                        { text: "Un récepteur connu dans le système nerveux central se révèle acteur de la communication entre cellules, y compris vasculaires.", correct: true },
                        { text: "Elle quitte la pneumologie pour rejoindre un laboratoire de neurosciences.", correct: false },
                        { text: "Elle reprend une molécule vasodilatatrice déjà commercialisée pour un autre usage.", correct: false }
                    ],
                    feedbackOk: "Le récepteur venait du système nerveux central ; il s’avère jouer un rôle dans la communication cellule à cellule au niveau vasculaire.",
                    feedbackKo: "Sylvia reste sur l’hypertension artérielle pulmonaire : le décalage porte sur le rôle inattendu d’un récepteur."
                },
                {
                    objectif: "Relier motivations et témoins",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Quelle motivation est explicitement liée, dans la chorale, au fait que la recherche est financée par de l’argent public ?",
                    options: [
                        { text: "Valoriser les résultats vers des filières économiques, puisque l’argent public doit aussi servir à cela.", correct: true },
                        { text: "Rembourser les financements obtenus grâce aux revenus de licence.", correct: false },
                        { text: "Obtenir plus facilement de nouveaux financements de recherche.", correct: false },
                        { text: "Échapper aux contraintes administratives de l’établissement.", correct: false }
                    ],
                    feedbackOk: "Un témoin évoque cette conviction personnelle : l’argent public doit aussi être valorisé vers des filières économiques.",
                    feedbackKo: "Il n’est question ni de remboursement ni de financement à décrocher : c’est une conviction sur l’usage de l’argent public."
                }
            ],
            quiz: [
                {
                    objectif: "Distinguer technologie et innovation",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Selon Bernard, à quel moment une technologie remarquable devient-elle une innovation ?",
                    options: [
                        { text: "Quand elle rencontre un besoin important auquel elle répond mieux que les solutions existantes.", correct: true },
                        { text: "Quand elle a été protégée par un brevet avant toute divulgation.", correct: false },
                        { text: "Quand son socle scientifique a été consolidé par des thèses et des publications.", correct: false },
                        { text: "Quand une start-up a été créée pour la porter.", correct: false }
                    ],
                    feedbackOk: "Brevets, thèses et publications font partie du socle, mais la technologie ne devient innovation qu’au contact d’un besoin.",
                    feedbackKo: "Le socle (thèses, publications, brevets) ne suffit pas, et créer une start-up n’est pas une condition."
                },
                {
                    objectif: "Classer un cas selon les deux situations décrites",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Bernard distingue deux situations. Dans laquelle range-t-il Muriel et son travail sur le microbiote des seniors ?",
                    options: [
                        { text: "Le domaine d’application est pressenti, mais le problème précis reste à approfondir.", correct: true },
                        { text: "Le marché n’est pas connu au départ et se révèle par une rencontre.", correct: false },
                        { text: "Le marché est révélé par une découverte apparemment fortuite.", correct: false }
                    ],
                    feedbackOk: "Comme Loïc et Yann, Muriel connaît déjà le domaine ; l’intuition doit encore être confrontée au terrain.",
                    feedbackKo: "La rencontre (Jean-Jacques) et la découverte fortuite (Sylvia) relèvent de la seconde situation."
                },
                {
                    objectif: "Identifier le troisième ingrédient",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Outre un potentiel scientifique singulier et un potentiel d’utilité, quel est le troisième ingrédient cité ?",
                    options: [
                        { text: "Une démarche organisée : explorer méthodiquement les applications puis avancer par étapes.", correct: true },
                        { text: "La rencontre avec la bonne personne au bon moment.", correct: false },
                        { text: "Un premier financement privé obtenu tôt.", correct: false },
                        { text: "Une équipe déjà constituée avec un profil commercial.", correct: false }
                    ],
                    feedbackOk: "L’innovation ne repose pas seulement sur la chance ou la rencontre : elle progresse par étapes pour réduire les incertitudes.",
                    feedbackKo: "Bernard précise justement que l’innovation ne repose pas seulement sur la chance ou sur une bonne rencontre."
                },
                {
                    objectif: "Situer innovation et identité de chercheur",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Quelle affirmation correspond à la conclusion de Bernard ?",
                    options: [
                        { text: "L’innovation peut apporter à la recherche de nouveaux partenaires, terrains et questions scientifiques.", correct: true },
                        { text: "Oser l’innovation suppose de créer rapidement une start-up.", correct: false },
                        { text: "Innover implique de mettre sa carrière de chercheur entre parenthèses.", correct: false }
                    ],
                    feedbackOk: "Il parle d’une boucle vertueuse recherche, innovation, impact ; oser ne signifie ni créer immédiatement une start-up ni abandonner son identité de chercheur.",
                    feedbackKo: "Bernard écarte explicitement ces deux idées : ni start-up immédiate, ni abandon de l’identité de chercheur."
                }
            ],
            memory: [
                { front: "Technologie = innovation ?", back: "Pas encore. Elle le devient en rencontrant un besoin important, mieux que les solutions existantes." },
                { front: "Deux situations de départ ?", back: "Domaine pressenti (Loïc, Muriel, Yann) ou marché révélé par une découverte ou une rencontre (Sylvia, Jean-Jacques)." },
                { front: "Les trois ingrédients ?", back: "Un potentiel scientifique singulier, un potentiel d’utilité, une démarche organisée." },
                { front: "Que faire d’une intuition de domaine ?", back: "La confronter au terrain : qui est concerné, quelles difficultés, dans quelles situations, pourquoi l’existant ne suffit pas." },
                { front: "L’innovation selon la conclusion ?", back: "Elle comprend nécessairement la diffusion et l’adoption." }
            ]
        },

grain_t2_recherche_innovation: {
            micro: [
                {
                    objectif: "Repérer comment un besoin peut émerger de l’écriture scientifique",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Comment Muriel a-t-elle pris conscience de l’application possible de son innovation ?",
                    options: [
                        { text: "En rédigeant à de nombreuses reprises le contexte de ses demandes de financement.", correct: true },
                        { text: "Lors d’une conférence où un industriel lui a exposé son problème.", correct: false },
                        { text: "Pendant sa troisième année de thèse, en creusant le côté pratique.", correct: false },
                        { text: "En analysant les rapports de cabinets de conseil sur son marché.", correct: false }
                    ],
                    feedbackOk: "À force d’écrire ces paragraphes de contexte, l’application lui est apparue.",
                    feedbackKo: "La troisième année de thèse, c’est Yann ; Muriel cite l’écriture répétée des contextes de demandes de financement."
                },
                {
                    objectif: "Identifier les défis d’une innovation à l’interface alimentation-santé",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Muriel décrit trois défis. Lequel qualifie-t-elle de « corporatiste » ?",
                    options: [
                        { text: "Convaincre médecins, diététiciens, cuisiniers : toute la chaîne impliquée dans le soin.", correct: true },
                        { text: "Répondre aux recommandations de la Haute Autorité de santé.", correct: false },
                        { text: "Garder le probiotique stable dans la matrice alimentaire.", correct: false },
                        { text: "Travailler le goût, la couleur et les odeurs des aliments.", correct: false }
                    ],
                    feedbackOk: "Technologique, réglementaire, puis corporatiste : convaincre toutes les personnes impliquées dans le soin.",
                    feedbackKo: "HAS = défi réglementaire ; goût et stabilité du probiotique = défi technologique."
                },
                {
                    objectif: "Analyser un besoin médical non couvert",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pourquoi la cible identifiée par Sylvia répond-elle à un besoin réel dans l’hypertension artérielle pulmonaire ?",
                    options: [
                        { text: "Les traitements existants, des vasodilatateurs, améliorent la survie sans traiter la cause : le remodelage vasculaire.", correct: true },
                        { text: "Il n’existe encore aucun traitement, même symptomatique, pour cette maladie.", correct: false },
                        { text: "Les vasodilatateurs actuels sont trop coûteux pour les systèmes de santé.", correct: false }
                    ],
                    feedbackOk: "Une quinzaine de vasodilatateurs existent, mais aucun ne s’attaque au remodelage vasculaire pulmonaire.",
                    feedbackKo: "Des traitements existent ; leur limite est de ne pas agir sur la cause de la maladie."
                }
            ],
            media: {
                when: "after-t",
                type: "steps",
                title: "De la techno au problème",
                lead: "Joël décrit la démarche technopush : partir de ce que la technologie rend possible pour trouver un problème qui mérite d’être résolu. E3 enchaîne : le bon problème avant la bonne solution.",
                steps: [
                    { title: "1. Comprendre la techno", text: "Forces, limites, ce qui la distingue de l’existant." },
                    { title: "2. Traduire en bénéfices", text: "Penser bénéfice terrain pour l’utilisateur." },
                    { title: "3. Explorer le problème", text: "Qui le vit, à quelle fréquence, à quel coût, qui paierait." },
                    { title: "4. Choisir une piste", text: "Comparer, prioriser, viser un premier marché." }
                ]
            },
            mr: [mr("mr-grain10.html", "2.4 — Cadrage du problème", "Capsule du Module Ressources, incluse ici en consultation (sans quiz). Pour passer d’une techno à un problème, on cadre d’abord (Double diamant).")],
            quiz: [
                {
                    objectif: "Traduire une caractéristique en bénéfice",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pour Joël, « penser bénéfice terrain » signifie, par exemple, présenter une analyse plus rapide comme…",
                    options: [
                        { text: "La possibilité de contrôler chaque produit au lieu de quelques échantillons.", correct: true },
                        { text: "Une performance supérieure de l’état de l’art, chiffrée dans une publication.", correct: false },
                        { text: "Un argument pour déposer un brevet plus large.", correct: false },
                        { text: "Un gain de temps pour l’équipe de recherche.", correct: false }
                    ],
                    feedbackOk: "La deuxième étape traduit les caractéristiques de la technologie en bénéfices attendus par les utilisateurs.",
                    feedbackKo: "Un bénéfice se formule du point de vue de l’utilisateur, pas du laboratoire ni de la propriété intellectuelle."
                },
                {
                    objectif: "Choisir un premier marché",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Une même technologie peut résoudre plusieurs problèmes. Quel critère Joël met-il en avant pour retenir la première voie d’accès au marché ?",
                    options: [
                        { text: "Celle qui permettra de signer les premiers contrats et de démontrer la viabilité du projet.", correct: true },
                        { text: "Celle qui correspond au plus grand marché mondial.", correct: false },
                        { text: "Celle qui exige le moins de développements techniques.", correct: false },
                        { text: "Celle sur laquelle le laboratoire a le plus publié.", correct: false }
                    ],
                    feedbackOk: "On explore, compare, priorise, puis on retient stratégiquement une première voie qui démontre la viabilité.",
                    feedbackKo: "Le choix est stratégique : premiers contrats et démonstration de viabilité, pas taille du marché ou confort technique."
                },
                {
                    objectif: "Reconnaître le risque du technopush",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Quel risque bien connu du technopush Joël et Grégoire soulignent-ils ?",
                    options: [
                        { text: "Une technologie remarquable qui peine à trouver son marché.", correct: true },
                        { text: "Une technologie copiée faute de brevet.", correct: false },
                        { text: "Un marché qui évolue plus vite que la recherche.", correct: false }
                    ],
                    feedbackOk: "Développer un produit qui ne répond à aucun besoin est l’une des principales causes d’échec des start-up.",
                    feedbackKo: "Le risque pointé est l’absence de marché pour une technologie pourtant excellente."
                },
                {
                    objectif: "Hiérarchiser les deux « fits »",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Selon Grégoire, que faut-il obtenir avant le Product Market Fit ?",
                    options: [
                        { text: "Le Problem Solution Fit : faire coller la solution au problème.", correct: true },
                        { text: "Le Product Price Fit : fixer le bon prix.", correct: false },
                        { text: "Un brevet couvrant toutes les applications.", correct: false },
                        { text: "Un prototype industriel.", correct: false }
                    ],
                    feedbackOk: "Moins connu mais encore plus important : la solution doit d’abord coller au problème.",
                    feedbackKo: "Grégoire parle du Problem Solution Fit, préalable au Product Market Fit."
                },
                {
                    objectif: "Comprendre la posture face à la réalité",
                    bloom: "Comprendre",
                    mecanisme: "Élaboration + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pour Grégoire, qu’est-ce qui est « absolument fondamental » dans la posture d’un innovateur ?",
                    options: [
                        { text: "Se confronter au principe de réalité et savoir pivoter le cas échéant.", correct: true },
                        { text: "Garder le cap initial malgré les objections des acteurs.", correct: false },
                        { text: "Devenir soi-même entrepreneur.", correct: false }
                    ],
                    feedbackOk: "Les échanges peuvent montrer une première vision trop étroite ou mal formulée. Et il rappelle : soyez des valorisateurs, pas forcément des entrepreneurs.",
                    feedbackKo: "Il dit précisément que les chercheurs ne sont pas obligés de devenir entrepreneurs ; l’essentiel est la confrontation à la réalité."
                }
            ],
            memory: [
                { front: "Idée intéressante = besoin réel ?", back: "Non. Il peut exister un écart entre un résultat scientifique et une innovation." },
                { front: "Les 4 étapes de Joël (technopush) ?", back: "Comprendre la techno → traduire en bénéfices → explorer qui vit le problème → choisir une première piste." },
                { front: "Le problème, selon Grégoire ?", back: "Le trouver, bien le formuler, le valider, quitte à le faire évoluer." },
                { front: "Quel fit avant le Product Market Fit ?", back: "Le Problem Solution Fit." },
                { front: "Identifier = valider ?", back: "Non. Le potentiel se confirme au contact des personnes concernées, tôt." }
            ]
        },

grain_t3_besoin_poc: {
            micro: [
                {
                    objectif: "Comprendre le pivot de Jean-Jacques",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Le besoin était connu des cofondateurs. Pourquoi l’équipe de Jean-Jacques a-t-elle tout de même fait réaliser une étude de marché ?",
                    options: [
                        { text: "Pour passer d’une vision qualitative à une approche plus quantitative du marché.", correct: true },
                        { text: "Parce qu’un financeur l’exigeait avant tout versement.", correct: false },
                        { text: "Pour obtenir la preuve de concept technique.", correct: false }
                    ],
                    feedbackOk: "Étude quantitative avec la SATT, conférences chez les utilisateurs : la cible a changé, c’est le pivot.",
                    feedbackKo: "Il cherchait une vision plus quantitative du marché, pas une preuve technique ni une exigence de financeur."
                },
                {
                    objectif: "Évaluer les limites d’une recherche documentaire",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Yann a trouvé, via Internet et des outils d’IA, des rapports montrant un véritable intérêt économique. Pourquoi juge-t-il cela insuffisant ?",
                    options: [
                        { text: "Il faut aller interroger un par un les industriels, futurs clients, sur leurs problèmes quotidiens.", correct: true },
                        { text: "Ces rapports de cabinets de conseil sont souvent biaisés.", correct: false },
                        { text: "Seule la bibliographie scientifique fait foi pour un sujet de thèse.", correct: false },
                        { text: "Les outils d’IA ne sont pas acceptés comme source.", correct: false }
                    ],
                    feedbackOk: "La vision globale aide, mais il faut aller sur le terrain pour adapter la solution aux problèmes réels.",
                    feedbackKo: "Yann ne disqualifie pas ces sources : il dit qu’elles ne suffisent pas sans les clients eux-mêmes."
                },
                {
                    objectif: "Repérer une découverte inattendue de terrain",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Qu’a révélé l’étude de marché réalisée dans le cadre du projet de Muriel ?",
                    options: [
                        { text: "Plus de la moitié des compléments nutritionnels oraux prescrits ne sont pas consommés.", correct: true },
                        { text: "Les patients âgés refusent tout produit contenant des probiotiques.", correct: false },
                        { text: "Les établissements de soin n’ont pas de budget pour de nouveaux produits.", correct: false }
                    ],
                    feedbackOk: "D’où une place pour des produits plus diversifiés, pour des patients fatigués, fragiles, sans appétit.",
                    feedbackKo: "Le constat porte sur la non-consommation des compléments déjà prescrits."
                },
                {
                    objectif: "Identifier le conseil de Loïc",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Quel conseil Loïc donne-t-il au chercheur qui veut aller vers l’innovation ?",
                    options: [
                        { text: "Anticiper le passage à l’échelle et connaître le fonctionnement réel des acteurs industriels.", correct: true },
                        { text: "Protéger ses résultats avant toute discussion avec un industriel.", correct: false },
                        { text: "Attendre que la technologie soit parfaitement maîtrisée avant de sortir du labo.", correct: false }
                    ],
                    feedbackOk: "Un procédé trop éloigné du quotidien industriel crée une rupture trop forte.",
                    feedbackKo: "Loïc insiste sur le scale-up et la connaissance de l’industrialisation."
                }
            ],
            media: {
                when: "after-t",
                type: "steps",
                title: "Niveaux de preuve",
                lead: "Fatoumata ordonne les niveaux de preuve : POC, prototype, MVP, TRL. E5 enchaîne : dérisquer par étapes. Le détail TRL est aussi dans le module Ressources.",
                steps: [
                    { title: "Idée (TRL 1-2)", text: "Phénomène observé, hypothèses, premiers tests au labo." },
                    { title: "POC (TRL 3)", text: "Validation technique en conditions contrôlées." },
                    { title: "Prototype (TRL 4-6)", text: "Version opérationnelle, utilité montrée en environnement réel, même limité." },
                    { title: "MVP (TRL 7-9)", text: "Version minimale commercialisable." }
                ]
            },
            mr: [mr("mr-grain19.html", "2.9 — Les échelles de maturité", "Capsule du Module Ressources, incluse ici en consultation (sans quiz). Situez votre niveau de preuve (TRL), puis revenez au grain.")],
            quiz: [
                {
                    objectif: "Situer un projet sur l’échelle TRL",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Une équipe démontre en conditions contrôlées au laboratoire qu’une nouvelle molécule présente des propriétés uniques in vitro. Selon Fatoumata, où en est-elle ?",
                    options: [
                        { text: "TRL 3 : preuve de concept.", correct: true },
                        { text: "TRL 2 : premiers tests de ce qui peut fonctionner.", correct: false },
                        { text: "TRL 4 à 6 : prototype.", correct: false },
                        { text: "TRL 7 à 9 : MVP.", correct: false }
                    ],
                    feedbackOk: "C’est l’exemple même qu’elle donne de la POC : validation technique en conditions contrôlées.",
                    feedbackKo: "Le prototype doit démontrer son utilité dans un environnement réel ; ici on reste en conditions contrôlées."
                },
                {
                    objectif: "Repérer le critère clé de la POC",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Outre le résultat technique, quel critère clé Fatoumata associe-t-elle à la validation de la POC ?",
                    options: [
                        { text: "Savoir mettre en avant l’impact socio-économique : applications prioritaires, besoin, concurrence, risques.", correct: true },
                        { text: "Avoir déjà signé une marque d’intérêt avec un industriel.", correct: false },
                        { text: "Avoir testé l’adoption par les utilisateurs finaux.", correct: false }
                    ],
                    feedbackOk: "Une étude de marché préalable peut d’ailleurs aider à orienter les développements.",
                    feedbackKo: "La marque d’intérêt relève du prototype, l’adoption par les utilisateurs du MVP."
                },
                {
                    objectif: "Articuler jalon technique et jalon commercial",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Que montre, selon Virginia, l’exemple de Sylvia allant voir des cliniciens très tôt ?",
                    options: [
                        { text: "Jalon technique et jalon commercial s’alimentent en permanence ; ils ne se suivent pas.", correct: true },
                        { text: "Le jalon commercial vient après la fin de la prématuration.", correct: false },
                        { text: "Dans le médical, l’avis des cliniciens ne compte qu’en phase clinique.", correct: false }
                    ],
                    feedbackOk: "Leurs remarques ont directement reconfiguré sa recherche technique.",
                    feedbackKo: "Virginia insiste : ces jalons ne doivent pas attendre la fin de la prématuration."
                },
                {
                    objectif: "Utiliser la question de priorisation des risques",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pour savoir quel jalon viser en premier, quelle question Virginia recommande-t-elle ?",
                    options: [
                        { text: "Quel risque me coûterait le plus cher si je le découvrais dans six mois plutôt que maintenant ?", correct: true },
                        { text: "Quel jalon est le plus rapide à atteindre ?", correct: false },
                        { text: "Quel jalon intéressera le plus un financeur ?", correct: false }
                    ],
                    feedbackOk: "Et avant tout engagement : quelle est ma prochaine étape décisive, et quel signal me ferait en changer ?",
                    feedbackKo: "Le critère est le coût d’une découverte tardive, pas la facilité ni l’attrait pour un financeur."
                }
            ],
            memory: [
                { front: "POC, prototype, MVP : à quoi servent-ils ?", back: "La POC teste une hypothèse, le prototype éprouve une solution, le MVP confronte une première version aux utilisateurs." },
                { front: "Prématuration / maturation ?", back: "Prématuration : explorer le potentiel, tester les hypothèses. Maturation : consolider en vue d’un éventuel transfert." },
                { front: "Un pivot, c’est un échec ?", back: "Non : « un pivot, pas un échec, une décision » (Virginia, à propos de Jean-Jacques)." },
                { front: "Les trois questions avant de s’engager ?", back: "Où en est mon projet ? Quels risques dois-je encore lever ? De quelles preuves ai-je besoin ?" }
            ]
        },

grain_t4_idee_freins_leviers: {
            micro: [
                {
                    objectif: "Protéger sans mettre la recherche en pause",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Dans la chorale, Jean-Jacques décrit comment brevet et expériences se sont articulés. Qu’en retenir ?",
                    options: [
                        { text: "Ils ont été menés en parallèle : environ six mois pour déposer le brevet, délivré au bout de deux ans, et dix-huit mois d’expériences.", correct: true },
                        { text: "Le brevet a été déposé seulement une fois les dix-huit mois d’expériences terminés, pour être sûr que tout fonctionnait.", correct: false },
                        { text: "Les expériences ont été suspendues pendant les deux ans de délivrance du brevet, pour ne rien divulguer.", correct: false },
                        { text: "Le brevet a été financé par la start-up, créée avant toute expérience.", correct: false }
                    ],
                    feedbackOk: "Idée, brevet pour protéger, expérience pour vérifier : « ces choses, on les a faites en parallèle », avec le soutien de l’université et du CNRS.",
                    feedbackKo: "Jean-Jacques insiste sur le parallélisme : la protection n’a pas gelé les expériences, et les deux ont été soutenues par les établissements."
                },
                {
                    objectif: "Passer du labo au terrain",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Loïc explique ce qui a changé quand il a fallu convaincre des utilisateurs agricoles. Quelle difficulté décrit-il ?",
                    options: [
                        { text: "Convaincre scientifiquement, ils savaient faire ; convaincre les agriculteurs, non : il a fallu redimensionner essais, traitements et volumes, et tenir compte de la saisonnalité.", correct: true },
                        { text: "Les agriculteurs exigeaient d’abord une publication scientifique validée par les pairs.", correct: false },
                        { text: "La technologie ne fonctionnait pas à petite échelle, seulement en plein champ.", correct: false },
                        { text: "Le brevet interdisait tout essai chez des utilisateurs extérieurs.", correct: false }
                    ],
                    feedbackOk: "La démonstration au terrain a été un point « hyper important » : c’est en voyant la techno répondre à ces échelles qu’ils ont su pouvoir maîtriser le process et le transférer.",
                    feedbackKo: "Le problème n’était ni la publication ni le brevet : c’était de passer d’une preuve scientifique à une preuve convaincante pour des utilisateurs, à la bonne échelle."
                },
                {
                    objectif: "Nommer les freins",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Muriel cite trois freins qui apparaissent quand un académique se projette dans un nouveau projet. Lesquels ?",
                    options: [
                        { text: "La peur du manque de temps, la peur de perdre sa légitimité académique, la peur de l’échec.", correct: true },
                        { text: "Le manque d’argent, le manque de brevet, le manque d’associés.", correct: false },
                        { text: "La peur de l’échec, la peur des investisseurs, la peur de la concurrence.", correct: false },
                        { text: "Le manque de temps, l’absence d’idée révolutionnaire, le refus de sa tutelle.", correct: false }
                    ],
                    feedbackOk: "Temps, légitimité (on va vers un nouveau métier), échec (et si ce n’est pas viable économiquement ?) : des freins que beaucoup partagent.",
                    feedbackKo: "Les freins évoqués sont personnels : temps, légitimité académique, peur que le projet ne soit pas viable."
                },
                {
                    objectif: "Repérer le pivot",
                    bloom: "Analyser",
                    mecanisme: "Élaboration",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pourquoi l’équipe de Muriel est-elle passée d’une formulation « prête à consommer » à une formulation « prête à préparer » ?",
                    options: [
                        { text: "Parce que la chaîne du froid était trop chère.", correct: true },
                        { text: "Parce que le brevet ne couvrait pas les produits prêts à consommer.", correct: false },
                        { text: "Parce que les patients refusaient les aliments réfrigérés.", correct: false }
                    ],
                    feedbackOk: "Un pivot technologique dicté par un coût : il a ensuite fallu 4 à 5 ans de développement de la formulation, puis au moins un an pour trouver un industriel.",
                    feedbackKo: "La raison donnée est économique : le froid coûtait trop cher."
                }
            ],
            quiz: [
                {
                    objectif: "Comprendre le rôle de la déclaration d’invention",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Selon Stéphanie, que permet d’abord la déclaration d’invention ?",
                    options: [
                        { text: "De « lever la main » : présenter le résultat pour que l’équipe de valorisation en évalue le potentiel avant toute communication publique.", correct: true },
                        { text: "De déposer un brevet du jour au lendemain, avant la publication.", correct: false },
                        { text: "De protéger juridiquement l’invention dès son envoi, comme un dépôt.", correct: false },
                        { text: "De retarder la publication jusqu’à la délivrance du brevet.", correct: false }
                    ],
                    feedbackOk: "C’est le point de départ d’un échange, sans vocation à ralentir la publication. La conclusion le précise : elle ne constitue pas à elle seule une protection juridique.",
                    feedbackKo: "Ce n’est ni un brevet ni une protection en soi, et elle n’a pas vocation à freiner la publication : elle ouvre l’évaluation."
                },
                {
                    objectif: "Savoir ce que contient une déclaration d’invention",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Vous remplissez une déclaration d’invention. Quelle liste correspond à ce que Stéphanie y décrit ?",
                    options: [
                        { text: "L’innovation, son origine, les contributeurs, l’état d’avancement, les communications déjà faites ou prévues.", correct: true },
                        { text: "Le business plan, la taille du marché, la valorisation financière attendue.", correct: false },
                        { text: "Les revendications rédigées du futur brevet et la liste des pays visés.", correct: false },
                        { text: "Uniquement l’article en préparation, à joindre tel quel.", correct: false }
                    ],
                    feedbackOk: "Mentionner les communications passées et prévues est essentiel : c’est ce qui permet d’évaluer ce qui reste protégeable.",
                    feedbackKo: "On n’attend pas de vous un dossier de juriste ni un business plan : vous décrivez le résultat, qui y a contribué, où il en est et ce qui a été ou sera communiqué."
                },
                {
                    objectif: "Préparer le premier rendez-vous en valorisation",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Une doctorante hésite à voir son chargé de valorisation : « Je n’ai pas encore de partenaire ni de réponse aux questions juridiques. » Que lui répondre, d’après Stéphanie ?",
                    options: [
                        { text: "Ce n’est pas nécessaire : il suffit de pouvoir expliquer le résultat, ce qu’il apporte de nouveau, le problème visé et l’avancement des expériences.", correct: true },
                        { text: "Elle a raison d’attendre : sans partenaire identifié, le service ne peut pas évaluer le potentiel.", correct: false },
                        { text: "Elle doit d’abord consulter un conseil en propriété industrielle à ses frais.", correct: false },
                        { text: "Elle doit d’abord publier pour dater son résultat.", correct: false }
                    ],
                    feedbackOk: "Partenaires intéressés et publications en préparation sont utiles à signaler s’ils existent, mais il n’est pas nécessaire d’avoir « tout construit ».",
                    feedbackKo: "Attendre ou publier d’abord ferme des portes. Les échanges sont confidentiels : on peut en parler tôt."
                },
                {
                    objectif: "Situer le rôle du chargé de valorisation",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Parmi ces missions, laquelle Stéphanie N’attribue-t-elle PAS au chargé de valorisation ?",
                    options: [
                        { text: "Décider seul, à la place du chercheur, de créer une start-up.", correct: true },
                        { text: "Repérer les appels à projets et aider à construire le dossier de financement.", correct: false },
                        { text: "Aider à déterminer si une invention mérite d’être protégée, et à quel moment.", correct: false },
                        { text: "Mettre en place les accords qui sécurisent une collaboration avec un industriel.", correct: false }
                    ],
                    feedbackOk: "Il accompagne, finance, protège, formalise les partenariats : il aide à transformer une intuition en projet, il ne décide pas de la voie à la place du chercheur.",
                    feedbackKo: "Financements, stratégie de protection et accords de collaboration font bien partie de son rôle selon Stéphanie."
                }
            ],
            memory: [
                { front: "Déclaration d’invention : une protection ?", back: "Non. Elle signale l’invention et engage son évaluation, en toute confidentialité." },
                { front: "Brevet et expériences : l’un après l’autre ?", back: "En parallèle (Jean-Jacques) : la protection ne met pas la recherche en pause." },
                { front: "Qu’est-ce qui peut compromettre un brevet ?", back: "Publication, colloque, soutenance de thèse, mise en ligne avant protection." },
                { front: "Faut-il une idée révolutionnaire ?", back: "Non. Un besoin ou un problème à résoudre suffit pour en parler." },
                { front: "Trois points avant toute divulgation ?", back: "Confidentialité, stratégie de PI, prochaines étapes (accompagnements, accords)." }
            ]
        },

grain_t5_protection_valorisation: {
            micro: [
                {
                    objectif: "Relier PI et valeur",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pour Yann, protéger la propriété intellectuelle est décisif parce que…",
                    options: [
                        { text: "C’est sur elle que repose la valeur de la recherche, et même de la future start-up à ses débuts.", correct: true },
                        { text: "Sans brevet, il est interdit de publier.", correct: false },
                        { text: "Un brevet garantit l’obtention d’un financement de maturation.", correct: false }
                    ],
                    feedbackOk: "Yann : la PI fonde la valeur au début de la boîte, et protège face à des industriels ou à qui voudrait « voler l’idée ».",
                    feedbackKo: "La chorale parle de valeur et de protection, pas d’une interdiction de publier ni d’un financement automatique."
                },
                {
                    objectif: "Distinguer brevetable et divulgable",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Loïc distingue « brevetable » et « divulgable ». Pourquoi une partie de sa techno est-elle restée secrète ?",
                    options: [
                        { text: "Si un acteur faisait la même chose sans le dire, ils auraient été incapables de le démontrer.", correct: true },
                        { text: "Cette partie n’était pas brevetable au sens du code de la propriété intellectuelle.", correct: false },
                        { text: "La SATT refusait de financer un brevet supplémentaire.", correct: false },
                        { text: "Elle avait déjà été publiée et n’était donc plus nouvelle.", correct: false }
                    ],
                    feedbackOk: "« Potentiellement tout est brevetable » : le critère a été la capacité à prouver une copie. D’où une stratégie de secret industriel pour cette partie.",
                    feedbackKo: "Loïc dit au contraire que tout était potentiellement brevetable : c’est l’impossibilité de détecter une copie qui a guidé le choix."
                },
                {
                    objectif: "Breveter une application du vivant",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Muriel a caractérisé un probiotique. Que dit-elle de sa brevetabilité ?",
                    options: [
                        { text: "On ne peut pas breveter une bactérie, mais on peut breveter son application.", correct: true },
                        { text: "La souche a été brevetée telle quelle, dès sa caractérisation.", correct: false },
                        { text: "Rien n’était brevetable : tout a été gardé en secret.", correct: false },
                        { text: "Le brevet a été déposé après la publication, qui servait de preuve d’antériorité.", correct: false }
                    ],
                    feedbackOk: "Les ingénieurs d’INRAE Transfert vérifient ensuite si cette application a sa place parmi les brevets existants. Et la PI se travaille avant de publier : c’est séquentiel.",
                    feedbackKo: "Le vivant en lui-même n’est pas brevetable ; l’application l’est. Et, chez Muriel, la PI est travaillée avant la publication."
                },
                {
                    objectif: "Protéger avant de parler",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Qu’a fait Sylvia, convaincue que « sans protection, personne ne s’intéresse à notre innovation » ?",
                    options: [
                        { text: "Breveter dès le départ, y compris le mécanisme d’action, avant même de développer les molécules.", correct: true },
                        { text: "Attendre d’avoir les molécules finales pour déposer un brevet unique.", correct: false },
                        { text: "Garder tout en secret pour ne rien révéler aux investisseurs.", correct: false }
                    ],
                    feedbackOk: "Puis deux séries chimiques : trois brevets aujourd’hui délivrés mondialement, sans conflit avec la publication grâce à Inserm Transfert.",
                    feedbackKo: "Sylvia a protégé très tôt, pendant que la recherche était encore au laboratoire."
                }
            ],
            quiz: [
                {
                    objectif: "Choisir entre brevet et secret",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Votre savoir-faire pourra être retrouvé par rétro-ingénierie à partir du produit commercialisé. Selon Stanislas…",
                    options: [
                        { text: "Le brevet s’impose comme le meilleur mode de protection.", correct: true },
                        { text: "Le secret est préférable, car sa protection n’est pas limitée dans le temps.", correct: false },
                        { text: "La question n’est pas tranchée : seules des considérations stratégiques comptent.", correct: false },
                        { text: "Il faut combiner brevet et secret sur ce même savoir-faire.", correct: false }
                    ],
                    feedbackOk: "Si c’est retrouvable par rétro-ingénierie, le secret ne tiendra pas : brevet. Sinon, la question reste ouverte (durée, vulnérabilité, coût, investisseurs).",
                    feedbackKo: "Secret et brevet sont incompatibles sur un même objet (le brevet est publié). Et un secret retrouvable par rétro-ingénierie ne protège pas."
                },
                {
                    objectif: "Peser secret et brevet",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Quelle affirmation sur le secret est conforme à ce que dit Stanislas ?",
                    options: [
                        { text: "Sa protection n’est pas limitée dans le temps, mais il est plus vulnérable que le brevet et rassure moins les investisseurs.", correct: true },
                        { text: "Il est gratuit, contrairement au brevet.", correct: false },
                        { text: "Il protège automatiquement, sans mesure particulière, dans le cadre du secret des affaires.", correct: false },
                        { text: "Il peut être conservé même après le dépôt d’un brevet sur la même invention.", correct: false }
                    ],
                    feedbackOk: "Les deux ont un coût. Et pour agir au titre du secret des affaires, il faut avoir pris des mesures raisonnables : NDA, sécurité des systèmes et des locaux.",
                    feedbackKo: "Le secret a un coût (mesures de protection), n’est opposable que si ces mesures existent, et devient caduc si l’invention est brevetée, donc publiée."
                },
                {
                    objectif: "Ordonner la démarche PI",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pour un chercheur salarié, quel enchaînement correspond au processus résumé par Stanislas ?",
                    options: [
                        { text: "Créer, documenter et dater en gardant secret ; déclarer à l’employeur ; déterminer avec la valorisation ce qui est brevetable ; décider.", correct: true },
                        { text: "Publier pour dater ; déclarer à l’employeur ; déposer un brevet.", correct: false },
                        { text: "Déposer un brevet ; documenter ensuite le savoir-faire ; déclarer à l’employeur si le brevet est accordé.", correct: false },
                        { text: "Déclarer à l’employeur seulement si l’on souhaite créer une start-up.", correct: false }
                    ],
                    feedbackOk: "Cahiers de laboratoire, e-Soleau, dépôts APP pour les logiciels : formaliser l’existence du savoir-faire. La déclaration à l’employeur est obligatoire.",
                    feedbackKo: "La publication détruit la nouveauté, et la déclaration à l’employeur est obligatoire pour un salarié, quelle que soit la suite."
                },
                {
                    objectif: "Comprendre la liberté d’exploitation",
                    bloom: "Analyser",
                    mecanisme: "Élaboration",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Une étude de liberté d’exploitation (FTO) révèle que votre technologie repose sur un brevet tiers. Conséquence évoquée par Stanislas ?",
                    options: [
                        { text: "Il faudra peut-être négocier une licence ou revoir votre business model.", correct: true },
                        { text: "Votre invention n’est plus brevetable : la FTO l’a rendue publique.", correct: false },
                        { text: "Aucune : la FTO ne sert qu’à mesurer la taille du marché.", correct: false },
                        { text: "Le brevet tiers tombe automatiquement si vous publiez avant lui.", correct: false }
                    ],
                    feedbackOk: "La FTO (avec un conseil en PI) vérifie la dépendance à un brevet existant ; la recherche d’antériorité, elle, vérifie la brevetabilité.",
                    feedbackKo: "Ne confondez pas FTO (puis-je exploiter ?), recherche d’antériorité (est-ce brevetable ?) et étude de marché."
                },
                {
                    objectif: "Relier PI et levée de fonds",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Selon l’étude OEB-EUIPO citée par Stanislas, les start-up qui déposent brevets ou marques en phase d’amorçage…",
                    options: [
                        { text: "Ont jusqu’à 10 fois plus de chances d’obtenir un financement.", correct: true },
                        { text: "Représentent 92 % de la valeur du S&P 500.", correct: false },
                        { text: "Sont dispensées d’audit de propriété intellectuelle lors des levées.", correct: false }
                    ],
                    feedbackOk: "Le brevet est un titre validé, une barrière à l’entrée et un levier de négociation. Mais les investisseurs auditeront votre PI : soyez prêt à justifier chaque choix.",
                    feedbackKo: "Les 92 % concernent la part d’actifs intangibles dans la valeur du S&P 500 (étude Ocean Tomo). Et l’audit PI reste systématique."
                }
            ],
            memory: [
                { front: "Brevet ou secret ?", back: "Retrouvable par rétro-ingénierie : brevet. Copie indétectable : le secret prend tout son sens." },
                { front: "Secret et brevet sur le même objet ?", back: "Incompatibles : le brevet est publié en contrepartie de l’exclusivité." },
                { front: "Publier avant de déposer ?", back: "La publication détruit la nouveauté : plus de brevet possible." },
                { front: "À quoi sert la FTO ?", back: "Vérifier que l’invention ne dépend pas d’un brevet tiers." },
                { front: "Chercheur public : à qui appartient l’invention ?", back: "À l’employeur, qui décide du dépôt. D’où la déclaration d’invention." }
            ]
        },

grain_t6_transfert_licensing: {
            micro: [
                {
                    objectif: "Se poser tôt la voie de transfert",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Sylvia insiste pour se demander dès le début : licensing ou création d’entreprise ? Pourquoi ?",
                    options: [
                        { text: "Ce choix conditionne grandement les étapes de recherche et de maturation.", correct: true },
                        { text: "La loi impose de créer une entreprise avant toute licence.", correct: false },
                        { text: "Les programmes d’incubation exigent ce choix pour admettre un projet.", correct: false }
                    ],
                    feedbackOk: "Virginia le reprend : ce n’est pas une question qu’on se pose à la fin, au moment de choisir un statut juridique.",
                    feedbackKo: "Le témoignage parle de l’impact sur le travail de recherche et de maturation, pas d’une obligation légale ou administrative."
                },
                {
                    objectif: "Distinguer transférer et entreprendre",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Virginia relève ce que Sylvia et Loïc disent de leurs hésitations. Qu’en retenir ?",
                    options: [
                        { text: "Ils n’ont pas hésité à transférer et partager les connaissances ; entreprendre a demandé une réflexion plus longue.", correct: true },
                        { text: "Ils n’ont pas hésité à entreprendre ; c’est le partage des connaissances qui les a fait douter.", correct: false },
                        { text: "Ils ont hésité sur les deux de la même manière.", correct: false }
                    ],
                    feedbackOk: "Partager fait partie de la mission académique. Virginia : le choix de la voie est avant tout une question de posture, et il est normal de prendre le temps de la clarifier.",
                    feedbackKo: "Le transfert de connaissances allait de soi ; c’est l’engagement entrepreneurial qui a demandé du temps."
                },
                {
                    objectif: "Reconnaître deux montages",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Comment les start-up de Jean-Jacques et de Muriel exploitent-elles leur brevet ?",
                    options: [
                        { text: "Jean-Jacques : transfert de propriété en échange d’une participation dans la société ; Muriel : licence exclusive, la souche restant à l’INRAE.", correct: true },
                        { text: "Jean-Jacques : licence non exclusive ; Muriel : cession de la souche à la start-up.", correct: false },
                        { text: "Les deux ont obtenu une licence exclusive, les établissements restant propriétaires.", correct: false },
                        { text: "Les deux ont racheté le brevet comptant à leurs établissements.", correct: false }
                    ],
                    feedbackOk: "Pour Jean-Jacques, détenir la pleine propriété du brevet est « tout à fait favorable » face aux investisseurs, même si la licence exclusive était jusqu’ici le schéma le plus courant.",
                    feedbackKo: "Deux montages différents : propriété transférée contre participation chez Jean-Jacques, licence exclusive chez Muriel."
                }
            ],
            mediaExtra: {
                type: "list",
                title: "Ne pas confondre : PACTE / concours de l’agent",
                lead: "Si vous êtes agent public, le cadre n’est pas celui d’i-Lab.",
                items: [
                    "Le concours scientifique de l’agent et la loi PACTE concernent le cumul / l’essaimage des personnels.",
                    "Ce n’est pas le concours i-Lab, ni le « pacte d’associés » entre fondateurs (autre grain).",
                    "Pour le détail, parlez-en à votre service de valorisation."
                ]
            },
            quiz: [
                {
                    objectif: "Choisir une voie selon le projet",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Votre innovation améliore un procédé industriel existant, et plusieurs industriels du secteur pourraient l’exploiter telle quelle. Quelle piste Virginia invite-t-elle à explorer sérieusement ?",
                    options: [
                        { text: "La licence, souvent plus rapide et moins risquée pour vous.", correct: true },
                        { text: "La création d’entreprise, seule voie pour capter de la valeur.", correct: false },
                        { text: "Le contrat de prestation, qui transfère la technologie à l’industriel.", correct: false },
                        { text: "Aucune tant que la preuve de concept n’est pas définitive.", correct: false }
                    ],
                    feedbackOk: "Typologie du projet, écosystème, envie personnelle, maturité : ici, typologie et écosystème orientent vers la licence. « Mieux vaut une bonne licence qu’une mauvaise start-up. »",
                    feedbackKo: "La création s’impose plutôt pour une rupture sans marché constitué ou sans acteur prêt à porter la techno. La prestation n’est pas un mécanisme de transfert."
                },
                {
                    objectif: "Mesurer l’effet de la maturité",
                    bloom: "Analyser",
                    mecanisme: "Élaboration",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pourquoi Virginia ajoute-t-elle la maturité de la technologie aux critères de choix ?",
                    options: [
                        { text: "Une preuve de concept fragile laisse peu de marge de négociation ; plus on avance en maturation, plus on discute en position de force.", correct: true },
                        { text: "Parce qu’une licence n’est juridiquement possible qu’à partir d’un certain TRL.", correct: false },
                        { text: "Parce que la maturation impose de créer une entreprise.", correct: false }
                    ],
                    feedbackOk: "Que ce soit pour une licence ou une levée de fonds, la maturité pèse sur les termes de la discussion.",
                    feedbackKo: "Il ne s’agit pas d’un seuil juridique : c’est un rapport de force dans la négociation."
                },
                {
                    objectif: "Distinguer licence et cession",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Quelle affirmation est conforme à ce qu’explique Soizic ?",
                    options: [
                        { text: "La licence est un contrat de louage ; la cession, assimilable à une vente. Les deux doivent être écrits et enregistrés à l’INPI.", correct: true },
                        { text: "La licence transfère la propriété du brevet ; la cession n’en concède que l’usage.", correct: false },
                        { text: "Comme tout contrat d’affaires, licence et cession peuvent rester orales.", correct: false },
                        { text: "Une licence vaut obligatoirement pour tous les territoires et tous les domaines couverts par le brevet.", correct: false }
                    ],
                    feedbackOk: "Écrit à peine de nullité et enregistrement au registre national de l’INPI. La licence peut être exclusive ou non, limitée à un territoire et à un domaine (santé, cosmétologie…).",
                    feedbackKo: "Licence = jouissance du droit d’exploiter, sans transfert de propriété, sur un territoire et un domaine précis. Cession = transfert de propriété."
                },
                {
                    objectif: "Distinguer collaboration et prestation",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Vous commandez un jeu d’analyses à un prestataire pour finaliser vos résultats. Selon Soizic…",
                    options: [
                        { text: "Le prestataire est tenu à une obligation de résultat ; vous payez tout et devenez propriétaire des résultats, sans droit sur son savoir-faire.", correct: true },
                        { text: "Le prestataire est tenu à une obligation de moyens et partage la propriété des résultats.", correct: false },
                        { text: "Le contrat comprend le plus souvent une option de licence au profit du prestataire.", correct: false },
                        { text: "Le prestataire acquiert un droit sur vos résultats parce qu’il y a eu activité inventive.", correct: false }
                    ],
                    feedbackOk: "À l’inverse, la collaboration de recherche implique une obligation de moyens, des apports partagés, une copropriété et souvent une option de licence.",
                    feedbackKo: "Obligation de moyens, copropriété et option de licence caractérisent la collaboration de recherche, pas la prestation (pas d’activité inventive)."
                },
                {
                    objectif: "Connaître le cadre des agents publics",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Une enseignante-chercheuse veut apporter un concours scientifique à une start-up (loi PACTE). Selon Soizic, qu’est-ce qui est exact ?",
                    options: [
                        { text: "Elle doit demander l’autorisation à son employeur ; elle peut y consacrer jusqu’à 50 % de son temps, mais pas en être dirigeante.", correct: true },
                        { text: "L’autorisation est donnée par la commission de déontologie de la fonction publique.", correct: false },
                        { text: "Le concours scientifique inclut le travail de paillasse au laboratoire.", correct: false },
                        { text: "Aucune autorisation n’est requise si elle ne prend pas de capital.", correct: false }
                    ],
                    feedbackOk: "Activité de conseil purement intellectuelle, hors du laboratoire. Depuis la loi PACTE, c’est l’établissement employeur qui examine la demande.",
                    feedbackKo: "La loi PACTE a supprimé la saisine de la commission de déontologie, et l’autorisation de l’employeur reste obligatoire dans tous les cas."
                }
            ],
            memory: [
                { front: "Quatre grandes voies (Virginia) ?", back: "Licence, création d’entreprise, co-développement, partenariat." },
                { front: "Licence ou cession ?", back: "Licence = louage du droit d’exploiter. Cession = vente du titre." },
                { front: "Premier contrat avant de discuter avec un partenaire ?", back: "Un accord de confidentialité, même si le brevet est déjà déposé." },
                { front: "Collaboration ou prestation ?", back: "Collaboration : obligation de moyens. Prestation : obligation de résultat." },
                { front: "Qui peut signer pour l’établissement ?", back: "Seules les personnes habilitées : voyez votre chargé de valorisation avant tout engagement." }
            ]
        },

grain_t7_accompagnement: {
            micro: [
                {
                    objectif: "Comprendre ce que regardent les investisseurs",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Jean-Jacques et son associé ingénieur cherchent tout de suite un troisième cofondateur. Pourquoi, d’après lui, ce choix a-t-il pesé auprès des investisseurs ?",
                    options: [
                        { text: "Les investisseurs ne jugent pas la pertinence technique : ils parient sur une équipe humaine complémentaire.", correct: true },
                        { text: "Les investisseurs exigent qu’un cofondateur soit issu d’un incubateur partenaire.", correct: false },
                        { text: "Un troisième cofondateur permettait d’évaluer plus finement la technologie pour les investisseurs.", correct: false },
                        { text: "La SATT conditionne son financement de maturation à la présence d’un profil financier.", correct: false }
                    ],
                    feedbackOk: "Il manquait les compétences de management, finance, comptabilité, ressources humaines : l’équipe complète a emporté la conviction, la technique n’étant pas ce que les investisseurs évaluent.",
                    feedbackKo: "Jean-Jacques est catégorique : les investisseurs sont « incompétents » sur l’aspect technique et parient sur l’équipe. Aucun incubateur ni la SATT n’imposait ce recrutement."
                },
                {
                    objectif: "Apprendre en s’entourant",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Face à tout ce qui leur manquait (marché, juridique, propriété intellectuelle), quelle attitude Loïc recommande-t-il ?",
                    options: [
                        { text: "Ne pas commencer par lister toutes les compétences manquantes : c’est en s’entourant et en se formant qu’on les acquiert.", correct: true },
                        { text: "Dresser d’abord la liste exhaustive des compétences manquantes avant de solliciter quiconque.", correct: false },
                        { text: "Se former seul à chacune de ces compétences avant de chercher un financement.", correct: false },
                        { text: "Attendre la création de l’entreprise pour recruter ces compétences.", correct: false }
                    ],
                    feedbackOk: "« Si vous faites la liste des compétences qui vous manquent, vous n’y allez pas » : la liste est trop longue, l’entourage permet d’avancer.",
                    feedbackKo: "Loïc dit l’inverse : la liste exhaustive décourage. Il s’est fait accompagner (maturation à la SATT Paris-Saclay) puis a créé l’entreprise."
                },
                {
                    objectif: "Repérer le continuum de dispositifs",
                    bloom: "Analyser",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Une chercheuse décrit le dispositif d’innovation de l’Université Paris-Saclay comme un continuum. Entre quels deux points ?",
                    options: [
                        { text: "De la preuve de concept avec le POC in Lab jusqu’à la maturation technologique avec la SATT Paris-Saclay.", correct: true },
                        { text: "De l’incubation avec IncubAlliance jusqu’à la levée de fonds avec la BPI.", correct: false },
                        { text: "Du dépôt de brevet jusqu’à la licence auprès d’un industriel.", correct: false },
                        { text: "Du concours de pitch jusqu’à l’étude de marché Lab2Biz.", correct: false }
                    ],
                    feedbackOk: "POC in Lab pour la preuve de concept, SATT pour la maturation : c’est le continuum cité, avec le Labex et les étudiants comme autres éléments déterminants.",
                    feedbackKo: "Le continuum décrit va du POC in Lab (preuve de concept) à la SATT Paris-Saclay (maturation). Les autres dispositifs sont cités ailleurs dans la chorale, pas comme ces deux bornes."
                }
            ],
            quiz: [
                {
                    objectif: "Distinguer invention et innovation",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pour Stéphanie (SATT Paris-Saclay), pourquoi toutes les inventions n’aboutissent-elles pas à des innovations ?",
                    options: [
                        { text: "Une invention ne se développe pas si elle ne rencontre pas un enjeu commercial, un besoin marché.", correct: true },
                        { text: "Une invention doit d’abord atteindre un TRL 9 pour devenir une innovation.", correct: false },
                        { text: "Seules les inventions brevetées peuvent être qualifiées d’innovations.", correct: false },
                        { text: "Une invention ne devient innovation qu’une fois la start-up créée.", correct: false }
                    ],
                    feedbackOk: "L’innovation crée quelque chose de nouveau, qui crée de la valeur et surtout répond à un besoin marché.",
                    feedbackKo: "Le critère cité est le besoin marché, pas le TRL, le brevet ou la création d’entreprise."
                },
                {
                    objectif: "Situer prématuration et maturation",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Votre technologie est à TRL 3-4, avec un marché applicatif identifié et une stratégie de propriété intellectuelle. D’après Stéphanie, vers quoi pouvez-vous vous tourner ?",
                    options: [
                        { text: "Une maturation en SATT, de l’ordre de 500 000 € en moyenne, après sélection par comités.", correct: true },
                        { text: "Une prématuration de 100 000 € sur un an pour valider une première hypothèse de marché.", correct: false },
                        { text: "Directement un transfert de technologie sans sélection.", correct: false },
                        { text: "Un financement de maturation versé sans accompagnement, à charge pour vous d’organiser la suite.", correct: false }
                    ],
                    feedbackOk: "Ce sont les trois conditions citées pour la maturation : le projet est ensuite accompagné par un chef de projet, un ingénieur brevet, un juriste.",
                    feedbackKo: "La prématuration (≈ 100 000 €, un an) intervient plus tôt, avec des premiers résultats. La maturation passe par un comité de sélection, une co-construction, un comité d’investissement, et s’accompagne d’une équipe d’experts."
                },
                {
                    objectif: "Comprendre la proposition de valeur",
                    bloom: "Analyser",
                    mecanisme: "Élaboration",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Stéphanie illustre la valeur par une bouteille d’eau à Paris ou dans le désert. Quelle idée cet exemple porte-t-il ?",
                    options: [
                        { text: "La valeur dépend du contexte et de l’importance du problème résolu : « more the pain, more the gain ».", correct: true },
                        { text: "La valeur d’une technologie se mesure d’abord à son coût de fabrication.", correct: false },
                        { text: "La valeur est fixée une fois pour toutes par l’état de l’art concurrentiel.", correct: false },
                        { text: "La valeur ne compte qu’en santé, où l’on parle de bénéfice-risque.", correct: false }
                    ],
                    feedbackOk: "Plus le problème est important, plus la valeur est forte, et elle varie selon le contexte (vitale dans le désert).",
                    feedbackKo: "Stéphanie insiste sur le besoin et le contexte. Le bénéfice-risque est une forme de valeur en thérapeutique, pas la seule."
                },
                {
                    objectif: "Ordonner l’étude de marché",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Dans l’étude de marché décrite par Stéphanie, quand échange-t-on sur la réceptivité de la technologie elle-même ?",
                    options: [
                        { text: "Seulement après la phase documentaire et après avoir compris, avec experts ou cliniciens, leurs pratiques et le besoin non satisfait.", correct: true },
                        { text: "Dès le départ, pour orienter la recherche bibliographique.", correct: false },
                        { text: "Uniquement après le transfert de technologie.", correct: false },
                        { text: "Jamais : la phase documentaire, bases brevets comprises, suffit.", correct: false }
                    ],
                    feedbackOk: "D’abord les pratiques, ce qui marche ou non, le besoin non satisfait ; « après seulement » la technologie se fait challenger.",
                    feedbackKo: "Stéphanie dit « après seulement » : on comprend d’abord les pratiques des experts avant de leur présenter la technologie."
                },
                {
                    objectif: "Situer l’apport du design",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "D’après Yoann (Design Spot), à quel moment et sur quoi le design apporte-t-il le plus ?",
                    options: [
                        { text: "Dès la conception, sur les usages, l’expérience utilisateur, l’appropriation, mais aussi les matériaux et la sobriété.", correct: true },
                        { text: "Une fois le prototype terminé, pour le rendre plus esthétique.", correct: false },
                        { text: "Au moment de la levée de fonds, pour l’identité visuelle uniquement.", correct: false },
                        { text: "Seulement pour les projets alimentaires, via le FoodinLab.", correct: false }
                    ],
                    feedbackOk: "Le design ne sert pas qu’à embellir : il s’intègre le plus tôt possible, pas une fois le prototype terminé.",
                    feedbackKo: "Yoann insiste : pas uniquement l’esthétique, et pas uniquement après le prototype. Le FoodinLab est une structure spécialisée distincte."
                }
            ],
            memory: [
                { front: "Invention = innovation ?", back: "Non : sans enjeu commercial, sans besoin marché, l’invention ne se développe pas." },
                { front: "Prématuration (SATT, POC in Lab) ?", back: "≈ 100 000 € sur un an pour valider une preuve de concept sur un premier marché." },
                { front: "Conditions d’entrée en maturation SATT ?", back: "TRL 3-4, marché applicatif identifié, stratégie de PI ; ≈ 500 000 € en moyenne." },
                { front: "« More the pain, more the gain » ?", back: "Plus le problème résolu est important, plus la valeur est forte." },
                { front: "Le design, c’est rendre beau ?", back: "Non : usages, expérience utilisateur, matériaux, sobriété, dès la conception." }
            ]
        },

grain_t8_financements: {
            micro: [
                {
                    objectif: "Ne pas créer trop tôt",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Jean-Jacques met en garde : il ne faut surtout pas créer trop tôt. Pourquoi ?",
                    options: [
                        { text: "Beaucoup de financements sont anté-création : une fois la société créée, on n’y est plus éligible.", correct: true },
                        { text: "Un chercheur n’a pas le droit de créer une entreprise avant la fin de la maturation.", correct: false },
                        { text: "Les aides de la BPI ne sont accessibles qu’après le premier chiffre d’affaires.", correct: false },
                        { text: "Créer tôt oblige à céder des parts aux incubateurs.", correct: false }
                    ],
                    feedbackOk: "Avocats pour les statuts, salaire du futur PDG, étude de PI, frais de brevet : jusqu’à 100 000 € à dépenser avant la création, plus après.",
                    feedbackKo: "Il s’agit d’éligibilité aux aides : « dès que vous créez, vous n’avez plus le droit de dépenser cet argent ». Il faut donc planifier."
                },
                {
                    objectif: "Comprendre le concours scientifique",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Muriel a co-créé Carambouche tout en restant à l’INRAE. Que lui permet le concours scientifique (loi Pacte) ?",
                    options: [
                        { text: "Consacrer une part de son temps à la start-up (40 % dans son cas) en gardant son salaire intégral.", correct: true },
                        { text: "Être détachée à 100 % dans la start-up, rémunérée par celle-ci.", correct: false },
                        { text: "Devenir PDG de la start-up tout en restant à temps plein au laboratoire.", correct: false },
                        { text: "Percevoir une aide BPI en complément de son salaire.", correct: false }
                    ],
                    feedbackOk: "60 % au labo, 40 % pour Carambouche, salaire INRAE à 100 % : un levier « extrêmement important » pour se lancer.",
                    feedbackKo: "Le concours scientifique permet de consacrer un pourcentage de temps (souvent 20 %, 40 % pour Muriel) à la start-up, en restant payé à 100 % par l’organisme."
                },
                {
                    objectif: "Saisir l’intérêt d’un financement de prématuration",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Un jeune chercheur financé par le POC in Lab souligne deux avantages. Lesquels ?",
                    options: [
                        { text: "Se consacrer entièrement au projet pendant un an, avec un contrat via le laboratoire qui garde un lien fort avec lui.", correct: true },
                        { text: "Être salarié de la future start-up dès la première année.", correct: false },
                        { text: "Obtenir automatiquement un financement de maturation à l’issue.", correct: false },
                        { text: "Être dispensé de démontrer une preuve de concept.", correct: false }
                    ],
                    feedbackOk: "Le financement est versé au laboratoire pour l’embaucher en contrat de chercheur ou postdoctoral : du temps libéré et un lien scientifique préservé.",
                    feedbackKo: "Le POC in Lab finance une preuve de concept, passe par le laboratoire et ne garantit pas la suite."
                }
            ],
            media: {
                when: "after-t",
                type: "steps",
                title: "Frise entendue dans la chorale",
                lead: "La chorale déroule les étapes ; Fatoumata (E15) montre ensuite quels dispositifs correspondent à chaque stade.",
                steps: [
                    { title: "Anté-création", text: "Valorisation univ. / CNRS, POC'in Lab, prématuration." },
                    { title: "Marches", text: "i-Lab, recrutement, preuves plus solides." },
                    { title: "Création", text: "On bascule : certaines aides se ferment." },
                    { title: "Après", text: "Investisseurs ou clients." }
                ]
            },
            mr: [mr("mr-grain5.html", "1.5 — La chaîne de valeur", "Capsule du Module Ressources, incluse ici en consultation (sans quiz). Elle montre les flux de financement et de valeur, du labo vers l’usage.")],
            quiz: [
                {
                    objectif: "Commencer par un diagnostic",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pour Fatoumata, par où commencer, et qu’évite-t-on ainsi ?",
                    options: [
                        { text: "Un diagnostic avec la structure de valorisation, pour éviter les pièges liés aux publications, communications ou engagements contractuels antérieurs.", correct: true },
                        { text: "Une candidature immédiate à l’ERC Proof of Concept, pour éviter de perdre une année.", correct: false },
                        { text: "La création de la société, pour éviter d’être inéligible aux concours.", correct: false },
                        { text: "Un rendez-vous avec des investisseurs, pour éviter de sous-estimer son marché.", correct: false }
                    ],
                    feedbackOk: "Le diagnostic oriente la stratégie de valorisation et repère ce qui pourrait bloquer l’innovation.",
                    feedbackKo: "Fatoumata commence par un diagnostic précis des besoins, avec la structure de valorisation de la tutelle ou des acteurs locaux."
                },
                {
                    objectif: "Associer un dispositif à un stade",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Votre objectif immédiat est de prouver la faisabilité technique de votre innovation. Quel dispositif Fatoumata vous désigne-t-elle ?",
                    options: [
                        { text: "La prématuration proposée par les tutelles : quelques dizaines à une centaine de milliers d’euros, sur 6 à 18 mois.", correct: true },
                        { text: "Le Tech Transfer Programme de la SATT : 500 000 € sur 24 mois.", correct: false },
                        { text: "L’EIC Accelerator, jusqu’à 2 millions d’euros de subvention.", correct: false },
                        { text: "Un programme business comme RISE ou Lab2Biz.", correct: false }
                    ],
                    feedbackOk: "Elle permet de recruter des étudiants, d’acheter des consommables, du petit équipement ; il faut démontrer l’impact socio-économique.",
                    feedbackKo: "Le Tech Transfer Programme vient après la preuve de concept (démonstrateur, prototype) ; l’EIC Accelerator et les programmes business viennent plus tard encore."
                },
                {
                    objectif: "Comprendre le rôle du jury",
                    bloom: "Comprendre",
                    mecanisme: "Élaboration",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Selon Fatoumata, quel est le point commun de tous les dispositifs de financement ?",
                    options: [
                        { text: "Il faut postuler et défendre son projet devant un jury d’experts, dont les retours font progresser même en cas de refus.", correct: true },
                        { text: "Ils exigent tous une start-up déjà créée.", correct: false },
                        { text: "Ils sont tous non dilutifs et sans condition.", correct: false },
                        { text: "Ils sont tous gérés directement par la BPI.", correct: false }
                    ],
                    feedbackOk: "Postuler, défendre, recevoir un retour : même une non-sélection est utile.",
                    feedbackKo: "Le point commun cité est la sélection par jury d’experts, quels que soient le financeur et le stade."
                },
                {
                    objectif: "Situer la phase prototype",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Une fois la preuve de concept validée, quel double objectif Fatoumata assigne-t-elle au démonstrateur ou prototype ?",
                    options: [
                        { text: "Dérisquer le projet et sécuriser le transfert vers la start-up avec une propriété intellectuelle solide.", correct: true },
                        { text: "Publier les résultats et obtenir un financement ANR.", correct: false },
                        { text: "Trouver des clients et réaliser un premier chiffre d’affaires.", correct: false },
                        { text: "Valider une première hypothèse de marché et un phénomène scientifique.", correct: false }
                    ],
                    feedbackOk: "C’est aussi le moment de commencer, en parallèle, à monter en compétence sur la partie commerciale.",
                    feedbackKo: "L’ANR ou les fonds régionaux interviennent plus tôt, à l’observation d’un phénomène ; les clients, plus tard."
                }
            ],
            memory: [
                { front: "Pourquoi ne pas créer trop tôt ?", back: "Beaucoup d’aides sont anté-création : une fois la société créée, on n’y est plus éligible." },
                { front: "Concours scientifique (loi Pacte) ?", back: "Une part de son temps à la start-up, en restant payé à 100 % par son organisme." },
                { front: "Par où commencer ?", back: "Un diagnostic avec la structure de valorisation de sa tutelle." },
                { front: "Prouver la faisabilité technique ?", back: "Prématuration des tutelles ; en Europe, ERC Proof of Concept (jusqu’à 150 000 €)." },
                { front: "Dilutif ou non dilutif ?", back: "Non dilutif : sans céder de capital. Dilutif : des investisseurs entrent au capital, avec fonds, réseau, expertise." }
            ]
        },

grain_t9_partenariats_equipe: {
            micro: [
                {
                    objectif: "Analyser l’échec d’un recrutement « business »",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Loïc a d’abord associé à son projet des profils issus d’écoles de commerce. Pourquoi cela n’a-t-il pas fonctionné ?",
                    options: [
                        { text: "Ils maîtrisaient la création d’entreprise et les modèles de retour sur investissement, mais pas les pas de temps longs et les marges faibles du secteur agricole.", correct: true },
                        { text: "Ils ne savaient pas construire un modèle de financement adapté à une start-up.", correct: false },
                        { text: "Ils voulaient prendre la direction scientifique du projet à la place des chercheurs.", correct: false },
                        { text: "La SATT a refusé de les intégrer au programme de maturation.", correct: false }
                    ],
                    feedbackOk: "Exact. Loïc a finalement intégré un scientifique passé par la mise en marché de produits agricoles, qui connaissait les acteurs du secteur.",
                    feedbackKo: "Loïc reconnaît qu’ils voyaient « très bien » comment créer une entreprise et financer un projet : c’est l’inadéquation aux temps et aux marges de l’agriculture qui a posé problème."
                },
                {
                    objectif: "Distinguer les cercles d’une équipe",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Muriel décrit plusieurs cercles autour de son entreprise. Quel rôle attribue-t-elle au comité stratégique ?",
                    options: [
                        { text: "Donner des conseils et des orientations, et ouvrir son réseau à l’entreprise.", correct: true },
                        { text: "Guider les choix scientifiques, en réunissant surtout des chercheurs.", correct: false },
                        { text: "Conduire les développements cliniques et scientifiques au quotidien.", correct: false },
                        { text: "Diriger la société à la place des cofondatrices.", correct: false }
                    ],
                    feedbackOk: "Oui. Le comité scientifique, lui, réunit plutôt des chercheurs qui aident aux choix ; le noyau central regroupe les cofondatrices et l’ingénieur.",
                    feedbackKo: "Guider les choix scientifiques revient au comité scientifique ; les développements, à l’ingénieur du noyau central. Le comité stratégique conseille et ouvre son réseau."
                },
                {
                    objectif: "Comprendre ce qui survit à un pivot",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Selon Jean-Jacques, pourquoi les investisseurs regardent-ils presque uniquement l’équipe ?",
                    options: [
                        { text: "Parce que la grande majorité des projets pivotent : la technique initiale ne résistera pas, l’équipe si.", correct: true },
                        { text: "Parce qu’ils ne sont pas en mesure d’évaluer la technologie.", correct: false },
                        { text: "Parce que l’existence d’un marché leur est indifférente.", correct: false },
                        { text: "Parce qu’une équipe complète garantit l’absence de pivot.", correct: false }
                    ],
                    feedbackOk: "C’est son argument : il faut une équipe « capable de prendre des virages quand il faut prendre des virages ».",
                    feedbackKo: "Ils vérifient tout de même qu’il y a un marché ; mais comme la plupart des projets pivotent, ce qui compte, c’est la capacité de l’équipe à mener le projet."
                },
                {
                    objectif: "Repérer un trou dans l’équipe",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Jean-Jacques juge son équipe « bancale ». Que veut-il dire ?",
                    options: [
                        { text: "Parfaite pour la preuve de concept (un ingénieur, un scientifique), elle n’avait aucune compétence de gestion pour l’entreprise.", correct: true },
                        { text: "Les associés n’étaient pas d’accord sur la répartition des parts.", correct: false },
                        { text: "Il manquait un ingénieur pour finaliser la preuve de concept.", correct: false }
                    ],
                    feedbackOk: "Marketing, ventes, comptabilité, RH, logistique, production : « zéro compétence, zéro expérience ». Il a fallu aller chercher ces compétences.",
                    feedbackKo: "L’équipe était justement parfaite pour la preuve de concept ; c’est pour l’étape suivante, l’entreprise, qu’elle était incomplète."
                }
            ],
            quiz: [
                {
                    objectif: "Situer l’entrepreneur face aux compétences requises",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Après avoir énuméré une longue liste de compétences et de qualités entrepreneuriales, Pascal Corbel affirme que…",
                    options: [
                        { text: "Les entrepreneurs ne les ont pas toutes non plus : ils réunissent une équipe qui, collectivement, les rassemble.", correct: true },
                        { text: "Le porteur de projet doit les acquérir toutes avant de créer l’entreprise.", correct: false },
                        { text: "Seules les compétences scientifiques comptent au démarrage ; le reste viendra avec les premiers clients.", correct: false },
                        { text: "Ces compétences peuvent être entièrement confiées à la structure d’accompagnement.", correct: false }
                    ],
                    feedbackOk: "« Vous n’avez pas tout cela, rassurez-vous » : c’est l’équipe qui rassemble les compétences et qualités nécessaires.",
                    feedbackKo: "Pascal rassure : personne n’a tout. La clé est de constituer une équipe complémentaire."
                },
                {
                    objectif: "Choisir sa place dans la future entreprise",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Une chercheuse souhaite diriger elle-même sa future entreprise. Que lui conseille Pascal Corbel en premier ?",
                    options: [
                        { text: "Constituer un socle minimal de connaissances dans ces domaines pour interagir avec les spécialistes, puis décider ce qui se gère en interne ou se sous-traite.", correct: true },
                        { text: "Recruter d’abord un dirigeant expérimenté, avec l’aide de la SATT.", correct: false },
                        { text: "Suivre une école de commerce complète avant toute démarche.", correct: false },
                        { text: "Tout gérer en interne pour garder le contrôle.", correct: false }
                    ],
                    feedbackOk: "Viendra ensuite la recherche d’associés, de salariés, de fournisseurs ou de partenaires, avec l’appui des réseaux d’aide aux entrepreneurs.",
                    feedbackKo: "Recruter un dirigeant, c’est la voie de celles et ceux qui préfèrent rester dans le domaine scientifique, comme Sylvia."
                },
                {
                    objectif: "Comprendre ce qu’est l’alignement",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pour Pascal Corbel, l’accompagnement au recrutement d’un dirigeant « ne fait pas tout ». Que faut-il en plus ?",
                    options: [
                        { text: "Approfondir les échanges avec les candidats pour vérifier un minimum d’alignement sur les finalités et les valeurs du projet.", correct: true },
                        { text: "Sélectionner le candidat au CV le plus prestigieux.", correct: false },
                        { text: "Privilégier systématiquement un profil d’école de commerce.", correct: false },
                        { text: "Laisser la structure d’accompagnement trancher seule.", correct: false }
                    ],
                    feedbackOk: "L’alignement « ne se vérifie pas sur un CV » : Sylvia parle d’un véritable casting, Loïc d’un profil qui connaissait son secteur.",
                    feedbackKo: "Ni le CV ni l’accompagnement ne suffisent : il faut s’assurer d’un alignement sur les finalités et les valeurs."
                },
                {
                    objectif: "Dissocier parts sociales et propriété intellectuelle",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "D’après Antoine Latreille, qui détient, dans la majorité des cas, les droits de propriété intellectuelle sur l’innovation ?",
                    options: [
                        { text: "L’employeur ou son représentant — sans corrélation avec la répartition prévue dans la société.", correct: true },
                        { text: "Le chercheur qui a eu l’idée, à proportion de ses parts sociales.", correct: false },
                        { text: "La start-up, dès sa création.", correct: false },
                        { text: "Les investisseurs, en contrepartie de leur apport.", correct: false }
                    ],
                    feedbackOk: "D’où la nécessité d’acter la façon dont chacun contribue : scientifique, technique, managériale, juridique ou financière.",
                    feedbackKo: "Il n’y a pas de corrélation entre parts de la société et propriété des droits de PI, détenus le plus souvent par l’employeur."
                },
                {
                    objectif: "Comprendre la fonction du contrat",
                    bloom: "Comprendre",
                    mecanisme: "Élaboration",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "« Un bon contrat est celui qui reste dans un tiroir. » Qu’entend Antoine Latreille ?",
                    options: [
                        { text: "Qu’il décrit la réalité et s’exécute spontanément ; il devient utile en période de crise.", correct: true },
                        { text: "Qu’il vaut mieux ne pas le montrer aux associés pour ne pas créer de suspicion.", correct: false },
                        { text: "Qu’on peut le rédiger plus tard, une fois le succès au rendez-vous.", correct: false },
                        { text: "Qu’il doit figer définitivement les rôles de chacun.", correct: false }
                    ],
                    feedbackOk: "Rédigé très en amont, il clarifie sans déshumaniser ni tout figer, et circonscrit les tensions en cas de dissension ou de virage.",
                    feedbackKo: "« L’anticipation est la règle d’or » : le contrat se rédige tôt, n’est pas de la suspicion et ne doit pas tout figer."
                }
            ],
            memory: [
                { front: "Que regardent surtout les investisseurs ?", back: "L’équipe : la plupart des projets pivotent, et c’est elle qui survit au pivot." },
                { front: "Faut-il réunir soi-même toutes les compétences ?", back: "Non. Les entrepreneurs non plus : l’équipe les rassemble collectivement." },
                { front: "Diriger ou rester scientifique ?", back: "Diriger : un socle minimal pour dialoguer avec les spécialistes. Rester scientifique : recruter un dirigeant, accompagné, en vérifiant l’alignement." },
                { front: "Parts sociales = droits de PI ?", back: "Non. Aucune corrélation ; la PI revient le plus souvent à l’employeur." },
                { front: "Quand écrire le contrat entre associés ?", back: "Très en amont. « Le non-dit est toujours source de tension en aval. »" }
            ]
        },

grain_t10_enrichir_langage: {
            micro: [
                {
                    objectif: "Adapter son discours à l’interlocuteur",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Un article destiné à des ingénieurs en maintenance parlait d’intelligence artificielle et de jumeau numérique. Comment le témoin l’a-t-il retravaillé ?",
                    options: [
                        { text: "En parlant de retour sur investissement et de bénéfices, pour que le lecteur voie ce que la solution lui apporte.", correct: true },
                        { text: "En détaillant davantage la méthode pour asseoir sa crédibilité scientifique.", correct: false },
                        { text: "En supprimant toute mention de la solution technique.", correct: false },
                        { text: "En le réservant à une revue scientifique, mieux adaptée.", correct: false }
                    ],
                    feedbackOk: "Objectif : donner envie au décideur industriel de le recontacter pour tester la solution.",
                    feedbackKo: "Il ne s’agissait ni d’en rajouter ni de tout effacer : « en plus de ces termes, ou à la place », parler bénéfices et ROI."
                },
                {
                    objectif: "Comprendre comment le vocabulaire s’ajuste",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Comment, selon Muriel, adapte-t-on son vocabulaire ?",
                    options: [
                        { text: "Graduellement, en discutant avec les autres : quand le message ne passe pas, on le sent et on le modifie la fois suivante.", correct: true },
                        { text: "En préparant seul, une fois pour toutes, un argumentaire écrit.", correct: false },
                        { text: "En suivant une formation qui fournit le bon lexique en une journée.", correct: false }
                    ],
                    feedbackOk: "« Ça ne se décide pas en un jour, ni tout seul devant une feuille de papier. »",
                    feedbackKo: "Muriel insiste : ni en un jour, ni seul. Cela s’incrémente au fil des échanges."
                },
                {
                    objectif: "Repérer les niveaux de la langue entrepreneuriale",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Après le vocabulaire de base, Jean-Jacques décrit un « deuxième niveau ». Lequel, et quelle aide juge-t-il précieuse ?",
                    options: [
                        { text: "Finance, comptabilité et droit (statuts, PI avec les investisseurs) ; avoir dans l’équipe quelqu’un de déjà « bilingue ».", correct: true },
                        { text: "Le pitch et la communication ; un coach en prise de parole.", correct: false },
                        { text: "La recherche de clients ; un commercial externe.", correct: false },
                        { text: "L’anglais des affaires ; un séjour à l’étranger.", correct: false }
                    ],
                    feedbackOk: "Ce niveau demande davantage de maîtrise ; un coéquipier bilingue est « très très précieux ».",
                    feedbackKo: "Le petit cahier de vocabulaire était le premier niveau ; le second touche finance, comptabilité et droit."
                },
                {
                    objectif: "Mesurer le coût d’une acculturation",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Comment ont réagi les deux jeunes scientifiques envoyés plusieurs mois en formation à HEC ?",
                    options: [
                        { text: "Démoralisés les premières semaines, puis transformés : ils ont pris confiance et décidé d’y aller.", correct: true },
                        { text: "Enthousiastes d’emblée, puis lassés au bout de quelques semaines.", correct: false },
                        { text: "Ils ont abandonné le projet pour rejoindre une entreprise.", correct: false }
                    ],
                    feedbackOk: "« Je me suis dit c’est fini… » puis : « je les ai vus se transformer ». La transition a un coût, puis porte ses fruits.",
                    feedbackKo: "Le début a été difficile — retour au labo démoralisés — avant une vraie transformation."
                }
            ],
            mr: [mr("mr-grain4.html", "1.4 — Le nuage de vocabulaire", "Capsule du Module Ressources, incluse ici en consultation (sans quiz). Invention ≠ innovation : adapter le lexique à qui vous écoute.")],
            quiz: [
                {
                    objectif: "Casser le mythe du « né entrepreneur »",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "« Naît-on entrepreneur ? » Quelle est la réponse nuancée de Pascal Corbel ?",
                    options: [
                        { text: "Non : certains ont des qualités qui les prédisposent un peu plus, mais il n’y a pas de profil type et les compétences s’apprennent.", correct: true },
                        { text: "Non : les prédispositions personnelles ne jouent aucun rôle.", correct: false },
                        { text: "Oui : seule une minorité dotée d’une vision innée réussit.", correct: false },
                        { text: "Cela dépend surtout de la formation initiale reçue.", correct: false }
                    ],
                    feedbackOk: "Une langue « ça s’apprend, plus ou moins vite selon les personnes, mais ça s’apprend ».",
                    feedbackKo: "Pascal ne nie pas les prédispositions ; il récuse le profil type et l’idée d’une capacité innée."
                },
                {
                    objectif: "Critiquer le récit héroïque",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pourquoi, selon Pascal Corbel, les histoires d’entreprises racontées par leurs fondateurs sont-elles souvent biaisées ?",
                    options: [
                        { text: "Le modèle du visionnaire est commode et valorisant ; la réalité est faite de tâtonnements, de rencontres et de moyens du bord.", correct: true },
                        { text: "Les fondateurs cachent volontairement leurs échecs aux investisseurs.", correct: false },
                        { text: "Les journalistes réécrivent systématiquement ces histoires.", correct: false },
                        { text: "Les fondateurs oublient le rôle de leur technologie.", correct: false }
                    ],
                    feedbackOk: "Ces récits « prennent quelques raccourcis » : la création est en réalité un long processus d’apprentissage.",
                    feedbackKo: "Pascal pointe un biais de récit : une vision stratégique linéaire, commode et valorisante, éloignée des tâtonnements réels."
                },
                {
                    objectif: "Situer l’apport des formations",
                    bloom: "Comprendre",
                    mecanisme: "Élaboration",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Puisqu’on ne peut pas standardiser un protocole de conduite de projet, à quoi servent les formations à l’entrepreneuriat ?",
                    options: [
                        { text: "À accélérer l’apprentissage : éviter des erreurs inutiles, comprendre plus vite, proposer des méthodes à adapter à son cas.", correct: true },
                        { text: "À fournir une procédure unique applicable à tous les projets.", correct: false },
                        { text: "À remplacer l’apprentissage par la pratique.", correct: false },
                        { text: "Elles ne servent qu’à ceux qui veulent diriger l’entreprise.", correct: false }
                    ],
                    feedbackOk: "Muriel s’est formée elle-même malgré un dirigeant compétent dans l’équipe.",
                    feedbackKo: "Chaque projet est unique : la formation guide et accélère, elle ne remplace pas la pratique."
                },
                {
                    objectif: "Relier formations et témoins",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Quelle formation Pascal Corbel associe-t-il à Sylvia ?",
                    options: [
                        { text: "Une formation sectorielle proposée par la SATT, sorte de MBA dédié à l’entrepreneuriat en santé.", correct: true },
                        { text: "Une formation courte et généraliste en incubateur, ses « cours de B.A.-BA ».", correct: false },
                        { text: "Plusieurs mois à HEC financés par la SATT.", correct: false }
                    ],
                    feedbackOk: "Elle en retient la posture autant que les connaissances : écosystème pharma, négociation, pitch, accès au marché.",
                    feedbackKo: "La formation courte en incubateur est celle de Jean-Jacques ; HEC concerne deux jeunes scientifiques d’une équipe."
                },
                {
                    objectif: "Garder son identité de chercheur",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Quelle nuance Pascal Corbel juge-t-il essentielle dans « changer de posture » ?",
                    options: [
                        { text: "Il ne s’agit pas de se changer soi-même : on apprend une langue et une pratique de plus, et personne ne l’apprend seul.", correct: true },
                        { text: "Il faut renoncer à sa culture scientifique pour être crédible.", correct: false },
                        { text: "Cette posture ne concerne que ceux qui quittent la recherche.", correct: false }
                    ],
                    feedbackOk: "On ne cesse pas d’être chercheuse ou chercheur en devenant entrepreneur.",
                    feedbackKo: "La conclusion du grain le redit : changer de posture ne signifie pas renoncer à son expertise, mais la compléter."
                }
            ],
            memory: [
                { front: "Naît-on entrepreneur ?", back: "Non. Pas de profil type ; les compétences entrepreneuriales s’apprennent." },
                { front: "Comment adapte-t-on son vocabulaire ?", back: "En discutant avec les autres : un essai, un retour, une correction." },
                { front: "Que disent les récits de fondateurs ?", back: "Ils sont souvent biaisés : la réalité est faite de tâtonnements et de rencontres." },
                { front: "À quoi servent les formations ?", back: "À accélérer l’apprentissage, avec des méthodes à adapter à son cas." },
                { front: "Devenir entrepreneur, c’est cesser d’être chercheur ?", back: "Non : une langue et une pratique de plus." }
            ]
        },

grain_t11_evolution_metier: {
            media: {
                when: "after-t",
                type: "callout",
                html: "Concilier, pas choisir. On peut enrichir le métier de chercheur sans le renier."
            },
            micro: [
                {
                    objectif: "Identifier ce que l’entrepreneuriat apporte au chercheur",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Dans la chorale, quel retour un témoin juge-t-il « extrêmement important pour un scientifique » ?",
                    options: [
                        { text: "Voir une application concrète de ce qu’il a fait pendant 35 ans.", correct: true },
                        { text: "Obtenir enfin une rémunération à la hauteur de son expertise.", correct: false },
                        { text: "Pouvoir quitter l’enseignement pour se consacrer à l’entreprise.", correct: false },
                        { text: "Accélérer le rythme de ses publications.", correct: false }
                    ],
                    feedbackOk: "C’est ce retour-là qui est mis en avant : voir ses travaux devenir un produit utile, par exemple face aux maladies auto-immunes ou aux cancers.",
                    feedbackKo: "Ni l’argent ni l’abandon de l’enseignement ne sont évoqués : le témoin insiste sur l’application concrète de 35 ans de recherche."
                },
                {
                    objectif: "Comprendre une double posture compatible avec le métier académique",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Le témoin qui participe au comité scientifique de l’entreprise dit pouvoir tenir les deux fonctions à quelle condition ?",
                    options: [
                        { text: "Rester impartial et garder la neutralité attachée à sa fonction d’enseignant-chercheur.", correct: true },
                        { text: "Réduire son service d’enseignement de moitié.", correct: false },
                        { text: "Céder ses droits de propriété intellectuelle à l’entreprise.", correct: false }
                    ],
                    feedbackOk: "Il dit faire très attention à ce qui incombe à sa fonction académique : impartialité et neutralité, sans pénalité pour son activité.",
                    feedbackKo: "La chorale ne parle ni de décharge ni de cession de droits : la condition posée est l’impartialité."
                },
                {
                    objectif: "Situer le niveau de maturité d’une innovation",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Un témoin présente son innovation comme un MVP déjà vendu à deux entreprises. Qu’en dit-il précisément ?",
                    options: [
                        { text: "C’est un prototype d’appareil, pas encore un produit commercial stabilisé et fiable.", correct: true },
                        { text: "C’est un produit industrialisé, prêt pour une diffusion à grande échelle.", correct: false },
                        { text: "C’est une simple preuve de concept, qui n’a jamais quitté le laboratoire.", correct: false },
                        { text: "C’est un produit gratuit, distribué pour recueillir des avis.", correct: false }
                    ],
                    feedbackOk: "Un MVP vendu, mais non stabilisé : on en voit déjà les conséquences concrètes, ici une alternative aux antibiotiques.",
                    feedbackKo: "Le témoin est nuancé : vendu à deux entreprises, mais « pas encore un produit commercial stabilisé et fiable »."
                }
            ],
            quiz: [
                {
                    objectif: "Voir l’innovation comme un apprentissage",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pour Pascal, conduire un projet innovant, c’est surtout…",
                    options: [
                        { text: "Piloter un processus d’apprentissage qui réduit peu à peu les zones d’incertitude.", correct: true },
                        { text: "Accepter le risque maximal, puisque innover c’est s’aventurer dans l’inconnu.", correct: false },
                        { text: "Dérouler un plan validé dès le départ par l’évaluation technique initiale.", correct: false },
                        { text: "Faire progresser la technologie le long des TRL, les autres dimensions suivant d’elles-mêmes.", correct: false }
                    ],
                    feedbackOk: "Le projet réduit l’incertitude et, s’il est viable, ses risques à chaque étape. La posture n’est pas celle d’un casse-cou.",
                    feedbackKo: "Pascal récuse le goût du risque maximal, juge l’échelle TRL « un peu trop linéaire » et rappelle que l’évaluation technique initiale n’a presque aucune valeur."
                },
                {
                    objectif: "Relier expérimentation et financement par étapes",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Selon Pascal, pourquoi les données recueillies au fil des expérimentations comptent-elles autant ?",
                    options: [
                        { text: "Elles alimentent les décisions et servent d’arguments pour convaincre les partenaires, notamment financiers.", correct: true },
                        { text: "Elles permettent de lever d’emblée 15 millions d’euros sur un prototype de laboratoire.", correct: false },
                        { text: "Elles remplacent la recherche d’un client pilote.", correct: false }
                    ],
                    feedbackOk: "On investit 100 000 € pour voir, puis 1,5 million pour industrialiser ; la réponse du marché rend ensuite une levée de 15 millions bien moins difficile.",
                    feedbackKo: "« On mise rarement 15 millions d’euros sur la base d’un simple prototype de laboratoire. » Le financement suit les preuves."
                },
                {
                    objectif: "Reconnaître des formes d’engagement compatibles avec la recherche",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Bernard cite Jean-Jacques, qui siège au conseil de surveillance de l’entreprise. Quel enseignement en tire-t-il ?",
                    options: [
                        { text: "L’apprentissage va dans les deux sens : l’expérience de l’entreprise enrichit aussi son action à l’université.", correct: true },
                        { text: "Ce mandat stratégique suppose de renoncer à toute responsabilité dans les instances universitaires.", correct: false },
                        { text: "C’est une reconversion : il a quitté la recherche pour diriger l’entreprise.", correct: false }
                    ],
                    feedbackOk: "Il a acquis des compétences qu’il réinvestit dans les instances de l’université et auprès de collègues qu’il encourage à se lancer.",
                    feedbackKo: "Bernard insiste : il ne s’agit pas d’une rupture ni d’une reconversion, mais d’un apprentissage réciproque."
                },
                {
                    objectif: "Nommer les tensions à concilier",
                    bloom: "Analyser",
                    mecanisme: "Élaboration",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Parmi ces couples, lequel Bernard ne cite-t-il pas comme une exigence à concilier ?",
                    options: [
                        { text: "L’obligation d’enseigner et le temps consacré à l’entreprise.", correct: true },
                        { text: "Le temps long de la recherche et celui du marché.", correct: false },
                        { text: "L’exigence de publication et la protection de la propriété intellectuelle.", correct: false },
                        { text: "La liberté académique et les engagements pris envers l’entreprise.", correct: false }
                    ],
                    feedbackOk: "Bernard cite les temporalités, publication et PI, liberté académique et engagements, ainsi que l’indépendance du chercheur. Elles appellent un cadre clair, un accompagnement adapté et une vigilance constante.",
                    feedbackKo: "Les trois autres couples sont bien cités ; Bernard ajoute la préservation de l’indépendance et de la confiance attachée à la fonction."
                }
            ],
            memory: [
                { front: "Innover, c’est aimer le risque ?", back: "Non. C’est piloter un apprentissage qui réduit l’incertitude pas à pas (Pascal)." },
                { front: "Comment se finance un projet qui apprend ?", back: "Par étapes : 100 000 € pour voir, 1,5 M€ pour industrialiser, puis davantage une fois la réponse du marché prouvée." },
                { front: "Faut-il quitter la recherche ?", back: "Non. Comité scientifique, conseil de surveillance : articuler plutôt que choisir." },
                { front: "À quelle condition cumuler les casquettes ?", back: "Préserver son impartialité et distinguer ses responsabilités académiques de celles exercées pour l’entreprise." },
                { front: "Que faut-il concilier ?", back: "Temps de la recherche et du marché, publication et PI, liberté académique et engagements, indépendance." }
            ]
        },

grain_t12_dispositifs_collaborations: {
            micro: [
                {
                    objectif: "Voir l’accompagnement comme une aide concrète",
                    bloom: "Comprendre",
                    mecanisme: "Récupération + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Quel exemple un témoin donne-t-il pour montrer l’utilité très concrète des introductions faites par l’incubateur ?",
                    options: [
                        { text: "Trouver un électronicien quand il ne reste que deux mois pour avancer.", correct: true },
                        { text: "Obtenir automatiquement un brevet sur l’invention.", correct: false },
                        { text: "Être dispensé de préparer un pitch devant les investisseurs.", correct: false }
                    ],
                    feedbackOk: "« Ça a l’air tout bête », mais la bonne adresse au bon moment « retire une sacrée épine du pied ».",
                    feedbackKo: "Les témoins décrivent des aides concrètes : introductions, formations, travail du pitch. Rien n’est automatique ni dispensé."
                },
                {
                    objectif: "Repérer un mode d’accompagnement souvent sous-estimé",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Au-delà des structures elles-mêmes, quel autre « mode d’accompagnement » un témoin juge-t-il non négligeable ?",
                    options: [
                        { text: "Faire partie d’une cohorte, où l’on rencontre d’autres entrepreneurs et où naît une entraide.", correct: true },
                        { text: "Recruter un directeur général issu de l’industrie dès la création.", correct: false },
                        { text: "Être suivi individuellement par un investisseur unique.", correct: false },
                        { text: "Disposer d’un comité scientifique au sein de son laboratoire.", correct: false }
                    ],
                    feedbackOk: "Dans ces structures, on est dans des promotions : l’entraide entre pairs devient un accompagnement à part entière.",
                    feedbackKo: "Le témoin parle de cohorte, de promotion et d’entraide entre entrepreneurs."
                },
                {
                    objectif: "Situer les dispositifs cités",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Quel dispositif cité dans la chorale propose des prêts d’honneur de l’ordre de 100 000 euros ?",
                    options: [
                        { text: "Wilco, un programme privé.", correct: true },
                        { text: "RISE, le programme de coaching du CNRS.", correct: false },
                        { text: "Incuballiance, l’incubateur de l’université.", correct: false },
                        { text: "Star Thèse, un concours de pitch.", correct: false }
                    ],
                    feedbackOk: "Wilco associe prêts d’honneur et formation. RISE, Incuballiance, Star Thèse ou le programme de l’Institut d’Optique jouent d’autres rôles.",
                    feedbackKo: "RISE fait des introductions, Incuballiance forme et introduit, Star Thèse est un concours de pitch : c’est Wilco qui accorde des prêts d’honneur."
                }
            ],
            media: {
                when: "after-e",
                type: "list",
                title: "Checklist : préparer une collaboration",
                lead: "Pour recaler le grain sur son objectif : collaborer de façon équilibrée et sécurisée.",
                items: [
                    "Qui apporte quoi ? Qui attend quoi ?",
                    "Accord de confidentialité avant de parler du projet.",
                    "État des lieux des connaissances propres de chaque partie.",
                    "PI, publication, conditions de sortie : les écrire."
                ]
            },
            quiz: [
                {
                    objectif: "Distinguer collaboration et prestation",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Une entreprise propose de financer intégralement des essais et de récupérer les résultats, sans rien apporter d’autre. Selon Rémi, de quoi s’agit-il ?",
                    options: [
                        { text: "D’une prestation : le client achète des résultats.", correct: true },
                        { text: "D’une collaboration, puisque l’entreprise apporte des moyens financiers.", correct: false },
                        { text: "D’une mise en relation, première phase de toute collaboration.", correct: false }
                    ],
                    feedbackOk: "« Si une partie se positionne en acheteuse uniquement, alors ce n’est pas de la collaboration. » Chacun doit apporter et attendre quelque chose.",
                    feedbackKo: "L’argent seul ne fait pas une collaboration : Rémi la distingue de la prestation, où le client achète des résultats."
                },
                {
                    objectif: "Raisonner sur les trois contraintes d’un projet",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Votre partenaire souhaite obtenir les résultats plus tôt que prévu. D’après Rémi, que faut-il faire ?",
                    options: [
                        { text: "Revoir les objectifs à la baisse ou les moyens à la hausse.", correct: true },
                        { text: "Garder objectifs et moyens : la motivation compensera.", correct: false },
                        { text: "Signer immédiatement le contrat pour figer le calendrier.", correct: false }
                    ],
                    feedbackOk: "Objectif, moyens, temporalité sont interdépendants : dimensionner le projet, c’est ajuster l’un quand on touche à l’autre.",
                    feedbackKo: "Rémi rappelle les trois contraintes interdépendantes : on ne raccourcit pas le délai sans toucher aux objectifs ou aux moyens."
                },
                {
                    objectif: "Protéger avant d’échanger",
                    bloom: "Appliquer",
                    mecanisme: "Application + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Lors d’un premier rendez-vous, un industriel vous interroge sur un résultat non encore protégé. Pourquoi Rémi et Nelly recommandent-ils d’attendre un accord de confidentialité ?",
                    options: [
                        { text: "Parce que même une communication orale constitue une divulgation, qui peut mettre en péril un dépôt d’invention.", correct: true },
                        { text: "Parce qu’un échange oral n’engage à rien, mais qu’un écrit pourrait être réutilisé.", correct: false },
                        { text: "Parce que l’accord de confidentialité transfère la propriété des résultats à l’établissement.", correct: false }
                    ],
                    feedbackOk: "L’accord, signé entre votre structure de valorisation et le partenaire, sécurise les échanges et limite le risque de vol de savoir-faire.",
                    feedbackKo: "Rémi est explicite : l’oral aussi divulgue et crée une antériorité. L’accord protège la confidentialité, il ne transfère pas la propriété."
                },
                {
                    objectif: "Comprendre le rôle des connaissances propres",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pourquoi Nelly conseille-t-elle de dresser l’état des lieux des connaissances propres de chaque partie avant la collaboration ?",
                    options: [
                        { text: "Pour éviter qu’elles soient assimilées aux résultats du projet.", correct: true },
                        { text: "Pour les mettre en copropriété dès la signature.", correct: false },
                        { text: "Pour pouvoir les publier librement pendant le projet.", correct: false },
                        { text: "Pour fixer d’emblée les modalités financières de l’exploitation.", correct: false }
                    ],
                    feedbackOk: "Cela suppose de les formaliser : enveloppe Soleau pour le savoir-faire, brevet pour les inventions, dépôt pour les logiciels.",
                    feedbackKo: "La copropriété concerne les résultats, et Nelly conseille de renvoyer les modalités financières à un contrat ultérieur."
                },
                {
                    objectif: "Analyser les clauses d’un contrat de collaboration",
                    bloom: "Analyser",
                    mecanisme: "Élaboration",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pourquoi Nelly préfère-t-elle renvoyer les modalités financières de l’exploitation à un contrat ultérieur ?",
                    options: [
                        { text: "Parce qu’il est impossible de connaître à l’avance la valeur et le potentiel des résultats.", correct: true },
                        { text: "Parce que les établissements publics n’ont pas le droit de percevoir de revenus.", correct: false },
                        { text: "Parce que la start-up obtient de toute façon l’exclusivité sur tous les domaines.", correct: false }
                    ],
                    feedbackOk: "Les projets collaboratifs comportent une part d’aléas. Le contrat de collaboration précise en revanche propriété, utilisation, publication et résiliation.",
                    feedbackKo: "Nelly parle d’un domaine d’exploitation exclusif à préciser, pas d’exclusivité totale ; la raison est l’incertitude sur la valeur des résultats."
                }
            ],
            memory: [
                { front: "Collaboration ou prestation ?", back: "Collaboration : chacun apporte, chacun attend. Prestation : le client achète des résultats." },
                { front: "Parler d’un résultat à l’oral, c’est sans risque ?", back: "Non : l’oral est une divulgation. Accord de confidentialité d’abord, via la structure de valorisation." },
                { front: "Objectif, moyens, temporalité ?", back: "Trois contraintes liées : résultats plus tôt = objectifs en baisse ou moyens en hausse." },
                { front: "Pourquoi formaliser ses connaissances propres ?", back: "Pour qu’elles ne soient pas assimilées aux résultats du projet (Soleau, brevet, dépôt logiciel)." },
                { front: "Que doit garantir le contrat côté public ?", back: "Le droit d’utiliser les résultats pour l’enseignement et la recherche ; des publications validées sans sacrifier leur qualité scientifique." }
            ]
        },

grain_t13_conclusion: {
            media: {
                when: "after-e",
                type: "list",
                title: "Synthèse du parcours",
                lead: "Monica résume le cycle de l’innovation en trois phases, qui ne s’enchaînent pas de façon strictement linéaire.",
                items: [
                    "Recherche et expérimentation — partir d’un problème réel, tester des hypothèses, accepter essais et erreurs, et se demander dès le départ : quel besoin, pour qui ?",
                    "Propulsion des résultats — évaluer le potentiel, mobiliser les spécialistes de la valorisation, de la PI, du transfert ou de l’entrepreneuriat, choisir une voie.",
                    "Mise au service du collectif — concevoir une solution adaptée aux usages, la produire, la diffuser et la faire adopter.",
                    "Les retours du terrain peuvent conduire à modifier la solution ou la stratégie : apprendre et s’adapter.",
                    "Et maintenant : quelle sera votre prochaine action pour faire avancer votre projet ?"
                ]
            },
            micro: [
                {
                    objectif: "Identifier le point de départ de l’entrepreneuriat selon les témoins",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Selon l’un des témoins, de quoi a-t-on d’abord besoin pour entreprendre ?",
                    options: [
                        { text: "D’un problème, d’une problématique de terrain : l’idée vient dans un second temps.", correct: true },
                        { text: "D’une idée révolutionnaire, protégée avant toute discussion.", correct: false },
                        { text: "D’un financement sécurisé avant de s’intéresser au terrain.", correct: false },
                        { text: "D’une certitude que le projet va marcher.", correct: false }
                    ],
                    feedbackOk: "Oui : on s’intéresse à une problématique terrain, et c’est ensuite qu’on développe l’idée. On peut donc s’intéresser à l’entrepreneuriat sans idée révolutionnaire.",
                    feedbackKo: "Le témoin inverse l’ordre attendu : pas besoin d’une idée au départ, mais d’un problème de terrain. L’idée vient dans un second temps."
                },
                {
                    objectif: "Analyser le conseil donné sur les échanges avec les entrepreneurs",
                    bloom: "Analyser",
                    mecanisme: "Élaboration + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Pourquoi un témoin conseille-t-il d’aller discuter avec des personnes qui ont pris le risque d’entreprendre ?",
                    options: [
                        { text: "Pour mesurer comment positionner son innovation et si elle vaut le coup de passer à une création d’entreprise.", correct: true },
                        { text: "Pour obtenir d’eux un financement dilutif dès le premier échange.", correct: false },
                        { text: "Pour éviter d’avoir à passer par les structures d’accompagnement.", correct: false }
                    ],
                    feedbackOk: "C’est là qu’on mesure le positionnement de l’innovation et l’intérêt d’une création. Et le témoin n’a essuyé aucun refus : des chefs de PME très occupés lui ont consacré des heures.",
                    feedbackKo: "Le témoin parle d’échanges d’expérience, pas d’argent ni de contourner l’accompagnement : il s’agit de positionner son innovation et de juger si une création vaut le coup."
                },
                {
                    objectif: "Repérer la vision de l’innovation défendue dans la chorale",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Une témoin trouve le mot « innovation » presque effrayant. Comment le redéfinit-elle ?",
                    options: [
                        { text: "Réfléchir à un progrès qu’on pourrait déclencher, fruit de travail, de réflexion, de collaboration et de petits pas.", correct: true },
                        { text: "Une rupture réservée à quelques chercheurs exceptionnels.", correct: false },
                        { text: "Un développement très complexe qui suppose d’abord de quitter la recherche.", correct: false }
                    ],
                    feedbackOk: "Pas besoin d’être « un surhomme ou une surfemme » : innover, c’est avancer par petits pas, en collaboration.",
                    feedbackKo: "Elle récuse justement l’idée de super-pouvoirs ou de complexité : innover, c’est réfléchir à un progrès, par petits pas et en collaboration."
                },
                {
                    objectif: "Comprendre pourquoi se former reste utile même sans créer",
                    bloom: "Comprendre",
                    mecanisme: "Élaboration + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Que répond un témoin à celui ou celle qui doute encore de se lancer ?",
                    options: [
                        { text: "Se former quand même : ce qu’on apprend sera bénéfique dans toute sa carrière, même sans monter d’entreprise.", correct: true },
                        { text: "Attendre d’être sûr que le projet marchera avant toute formation.", correct: false },
                        { text: "Ne se former que si l’on est certain de créer une start-up.", correct: false }
                    ],
                    feedbackOk: "« Même si vous avez des doutes, foncez quand même, formez-vous » : l’apprentissage sert quel que soit le futur métier.",
                    feedbackKo: "Le message est inverse : le doute n’empêche pas de se former, et la formation reste utile même si l’on n’entreprend pas."
                }
            ],
            quiz: [
                {
                    objectif: "Situer une situation dans les trois phases du cycle de l’innovation",
                    bloom: "Appliquer",
                    mecanisme: "Transfert + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Une technologie a été transférée à une entreprise, mais elle n’est pas encore utilisée par ses bénéficiaires. Selon Monica, quelle phase reste à accomplir ?",
                    options: [
                        { text: "La mise au service du collectif : concevoir une solution adaptée aux usages, la produire, la diffuser.", correct: true },
                        { text: "Aucune : le transfert garantit l’adoption.", correct: false },
                        { text: "La propulsion des résultats : évaluer à nouveau le potentiel scientifique.", correct: false },
                        { text: "La recherche et l’expérimentation : reprendre obligatoirement les manips depuis le début.", correct: false }
                    ],
                    feedbackOk: "« Le transfert ne suffit pas à garantir l’adoption. » Il faut encore tenir compte des usages et des contraintes, mobiliser partenaires et financeurs.",
                    feedbackKo: "Monica est explicite : le transfert ne garantit pas l’adoption. La troisième phase consiste à adapter la solution aux usages, l’organiser et la diffuser."
                },
                {
                    objectif: "Distinguer réussite technique et innovation",
                    bloom: "Analyser",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Dès la phase de recherche et d’expérimentation, quelle question Monica invite-t-elle à se poser ?",
                    options: [
                        { text: "À quel besoin concret cette solution pourrait-elle répondre, et pour qui ?", correct: true },
                        { text: "Quel brevet déposer avant toute expérimentation ?", correct: false },
                        { text: "Quelle levée de fonds viser pour le prototype ?", correct: false }
                    ],
                    feedbackOk: "Une avancée scientifique ne devient pas automatiquement une innovation parce qu’elle est techniquement réussie.",
                    feedbackKo: "La question posée dès le départ porte sur le besoin et les bénéficiaires : la réussite technique ne suffit pas à faire une innovation."
                },
                {
                    objectif: "Comprendre la non-linéarité du cycle",
                    bloom: "Analyser",
                    mecanisme: "Élaboration + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Des retours d’utilisateurs montrent que la solution ne convient pas à leur contexte. Que dit Monica de cette situation ?",
                    options: [
                        { text: "Le cycle n’est pas linéaire : ces retours peuvent conduire à modifier la solution, reprendre des expérimentations ou repenser la stratégie.", correct: true },
                        { text: "C’est le signe d’un échec : il faut abandonner le projet.", correct: false },
                        { text: "Il faut ignorer ces retours une fois le prototype réalisé.", correct: false }
                    ],
                    feedbackOk: "C’est cette capacité à apprendre et à s’adapter qui permet vraiment de progresser.",
                    feedbackKo: "Monica insiste : le cycle n’est pas une succession linéaire ; revenir en arrière grâce au terrain fait partie du progrès."
                },
                {
                    objectif: "Identifier le rôle des compétences complémentaires",
                    bloom: "Comprendre",
                    mecanisme: "Discrimination + feedback",
                    dispositif: "QCM",
                    fonction: "Formative",
                    question: "Dans la phase de propulsion des résultats, pourquoi les compétences complémentaires deviennent-elles essentielles ?",
                    options: [
                        { text: "Les spécialistes de la valorisation, de la PI, du transfert ou de l’entrepreneuriat aident à identifier les voies : collaboration, financement, transfert, start-up…", correct: true },
                        { text: "Parce que le chercheur doit désormais se retirer du projet.", correct: false },
                        { text: "Parce que seule la création d’une start-up permet d’exploiter un résultat.", correct: false }
                    ],
                    feedbackOk: "Plusieurs voies existent ; l’objectif est de préparer le passage entre le résultat scientifique et une solution développée et utilisée.",
                    feedbackKo: "Monica cite plusieurs voies (transfert, start-up, collaboration…), et ne dit pas que le chercheur se retire : ces compétences complètent la sienne."
                }
            ],
            memory: [
                { front: "Les trois phases du cycle (Monica) ?", back: "Recherche et expérimentation ; propulsion des résultats ; mise au service du collectif." },
                { front: "Une réussite technique suffit-elle ?", back: "Non. Dès le départ : à quel besoin concret, pour qui ?" },
                { front: "Le transfert garantit-il l’adoption ?", back: "Non. Il faut adapter aux usages, produire, diffuser, mobiliser partenaires et financeurs." },
                { front: "Le cycle est-il linéaire ?", back: "Non. Les retours du terrain peuvent faire modifier la solution ou la stratégie." },
                { front: "Pour entreprendre, d’abord une idée ?", back: "Non : un problème de terrain. Et on n’est pas seul : la « famille d’entrepreneurs » aide." }
            ]
        }
    };
})();
