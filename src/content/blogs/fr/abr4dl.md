---
title: "« LLMs Can't Jump » et le raisonnement abductif"
description: "Une réflexion sur le raisonnement abductif, l'expérience subjective et les raisons pour lesquelles les modèles de langage peuvent prolonger des explications existantes tout en peinant encore à réaliser de véritables sauts conceptuels scientifiques."
pubDate: 2026-07-29
category: "Notes de recherche"
tags: ["Raisonnement abductif", "LLM", "IA pour la science", "Découverte scientifique", "Philosophie de l'IA"]
image: /assets/blogs/abr4dl/ai-discovery.jpeg
---

Il y a quelques jours, je suis tombé sur l'article de Tom Zahavy intitulé [**LLMs Can't Jump**](https://philsci-archive.pitt.edu/28024/), et cela m'a immédiatement ramené à une série de notes que j'avais prises l'été dernier.

Je venais alors de terminer une biographie d'Einstein et je m'étais pris de passion pour une forme de raisonnement qui reçoit beaucoup moins d'attention que la déduction ou l'induction : le **raisonnement abductif**. J'avais commencé à retracer la manière dont l'abduction avait été mobilisée en apprentissage profond, avant de rassembler ces recherches dans une introduction intitulée *Abductive Reasoning in Deep Learning*.

Un an plus tard, la question qui m'intéresse n'est plus simplement de savoir comment ajouter un module abductif à un modèle. Elle est plus fondamentale :

> Si les modèles de langage savent rédiger des articles, démontrer des théorèmes et utiliser des outils, pourquoi risquent-ils malgré tout d'échouer à réaliser une véritable découverte scientifique ?

À mes yeux, « ne pas savoir sauter » ne signifie pas qu'un modèle est incapable d'avancer. Les LLM modernes excellent à se déplacer au sein d'un espace existant de langage et de concepts. Ce qui demeure difficile, c'est de transformer la représentation même du problème : proposer un cadre explicatif qui n'avait rien d'évident auparavant et qui peut même, au premier abord, paraître erroné.

C'est précisément ce type de saut que le raisonnement abductif cherche à décrire.

## Qu'est-ce que le raisonnement abductif ?

La déduction, l'induction et l'abduction partent d'informations différentes et poursuivent des objectifs distincts.

| Forme de raisonnement | Données de départ | Objectif |
| --- | --- | --- |
| Déduction | Une règle et un cas | Une conséquence nécessaire |
| Induction | Des cas répétés et leurs résultats | Une règle générale |
| Abduction | Une observation et des connaissances préalables | Une explication plausible |

La forme classique de l'abduction est simple. Nous observons un fait surprenant, `O`. Si une hypothèse `H` était vraie, alors `O` cesserait d'être surprenant. Nous considérons donc `H` comme une explication qui mérite d'être mise à l'épreuve.

Les mots essentiels ne sont pas *vrai* ni *prouvé*, mais **plausible** et **digne d'être testé**. L'abduction ne garantit pas la vérité. Une même observation peut s'accommoder de nombreuses hypothèses ; un bon processus abductif doit donc se prolonger par la prédiction, l'expérimentation et la tentative de réfutation.

![Une simple pomme qui tombe peut mener à des explications situées à des niveaux très différents.](/assets/blogs/abr4dl/history.jpeg)

## 1. Passé, présent et futur : le raisonnement doit-il être séquentiel ?

> La distinction entre le passé, le présent et le futur n'est qu'une illusion, aussi tenace soit-elle.
>
> - Albert Einstein, lettre à la famille de Michele Besso, 1955

On fait souvent porter à cette phrase un poids philosophique bien supérieur à ce que son contexte physique autorise. Pour ma part, il vaut mieux la considérer comme une ouverture pour la pensée plutôt que comme la preuve que le temps n'existe pas : **des preuves ultérieures peuvent-elles changer le sens d'un événement antérieur ?**

Nous décrivons souvent l'intelligence comme une chaîne orientée vers l'avant. Le passé fournit des conditions, le présent effectue un calcul et le futur en devient le résultat. Les probabilités conditionnelles sont fréquemment racontées de cette manière. La prédiction du jeton suivant suit cette même direction apparente : étant donné un préfixe, prédire la suite la plus probable, l'ajouter au contexte et avancer à nouveau.

La compréhension humaine ne fonctionne pas toujours ainsi.

Un élément de preuve ultérieur peut bouleverser complètement notre interprétation d'un événement passé. Une nouvelle expérience peut réorganiser un ancien souvenir. La mémoire n'est pas un enregistrement intact extrait d'un espace de stockage ; elle est reconstruite en fonction de notre état présent, de nos croyances et de nos intentions. La philosophie de l'histoire formule un constat voisin : chaque époque écrit une histoire qui révèle non seulement le passé, mais aussi les questions et les valeurs de l'époque qui l'écrit.

C'est ce que je retiens de la formule : **« La mémoire évolue en ayant le futur à l'esprit. »**

L'abduction n'est donc pas simplement une inférence jouée à rebours. Lorsqu'une nouvelle observation survient, elle demande quel récit du passé permet de rendre le présent cohérent. Les preuves futures participent à la construction du sens du passé ; le passé n'est plus un préfixe immuable.

C'est là que se creuse un premier écart entre prédiction du jeton suivant et compréhension. La prédiction prolonge une séquence. La compréhension doit parfois revenir sur la séquence et réviser ce dont il était question.

## 2. Le cerveau comme machine à abduction

> Le cerveau est une **machine à abduction**, cherchant sans cesse à prouver de manière abductive que les observables de son environnement **constituent une situation cohérente**.
>
> - [Jerry R. Hobbs, prix ACL 2013 pour l'ensemble de sa carrière](https://aclanthology.org/J13-4001/)

Cette affirmation vise directement l'explication.

Les êtres humains ne reçoivent pas passivement un monde déjà entièrement interprété. Nous organisons continuellement des fragments de sensations, de souvenirs et de connaissances préalables en situations qui ont du sens. Nous entendons un choc, remarquons qu'une tasse a disparu de la table et découvrons des éclats sur le sol. Nous en inférons que la tasse est tombée. L'inférence pourrait être fausse, mais elle transforme des observations jusque-là disjointes en un événement unique.

La recherche scientifique procède largement de la même manière. Les scientifiques reçoivent rarement un problème parfaitement spécifié muni d'une réponse connue. Ils font face à des observations qui ne forment pas encore une théorie.

### Galilée : de la chute des corps à une loi du mouvement

Les travaux de Galilée sur la chute des corps ont transformé une question vague — pourquoi les objets tombent-ils ? — en une question mesurable : comment la vitesse varie-t-elle au cours du temps ? Par l'idéalisation, l'expérience et la description mathématique, la chute libre a pu être modélisée, en l'absence de résistance de l'air, comme un mouvement approximativement uniformément accéléré.

![Galilée : des observations de la chute des corps au mouvement uniformément accéléré.](/assets/blogs/abr4dl/galileo.jpeg)

L'étape décisive ne consistait pas seulement à parvenir à `v = at`. Elle consistait à proposer un nouveau niveau d'explication dans lequel le mouvement naturel pouvait être décrit par des relations mathématiques entre le temps, la distance et la vitesse.

### Newton : d'une pomme sur Terre à la gravitation universelle

Newton a poussé l'interrogation plus loin. La même influence qui attire une pomme vers la Terre pouvait-elle aussi gouverner la Lune et les planètes ? L'histoire de la pomme comporte sans doute une part de légende, mais elle saisit un véritable saut conceptuel : la chute terrestre et le mouvement céleste se trouvaient réunis au sein d'un même cadre explicatif.

![Newton : d'une pomme qui tombe à la gravitation universelle.](/assets/blogs/abr4dl/newton.jpeg)

La force de l'hypothèse ne tenait pas au fait qu'elle reformulait ce qui avait déjà été observé. Elle rendait cohérents des phénomènes jusque-là séparés et engendrait de nouvelles prédictions susceptibles d'être testées.

### Einstein : de l'équivalence des masses à la géométrie de l'espace-temps

Einstein a pris au sérieux la remarquable équivalence entre masse inertielle et masse gravitationnelle, et l'a élevée au rang de principe d'équivalence. La gravité pouvait dès lors être repensée, non plus comme une simple force ordinaire agissant entre des corps, mais comme une expression de la géométrie de l'espace-temps.

![Einstein : du principe d'équivalence à la relativité générale.](/assets/blogs/abr4dl/einstein.jpeg)

La relativité générale n'a pas été obtenue en prolongeant mécaniquement la deuxième loi de Newton. Elle a exigé une nouvelle conception des relations entre force, mouvement, référentiels et géométrie. Une découverte de cette nature ne se contente pas d'ajouter le symbole suivant à une ancienne équation ; elle modifie jusqu'aux concepts mêmes qui ont vocation à figurer dans l'équation.

Un même grand phénomène — la chute — a reçu des explications situées à des niveaux très différents au fil de l'histoire des sciences. L'abduction préserve l'ouverture nécessaire pour passer de l'observation à l'hypothèse, puis revenir de l'hypothèse au monde.

## 3. Pourquoi l'abduction est un processus à forte entropie

Il n'existe pas de chemin explicatif unique d'une observation à l'autre. La théorie, le sens commun, l'analogie, l'imagination et même une intuition erronée peuvent tous engendrer des hypothèses candidates. En ce sens, **l'étape de génération d'hypothèses de l'abduction est à forte entropie** : elle doit préserver des alternatives au lieu de comprimer trop tôt l'incertitude en une réponse unique.

La science, toutefois, ne peut rester à forte entropie. Les hypothèses candidates doivent être soumises à un contrôle de cohérence, utilisées pour dériver des prédictions, testées expérimentalement et exposées à des contre-preuves. Un processus abductif complet comporte donc deux mouvements opposés :

1. **Divergence :** générer plusieurs explications pour une observation.
2. **Convergence :** utiliser de nouvelles preuves pour éliminer certaines explications et mettre à jour le modèle du monde actuel.

Les modèles de langage donnent facilement l'impression que l'explication est déjà achevée. Ils manient avec aisance des tournures telles que « non pas X, mais Y », « essentiellement » ou « en fin de compte », comprimant un problème ambigu en un récit assuré. Une faible entropie dans le langage n'est pas synonyme de certitude dans la connaissance, et ni l'une ni l'autre n'équivaut à une validation expérimentale.

Le problème ne saurait être réduit à la seule prédiction du jeton suivant. Un objectif prédictif peut apprendre de riches régularités et produire des combinaisons inattendues. La question plus profonde est de savoir ce qui se passe après qu'un modèle a proposé une hypothèse. Cherche-t-il activement des preuves susceptibles de la mettre en échec ? Est-il capable de concevoir une expérience permettant de départager des explications concurrentes ? Le retour du monde entraîne-t-il une révision durable de sa mémoire et de ses concepts ?

Sans ces étapes, une hypothèse risque de ne rester qu'un paragraphe plausible.

## 4. Expérience subjective : la perception comme hypothèse

> J'ai vécu l'« expérience subjective » d'éléphants roses flottant devant moi. Ces éléphants roses sont une hypothèse sur le monde extérieur — une hypothèse qui rend compte de mon état interne présent. La singularité de l'expérience subjective ne réside pas dans quelque substance mystérieuse, mais dans sa nature hypothétique.
>
> - [Geoffrey Hinton, conférence du prix Nobel 2024](https://www.nobelprize.org/prizes/physics/2024/hinton/lecture/)

Hinton décrit l'expérience subjective comme une hypothèse portant sur le monde extérieur. Nous ne recevons pas d'abord une réalité absolue, vierge de toute interprétation, sur laquelle nous raisonnerions ensuite. Ce que nous « voyons » contient déjà la tentative du cerveau d'expliquer les signaux sensoriels.

Les éléphants roses n'ont pas besoin d'exister dans le monde extérieur pour décrire néanmoins un état interne réel. La perception n'est donc pas une fenêtre transparente sur les faits. Elle est une interprétation abductive contrainte par les entrées sensorielles.

Cela aide à comprendre pourquoi la découverte scientifique ne peut s'opérer entièrement à l'intérieur du langage. Un modèle qui circule parmi des textes peut recombiner des explications que des humains ont déjà rédigées, mais il ne dispose pas nécessairement d'une boucle perception-action stable lui permettant de produire des observations véritablement nouvelles. Un modèle vision-langage commence peut-être à « voir quelque chose », mais un flux de caméra ne suffit pas à constituer une expérience subjective ni une découverte scientifique. Les questions centrales sont de savoir si un système peut :

- distinguer une observation de son interprétation ;
- reconnaître qu'une explication existante ne rend pas compte d'une anomalie ;
- générer des hypothèses véritablement concurrentes ;
- agir pour obtenir de nouvelles preuves ;
- réviser sa mémoire et son modèle du monde lorsque les preuves contredisent ses attentes.

L'ancrage dans le réel ne consiste pas simplement à greffer un capteur supplémentaire à un modèle de langage. Il signifie mettre les hypothèses du modèle au contact d'un monde extérieur libre de leur donner tort.

## 5. Pourquoi un LLM ne sait-il pas « sauter » ?

![Curiosité, imagination et créativité : des pommes qui tombent à la relativité générale.](/assets/blogs/abr4dl/curiosity.jpeg)

Les LLM savent assurément générer des phrases nouvelles, et ils peuvent combiner des idées d'une manière qui n'est jamais apparue mot pour mot dans leurs données d'entraînement. « Ne pas savoir sauter » ne doit donc pas être interprété comme l'affirmation que les modèles ne feraient que copier.

Une interprétation plus précise consiste à dire que les LLM actuels sont fortement optimisés pour **se déplacer au sein d'une représentation existante**, mais ne sont pas optimisés au même degré pour **reconstruire la représentation elle-même**. Un modèle peut produire dix explications sans avoir à supporter les conséquences lorsque l'une d'elles échoue. Il peut simuler le doute sans entretenir un modèle du monde qui demeure troublé par une anomalie non résolue.

Un saut scientifique implique au moins quatre opérations :

1. Remarquer une anomalie que la théorie en vigueur ne parvient pas à expliquer facilement.
2. Proposer une hypothèse qui modifie la structure même du problème.
3. Dériver une prédiction qui distingue la nouvelle explication de ses concurrentes.
4. Laisser la réalité décider quelle explication survit.

Les modèles de langage sont déjà devenus de puissants assistants pour la deuxième opération et peuvent contribuer à la troisième. La première exige un contact actif et durable avec le monde. La quatrième requiert des expériences, des outils, une mémoire et une boucle de rétroaction fiable. Sans ces deux extrémités, un modèle reste plus proche d'un générateur d'explications extraordinairement érudit que d'un découvreur scientifique indépendant.

## 6. Le raisonnement abductif en apprentissage profond

L'abduction n'est pas seulement un sujet philosophique. Elle peut devenir une étape de calcul explicite au sein d'un système d'apprentissage profond. Au lieu de prédire uniquement une étiquette, un modèle recherche des hypothèses latentes qui expliquent conjointement ses données, ses contraintes et ses connaissances préalables.

Une formulation représentative est le [cadre d'apprentissage abductif](https://doi.org/10.1007/s11432-018-9801-4) de Zhou, qui relie l'apprentissage automatique au raisonnement logique : un modèle d'apprentissage assure la perception à partir des données, tandis que l'abduction logique révise les interprétations candidates à la lumière des connaissances du domaine. Les deux composantes progressent grâce à leurs désaccords plutôt que d'opérer comme des étapes isolées.

Plusieurs axes de recherche s'inscrivent naturellement dans cette perspective :

- **Supervision faible et révision d'étiquettes :** inférer des étiquettes latentes qui concilient au mieux des observations bruitées et des règles du domaine.
- **Apprentissage neuro-symbolique :** utiliser des modèles neuronaux pour la perception et des systèmes symboliques pour générer et tester des explications, en laissant les contraintes et les erreurs mettre à jour les deux composantes.
- **Diagnostic d'anomalies et de pannes :** inférer des causes possibles à partir de symptômes observés et choisir des tests supplémentaires permettant de les départager.
- **Découverte causale et scientifique :** proposer des mécanismes candidats à partir d'observations corrélées, puis les évaluer par des interventions ou des expériences.
- **Vision et intelligence incarnée :** inférer les états d'une scène, les intentions et des événements non observés à partir de vues incomplètes, puis agir pour recueillir des preuves.
- **Planification d'agents :** lorsqu'une action échoue, inférer la cause de son échec et réviser le modèle de la tâche plutôt que de simplement échantillonner une autre action.

Ces directions partagent un même basculement. L'apprentissage n'est plus seulement une application de `x -> y` ; il devient aussi la recherche d'une hypothèse `H` sous laquelle les observations, les connaissances antérieures et les preuves ultérieures forment l'ensemble le plus cohérent.

La cohérence, cependant, n'est toujours pas la vérité. Un système abductif puissant peut produire une hallucination sophistiquée. L'abduction doit donc être arrimée à la prédiction contrefactuelle, à l'expérimentation active, à l'intervention causale et à une incertitude calibrée. Autrement, nous n'aurions fait que rebaptiser la capacité d'un modèle de langage à rationaliser.

## De la réponse à la découverte

![Une IA pourrait-elle redécouvrir la relativité générale à partir d'une pomme qui tombe ?](/assets/blogs/abr4dl/ai-discovery.jpeg)

Galilée, Newton et Einstein ne sont pas parvenus à la relativité générale en prédisant un mot supplémentaire après l'autre. Entre eux se sont succédé des transformations répétées de l'observation, du langage mathématique et du cadre explicatif.

C'est ce qui rend le raisonnement abductif si fascinant à mes yeux. Il autorise l'apparition d'une explication non prouvée — et peut-être fausse — avant d'exiger que cette explication retourne devant le monde pour y être jugée. Une grande part de la civilisation humaine s'est construite sur cette incertitude disciplinée.

Une IA future capable de participer à la découverte scientifique aura donc peut-être besoin de bien davantage qu'une fenêtre de contexte plus longue, un plus grand nombre de paramètres ou une chaîne de pensée plus fluide. Il lui faudra une boucle :

> **Observer une anomalie, générer des hypothèses, dériver des prédictions, mener des expériences, accepter la réfutation et réécrire sa mémoire.**

La prédiction du jeton suivant peut être une composante importante de cette boucle, mais elle n'est pas la boucle elle-même.

Le véritable saut commencera peut-être lorsqu'un modèle cessera de se demander uniquement : « Quel est l'énoncé suivant le plus probable ? » pour commencer à se demander : **Et si la manière dont nous expliquons le monde depuis toujours était elle-même erronée ?**

## Références

1. Zahavy, Tom. ["LLMs Can't Jump."](https://philsci-archive.pitt.edu/28024/) PhilSci-Archive, 2026.
2. Douven, Igor. ["Abduction."](https://plato.stanford.edu/entries/abduction/) *The Stanford Encyclopedia of Philosophy*, 2021.
3. Harman, Gilbert H. ["The Inference to the Best Explanation."](https://doi.org/10.2307/2183532) *The Philosophical Review*, 74(1), 1965, p. 88-95.
4. Hobbs, Jerry R. ["ACL Lifetime Achievement Award: Influences and Inferences."](https://aclanthology.org/J13-4001/) *Computational Linguistics*, 39(4), 2013, p. 781-798.
5. Zhou, Zhi-Hua. ["Abductive Learning: Towards Bridging Machine Learning and Logical Reasoning."](https://doi.org/10.1007/s11432-018-9801-4) *Science China Information Sciences*, 62, 2019.
6. Einstein, Albert. Lettre à la famille de Michele Besso, 21 mars 1955. Voir les archives [Digital Einstein Papers](https://einsteinpapers.press.princeton.edu/).
7. Hinton, Geoffrey. ["Boltzmann Machines."](https://www.nobelprize.org/prizes/physics/2024/hinton/lecture/) Conférence Nobel, 8 décembre 2024.
