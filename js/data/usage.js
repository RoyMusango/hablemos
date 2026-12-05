// Usage des mots : un exemple en contexte et un conseil d'emploi, pour les mots où la construction compte.
// Format d'une ligne : "mot exact de vocab.js | phrase d'exemple | traduction | conseil (facultatif)".
// Dans la phrase, le mot travaillé est entre *astérisques*, dans la forme exacte de la phrase :
// c'est ce passage que l'exercice « Phrases à compléter » efface. Sans astérisques, la phrase sert d'exemple seulement.
// Pour les autres mots, la fiche se complète avec l'IA et reste ensuite enregistrée.
(function (global) {
  const USAGE = {};
  const add = (theme, block) => {
    for (const line of block.split('\n')) {
      if (!line.trim()) continue;
      const [tl, ex, fr, note] = line.split('|').map(s => (s || '').trim());
      USAGE[theme + ':' + tl] = { ex, fr, note: note || '' };
    }
  };

  add('tfe', `
el TFM / el TFG | Este semestre escribo *el TFM* sobre la IA en la banca. | Ce semestre, j’écris mon mémoire sur l’IA dans la banque. | TFG : trabajo de fin de grado (bachelier) ; TFM : trabajo de fin de máster. On dit « hacer » ou « escribir el TFM ».
el tutor | *Mi tutor* me ha pedido una nueva versión del capítulo. | Mon encadrant m’a demandé une nouvelle version du chapitre. | À l’université, « el tutor » encadre ton travail. « El director de tesis » sert surtout pour un doctorat.
el cotutor | Mi *cotutor* trabaja en el departamento de finanzas. | Mon co-encadrant travaille au département de finance.
la reunión | El lunes tengo *una reunión* con el equipo del proyecto. | Lundi, j’ai une réunion avec l’équipe du projet. | « Tener una reunión con alguien ». Faux ami : « una entrevista » est un entretien (d’embauche, de presse), pas un rendez-vous de travail.
quedar con el tutor | El jueves *quedo con* mi tutor para revisar el capítulo dos. | Jeudi, j’ai rendez-vous avec mon encadrant pour relire le chapitre deux. | « Quedar con alguien » : se voir, avoir rendez-vous avec quelqu’un ; courant sans être familier. Plus formel : « tener una reunión con ». « Una entrevista » serait un entretien d’embauche.
el laboratorio | Paso las mañanas en *el laboratorio* de datos. | Je passe mes matinées au laboratoire de données. | Entre étudiants, on dit souvent « el labo ».
el despacho | Te espero en *el despacho* de mi tutor, en la tercera planta. | Je t’attends dans le bureau de mon encadrant, au troisième étage. | « El despacho » est la pièce (le bureau d’un professeur). Le meuble se dit « el escritorio » ; « la oficina » est un lieu de travail, une agence.
la investigación | Hice unas prácticas de *investigación* sobre un RAG soberano. | J’ai fait un stage de recherche sur un RAG souverain. | « La investigación » est la recherche scientifique (ou une enquête). Une recherche sur Internet se dit « una búsqueda ».
el objetivo | *El objetivo* de mi trabajo es reducir el riesgo de crédito. | L’objectif de mon travail est de réduire le risque de crédit.
la hipótesis | Nuestra *hipótesis* es que el modelo funciona mejor con datos propios. | Notre hypothèse est que le modèle fonctionne mieux avec des données propres. | Invariable au pluriel : « las hipótesis ».
los resultados | *Los resultados* son mejores de lo esperado. | Les résultats sont meilleurs que prévu.
los datos | *Los datos* de los clientes no pueden salir del banco. | Les données des clients ne peuvent pas sortir de la banque. | Masculin : « los datos son fiables ». « Un dato » : une donnée, une information chiffrée.
la bibliografía | Tengo que completar *la bibliografía* antes del viernes. | Je dois compléter la bibliographie avant vendredi.
el borrador | Te envío *el borrador* del segundo capítulo. | Je t’envoie le brouillon du deuxième chapitre. | « El borrador » est aussi la gomme ou l’éponge du tableau (de « borrar », effacer).
el plazo | *El plazo* de entrega termina el 15 de junio. | La date limite de remise est le 15 juin. | « Dentro del plazo » : dans les délais ; « fuera de plazo » : hors délai.
entregar | Tengo que *entregar* el TFM en junio. | Je dois rendre mon mémoire en juin. | « Entregar un trabajo » : le remettre. Pour la présentation orale, on dit « presentar » ou « defender ».
la defensa | *La defensa* será en julio, delante de un tribunal de tres profesores. | La soutenance aura lieu en juillet, devant un jury de trois professeurs. | Le jury se dit « el tribunal ». « Defender el TFM » : soutenir son mémoire.
corregir | Mi tutor ha *corregido* la introducción. | Mon encadrant a corrigé l’introduction. | « Corregir » : signaler et rectifier les fautes. « Revisar » : relire pour vérifier.
el comentario | Gracias por tus *comentarios* sobre el capítulo. | Merci pour tes commentaires sur le chapitre. | Pour un retour sur un travail, on entend aussi « las observaciones » ou « el feedback ».
avanzar | Esta semana he *avanzado* mucho con el código. | Cette semaine, j’ai beaucoup avancé dans le code. | « Avanzar con » ou « en algo » : avancer dans quelque chose.
estar atascado | *Estoy atascado* con la evaluación del modelo. | Je suis bloqué sur l’évaluation du modèle. | Avec « estar », car c’est un état passager. S’accorde : « estoy atascada ».
¿Podemos quedar para hablar de...? | ¿Podemos quedar para hablar de los resultados? | Peut-on se voir pour parler des résultats ? | Avec un encadrant que tu vouvoies, adoucis : « ¿Podríamos quedar para…? ».
Le escribo para... | Estimado profesor: *le escribo para* pedirle una cita. | Monsieur le professeur, je vous écris pour vous demander un rendez-vous. | « Le » = vous (usted). À un camarade : « te escribo para… ».
Quería preguntarle... | *Quería preguntarle* si podemos cambiar la fecha. | Je voulais vous demander si nous pouvons changer la date. | L’imparfait « quería » adoucit la demande, comme en français.
¿Le parece bien...? | *¿Le parece bien* el martes a las once? | Mardi à onze heures, cela vous convient ? | Avec usted. Entre étudiants : « ¿Te parece bien…? ».
la beca | Tengo *una beca* Erasmus de cinco meses. | J’ai une bourse Erasmus de cinq mois. | Faux ami : « la bolsa » n’est pas une bourse d’études (c’est un sac, ou la Bourse).
la matrícula | *La matrícula* se hace en línea antes de septiembre. | L’inscription se fait en ligne avant septembre. | « Matricularse » : s’inscrire à l’université. « La matrícula » est aussi la plaque d’immatriculation.
el acuerdo de estudios | Mi coordinadora tiene que firmar *el acuerdo de estudios*. | Ma coordinatrice doit signer le learning agreement.
la asignatura | Este cuatrimestre tengo cuatro *asignaturas*. | Ce semestre, j’ai quatre cours. | « La asignatura » : la matière inscrite au programme ; « la clase » : la séance. Le semestre : « el cuatrimestre ».
el horario | ¿Sabes *el horario* de la biblioteca? | Tu connais les horaires de la bibliothèque ? | Singulier en espagnol : « el horario » = les horaires.
`);

  add('verbos', `
ser | Mi tutor *es* muy exigente, pero simpático. | Mon encadrant est très exigeant, mais sympathique. | « Ser » : identité, caractère, origine, métier, heure. Pour un état passager ou un lieu : « estar ».
estar | Hoy mi tutor *está* de mal humor. | Aujourd’hui, mon encadrant est de mauvaise humeur. | « Estar » : état passager, lieu (« está en Barcelona »), résultat (« la cena está lista »).
haber (hay) | En mi barrio *hay* tres bares de culés. | Dans mon quartier, il y a trois bars de supporters du Barça. | « Hay » est invariable : « hay un bar », « hay tres bares ». Pour situer une chose précise : « el bar está en la esquina ».
tener que | Mañana *tengo que* entregar el borrador. | Demain, je dois rendre le brouillon. | Obligation personnelle. « Hay que » : obligation générale, sans sujet.
hay que | Para entrar en el estadio *hay que* llevar la entrada en el móvil. | Pour entrer au stade, il faut avoir son billet sur le téléphone. | Toujours « hay que » + infinitif, sans sujet.
volver | *Vuelvo* a Bélgica en julio. | Je rentre en Belgique en juillet. | « Volver a » + infinitif : refaire (« vuelvo a leer el artículo », je relis l’article).
quedarse | Este fin de semana *me quedo* en casa para trabajar. | Ce week-end, je reste à la maison pour travailler. | Pronominal pour « rester ». Sans pronom, « quedar » veut dire se donner rendez-vous, ou rester en quantité (« quedan dos días »).
saber | No *sé* si el modelo es fiable. | Je ne sais pas si le modèle est fiable. | « Saber » : un fait, une compétence (« sé programar »). « Conocer » : une personne, un lieu.
conocer | Todavía no *conozco* a mi cotutor. | Je ne connais pas encore mon co-encadrant. | Devant une personne, ajoute « a » : « conozco a Marta ».
pensar | *Pienso* que el RAG es la mejor solución. | Je pense que le RAG est la meilleure solution. | « Pensar en algo » : penser à quelque chose. « Pensar » + infinitif : avoir l’intention de (« pienso ir »).
contar | Te *cuento* lo que pasó en la reunión. | Je te raconte ce qui s’est passé à la réunion. | Deux sens : raconter et compter. « Contar con alguien » : compter sur quelqu’un.
preguntar | Voy a *preguntar* al tutor si puedo cambiar el título. | Je vais demander à mon encadrant si je peux changer le titre. | « Preguntar » : poser une question. Pour demander un objet ou un service : « pedir ».
pedir | Voy a *pedir* una cita a la coordinadora. | Je vais demander un rendez-vous à la coordinatrice. | « Pedir algo a alguien » : demander quelque chose. Au restaurant : commander.
enseñar | ¿Me *enseñas* los resultados? | Tu me montres les résultats ? | Deux sens : enseigner et montrer.
ver | Anoche *vi* el partido en un bar. | Hier soir, j’ai regardé le match dans un bar. | « Ver » : voir, regarder un match ou un film. « Mirar » : diriger son regard (« mira la gráfica »).
esperar | *Espero* que el tutor esté de acuerdo. | J’espère que mon encadrant sera d’accord. | Trois sens : attendre, espérer, s’attendre à. « Esperar que » est suivi du subjonctif.
intentar | *Intento* hablar solo en español con mis compañeros. | J’essaie de parler seulement espagnol avec mes camarades. | « Intentar » + infinitif, sans préposition (jamais « intentar de »). Avec préposition : « tratar de ».
olvidar | *He olvidado* la contraseña del portátil. | J’ai oublié le mot de passe de l’ordinateur. | Trois tournures : « olvidar algo », « olvidarse de algo », et « se me ha olvidado » (oubli involontaire, très courant).
recordar | ¿Me *recuerdas* tu nombre? | Tu me rappelles ton prénom ? | « Recordar algo » ou « acordarse de algo » : se souvenir de. « Recordar algo a alguien » : le rappeler.
dejar | ¿Me *dejas* tu cargador? | Tu me prêtes ton chargeur ? | « Dejar » : laisser, prêter. « Dejar de » + infinitif : arrêter de (« dejé de fumar »).
llevar | *Llevo* tres meses en Barcelona. | Je suis à Barcelone depuis trois mois. | En plus de porter et emmener : « llevar » + durée indique depuis combien de temps.
traer | ¿Puedes *traer* tu portátil a la reunión? | Tu peux apporter ton ordinateur à la réunion ? | « Traer » : vers l’endroit où se trouve celui qui parle. « Llevar » : vers un autre endroit.
costar | ¿Cuánto *cuesta* el abono de transporte? | Combien coûte l’abonnement de transport ? | Diphtongue : « cuesta », « cuestan ».
jugar | Los sábados *juego* al fútbol con unos compañeros. | Le samedi, je joue au foot avec des camarades. | « Jugar al » + sport. Pour un instrument : « tocar » (« tocar la guitarra »).
tocar | Mi compañero de piso *toca* la guitarra. | Mon colocataire joue de la guitare. | Aussi : « te toca » = c’est ton tour.
pasarlo bien | Anoche *lo pasamos* muy bien en la peña. | Hier soir, on s’est très bien amusés à la penya. | « Pasarlo bien / mal » : passer un bon / mauvais moment. Le « lo » ne change pas.
disfrutar | *Disfruta* de tu Erasmus. | Profite de ton Erasmus. | « Disfrutar de algo » : profiter de, apprécier quelque chose.
necesitar | *Necesito* un certificado de la universidad. | J’ai besoin d’une attestation de l’université. | Sans préposition : « necesito algo ». Plus familier : « me hace falta ».
gustar | Me *gustan* mucho los partidos en el Camp Nou. | J’aime beaucoup les matchs au Camp Nou. | « Gustar » s’accorde avec ce qui plaît : « me gusta el fútbol », « me gustan los partidos ».
seguir | *Sigo* trabajando en el capítulo tres. | Je continue à travailler sur le chapitre trois. | « Seguir » + gérondif : continuer à faire. Aussi : suivre (« sigo al Barça »).
terminar | Ya *he terminado* la introducción. | J’ai déjà fini l’introduction. | « Terminar de » + infinitif : finir de. Synonyme courant : « acabar ».
llegar | *Llegué* tarde a la reunión por culpa del metro. | Je suis arrivé en retard à la réunion à cause du métro. | « Llegar a » un lieu : « llegar a Barcelona ».
salir | ¿*Salimos* esta noche? | On sort ce soir ? | « Salir de » : sortir de, partir de. « Salir con alguien » : sortir avec quelqu’un.
entender | No *entiendo* esta parte del código. | Je ne comprends pas cette partie du code. | Diphtongue : « entiendo », « entiendes », « entiende ».
empezar | Las clases *empiezan* a las nueve. | Les cours commencent à neuf heures. | « Empezar a » + infinitif : commencer à.
sentirse | *Me siento* un poco cansado después del viaje. | Je me sens un peu fatigué après le voyage. | Pronominal, suivi d’un adjectif accordé : « me siento cansada ».
`);

  add('conectores', `
porque | Estudio español *porque* quiero hablar con mi tutor. | J’étudie l’espagnol parce que je veux parler avec mon encadrant. | Pour répondre : « porque », en un mot. La question « ¿por qué? » s’écrit en deux mots, avec accent. En début de phrase, préfère « como » (« como llovía, me quedé »).
por eso | Mañana hay partido; *por eso* termino pronto. | Demain, il y a match ; c’est pour ça que je finis tôt.
entonces | *Entonces*, ¿quedamos el lunes? | Alors, on se voit lundi ?
además | El piso es barato y, *además*, está cerca de la universidad. | L’appartement est bon marché et, en plus, il est près de l’université.
tampoco | A Marta no le gusta el café, y a mí *tampoco*. | Marta n’aime pas le café, et moi non plus. | Après une phrase négative : « yo tampoco » (moi non plus). Après une phrase positive : « yo también ».
aunque | *Aunque* estoy cansado, voy al entrenamiento. | Bien que je sois fatigué, je vais à l’entraînement. | Avec l’indicatif pour un fait réel ; avec le subjonctif pour une hypothèse (« aunque llueva, iré »).
mientras | Escucho pódcasts *mientras* cocino. | J’écoute des podcasts pendant que je cuisine.
cuando | *Cuando* llegue a Barcelona, te llamo. | Quand j’arriverai à Barcelone, je t’appelle. | Pour le futur, « cuando » + subjonctif présent (« cuando llegue »), jamais le futur.
luego | Primero leo el artículo y *luego* te escribo. | D’abord je lis l’article, et ensuite je t’écris.
al final | *Al final* ganamos el partido en el último minuto. | Finalement, on a gagné le match à la dernière minute. | « Al final » : à la fin, finalement. « Por fin » : enfin, avec soulagement après une attente.
de repente | Estábamos en clase y *de repente* se fue la luz. | Nous étions en cours et soudain le courant a été coupé. | Souvent avec l’indefinido, pour l’action qui interrompt une scène décrite à l’imperfecto.
sin embargo | El modelo es preciso; *sin embargo*, es lento. | Le modèle est précis ; cependant, il est lent. | Plus écrit que « pero ». Se place entre virgules ou après un point-virgule.
en mi opinión | *En mi opinión*, el modelo necesita más datos. | À mon avis, le modèle a besoin de plus de données.
la verdad es que | *La verdad es que* Barcelona me encanta. | À vrai dire, j’adore Barcelone. | Très fréquent à l’oral pour donner un avis sincère, sans idée d’aveu.
bueno | *Bueno*, empecemos la reunión. | Bon, commençons la réunion.
vale | ¿Quedamos a las ocho? *Vale*, perfecto. | On se retrouve à huit heures ? D’accord, parfait. | Typique d’Espagne, à l’oral. Dans un courriel formel : « de acuerdo ».
`);

  add('marcadores', `
ya | *Ya* he terminado el primer capítulo. | J’ai déjà fini le premier chapitre. | Souvent avec le pretérito perfecto. « Ya no » : ne… plus (« ya no vivo en Bruselas »).
todavía no | *Todavía no* he hablado con mi tutor. | Je n’ai pas encore parlé à mon encadrant.
alguna vez | ¿Has estado *alguna vez* en el Camp Nou? | Tu es déjà allé au Camp Nou ? | Pour demander une expérience de vie : « ¿has… alguna vez? ».
hace dos años | Empecé la carrera *hace dos años*. | J’ai commencé mes études il y a deux ans. | « Hace » + durée : il y a. Pour une durée qui continue : « desde hace dos años ».
de niño | *De niño* jugaba al fútbol todos los días. | Enfant, je jouais au foot tous les jours. | Appelle l’imperfecto, le temps des habitudes passées.
a menudo | Voy *a menudo* a la biblioteca. | Je vais souvent à la bibliothèque.
dentro de una semana | *Dentro de una semana* tengo la defensa. | Dans une semaine, j’ai ma soutenance. | « Dentro de » : délai avant un moment futur. « En una semana » veut plutôt dire « en l’espace d’une semaine ».
el finde | ¿Qué haces *el finde*? | Tu fais quoi ce week-end ? | Familier. À l’écrit formel : « el fin de semana ».
el año que viene | *El año que viene* quiero trabajar en un banco. | L’année prochaine, je veux travailler dans une banque.
`);

  add('soutenu', `
por consiguiente | Los datos no salen del banco; *por consiguiente*, el sistema cumple la normativa. | Les données ne sortent pas de la banque ; par conséquent, le système respecte la réglementation.
asimismo | *Asimismo*, el modelo reduce los costes. | De même, le modèle réduit les coûts. | Écrit soutenu, en début de phrase, pour ajouter un argument.
en cuanto a | *En cuanto a* los resultados, son prometedores. | En ce qui concerne les résultats, ils sont prometteurs.
cabe destacar que | *Cabe destacar que* el sistema funciona sin conexión a internet. | Il convient de souligner que le système fonctionne sans connexion à Internet.
llevar a cabo | *Llevamos a cabo* las pruebas en un servidor del banco. | Nous avons mené les tests sur un serveur de la banque. | Se conjugue comme « llevar » : « llevé a cabo », « se llevó a cabo ». Très fréquent dans un mémoire.
señalar | Como *señala* el informe, el riesgo ha aumentado. | Comme le souligne le rapport, le risque a augmenté.
plantear | Este enfoque *plantea* un problema de privacidad. | Cette approche pose un problème de confidentialité. | « Plantear un problema, una pregunta » : poser. Ne dis pas « poner un problema ».
abordar | En el capítulo tres *abordo* la evaluación del sistema. | Dans le chapitre trois, j’aborde l’évaluation du système.
lograr | *Logramos* reducir el tiempo de respuesta a dos segundos. | Nous sommes parvenus à réduire le temps de réponse à deux secondes. | « Lograr » + infinitif, sans préposition. Synonyme courant : « conseguir ».
proporcionar | El banco nos *proporcionó* datos anonimizados. | La banque nous a fourni des données anonymisées.
disponer de | La universidad *dispone de* un clúster de GPU. | L’université dispose d’un cluster de GPU.
suponer | Este cambio *supone* un ahorro importante. | Ce changement représente une économie importante. | Deux sens : supposer, et représenter ou impliquer (« supone un riesgo »).
conllevar | La migración a la nube *conlleva* riesgos legales. | La migration vers le cloud entraîne des risques juridiques.
adecuado | Este método no es *adecuado* para datos sensibles. | Cette méthode n’est pas adaptée aux données sensibles. | « Adecuado para » : adapté à. S’accorde : « una solución adecuada ».
fiable | Necesitamos un modelo más *fiable*. | Nous avons besoin d’un modèle plus fiable.
a fin de | Anonimizamos los datos *a fin de* proteger a los clientes. | Nous anonymisons les données afin de protéger les clients. | Suivi d’un infinitif, ou de « que » + subjonctif.
debido a | El retraso se produjo *debido a* un error en los datos. | Le retard s’est produit en raison d’une erreur dans les données. | Suivi d’un nom. Devant un verbe conjugué : « debido a que ».
a pesar de | *A pesar de* la lluvia, fuimos al estadio. | Malgré la pluie, nous sommes allés au stade. | Suivi d’un nom ou d’un infinitif. Devant un verbe conjugué : « a pesar de que ».
dado que | *Dado que* los datos son sensibles, el modelo se ejecuta en local. | Étant donné que les données sont sensibles, le modèle tourne en local.
en definitiva | *En definitiva*, el RAG soberano es viable para la banca. | En définitive, le RAG souverain est viable pour la banque.
le agradecería que... | *Le agradecería que* revisara el capítulo antes del lunes. | Je vous serais reconnaissant de relire le chapitre avant lundi. | Suivi du subjonctif imparfait (« revisara », « pudiera »). Formule très polie pour un courriel.
quedo a su disposición | *Quedo a su disposición* para cualquier duda. | Je reste à votre disposition pour toute question.
`);

  add('supervivencia', `
¿Cómo se dice ... en español? | ¿Cómo se dice « mémoire » en español? | Comment dit-on « mémoire » en espagnol ? | « Se dice » : on dit. Même tournure : « ¿cómo se escribe? », « ¿cómo se pronuncia? ».
O sea... | Es un sistema soberano, *o sea*, los datos no salen del banco. | C’est un système souverain, c’est-à-dire que les données ne sortent pas de la banque. | Très courant à l’oral pour reformuler. À l’écrit : « es decir ».
Perdona, me he equivocado | Perdona, me he equivocado: quería decir el martes. | Pardon, je me suis trompé : je voulais dire mardi. | « Equivocarse » : se tromper. Avec usted : « perdone ».
`);

  add('comodin', `
la gente | *La gente* aquí es muy simpática. | Les gens ici sont très sympathiques. | Singulier en espagnol : « la gente es », jamais « la gente son ».
quedar | ¿A qué hora *quedamos*? | On se retrouve à quelle heure ? | Sans pronom : se donner rendez-vous (« quedamos a las ocho »), rester (« quedan dos días »), aller bien (« te queda bien »). « Quedarse » : rester quelque part.
pasar | ¿Qué te *pasa*? | Qu’est-ce qui t’arrive ? | « ¿Qué pasa? » : que se passe-t-il ? « Pasar por » : passer par. « Pasar tiempo » : passer du temps.
coger | *Cojo* el metro para ir a la universidad. | Je prends le métro pour aller à l’université. | Neutre en Espagne. En Amérique latine, il est vulgaire : on y dit « tomar ».
servir para | Esta herramienta *sirve para* detectar fraudes. | Cet outil sert à détecter les fraudes.
demasiado | Hay *demasiados* datos para mi portátil. | Il y a trop de données pour mon ordinateur. | Devant un nom, il s’accorde (« demasiada gente »). Devant un adjectif ou un verbe, il ne change pas.
`);

  add('banca', `
el préstamo | El banco me ha concedido *un préstamo* para el máster. | La banque m’a accordé un prêt pour le master. | « Conceder un préstamo » : l’accorder ; « pedir » ou « solicitar un préstamo » : le demander.
la hipoteca | Muchos jóvenes no pueden pagar *una hipoteca*. | Beaucoup de jeunes ne peuvent pas payer un prêt immobilier.
el tipo de interés | El BCE ha subido *los tipos de interés*. | La BCE a relevé les taux d’intérêt. | En Espagne : « el tipo de interés ». « La tasa de interés » est plus latino-américain.
invertir | Quiero *invertir* parte de mis ahorros en bolsa. | Je veux investir une partie de mon épargne en bourse. | « Invertir en algo ». Irrégulier : « invierto », « invirtió ».
la morosidad | *La morosidad* ha bajado este trimestre. | Le taux d’impayés a baissé ce trimestre.
el beneficio | El banco ha tenido *beneficios* récord. | La banque a fait des bénéfices records. | Aussi : un avantage (« los beneficios del modelo »).
la bolsa | *La bolsa* ha caído un dos por ciento. | La Bourse a chuté de deux pour cent. | Aussi : le sac (« una bolsa de plástico »). La bourse d’études se dit « la beca ».
el cumplimiento normativo | *El cumplimiento normativo* es clave en un banco. | La conformité est essentielle dans une banque.
la puntuación crediticia | El modelo calcula *la puntuación crediticia* de cada cliente. | Le modèle calcule le score de crédit de chaque client.
la comisión | Este banco no cobra *comisiones* por las transferencias. | Cette banque ne prend pas de frais sur les virements. | « Cobrar una comisión » : prélever des frais.
los datos sensibles | *Los datos sensibles* no pueden salir de la infraestructura del banco. | Les données sensibles ne peuvent pas sortir de l’infrastructure de la banque.
el blanqueo de capitales | La IA ayuda a detectar *el blanqueo de capitales*. | L’IA aide à détecter le blanchiment d’argent.
`);

  add('correo', `
Le adjunto... | *Le adjunto* la versión final del capítulo. | Je vous envoie ci-joint la version finale du chapitre. | « Le » = à vous (usted). À un camarade : « te adjunto ».
Quedo a la espera de su respuesta | Quedo a la espera de su respuesta. Un cordial saludo. | Dans l’attente de votre réponse, je vous adresse mes cordiales salutations. | Formule de fin de courriel formel, juste avant la salutation.
Disculpe las molestias | Disculpe las molestias y gracias por su tiempo. | Excusez le dérangement et merci pour votre temps. | « Disculpe » : politesse avec usted. Entre amis : « perdona ».
¿Sería posible...? | *¿Sería posible* cambiar la reunión al jueves? | Serait-il possible de déplacer la réunion à jeudi ? | Suivi d’un infinitif. Le conditionnel adoucit la demande.
aplazar | ¿Podemos *aplazar* la reunión una semana? | Pouvons-nous reporter la réunion d’une semaine ?
reenviar | Te *reenvío* el correo de la coordinadora. | Je te transfère le courriel de la coordinatrice.
el asunto | Escribe el número de expediente en *el asunto*. | Indique le numéro de dossier dans l’objet. | Aussi : l’affaire, la question (« es un asunto delicado »).
Gracias de antemano | Gracias de antemano por su ayuda. | Merci d’avance pour votre aide.
No dude en contactarme | No dude en contactarme si necesita más información. | N’hésitez pas à me contacter si vous avez besoin de plus d’informations.
`);

  add('tramites', `
la cita previa | Para el NIE necesitas *cita previa*. | Pour le NIE, il te faut un rendez-vous. | En Espagne, presque toute démarche administrative demande une « cita previa », souvent prise en ligne.
rellenar | Tienes que *rellenar* este formulario. | Tu dois remplir ce formulaire.
el empadronamiento | *El empadronamiento* se hace en el ayuntamiento. | L’inscription à la commune se fait à la mairie. | Verbe : « empadronarse ». La mairie : « el ayuntamiento ».
la fianza | El casero me pide dos meses de *fianza*. | Le propriétaire me demande deux mois de caution.
hacer cola | Hay que *hacer cola* media hora en la ventanilla. | Il faut faire la file une demi-heure au guichet.
el certificado | Necesito *un certificado* de matrícula. | J’ai besoin d’une attestation d’inscription.
la solicitud | He enviado *la solicitud* de beca. | J’ai envoyé la demande de bourse.
`);

  add('academico', `
mi trabajo trata de... | *Mi trabajo trata de* la IA soberana en la banca. | Mon travail porte sur l’IA souveraine dans la banque. | « Tratar de » + nom : porter sur. « Tratar de » + infinitif : essayer de.
el enfoque | Proponemos *un enfoque* basado en RAG. | Nous proposons une approche fondée sur le RAG.
los resultados muestran que... | *Los resultados muestran que* el modelo es más preciso. | Les résultats montrent que le modèle est plus précis.
a continuación | *A continuación*, presento la metodología. | Ensuite, je présente la méthodologie.
la limitación | Una *limitación* del estudio es el tamaño de la muestra. | Une limite de l’étude est la taille de l’échantillon.
No estoy seguro, pero creo que... | No estoy seguro, pero creo que el modelo puede mejorar con más datos. | Je ne suis pas sûr, mais je pense que le modèle peut s’améliorer avec plus de données. | Utile face au jury quand une question te surprend.
`);

  add('futbol', `
el partido | ¿Vamos a ver *el partido* a la peña? | On va voir le match à la penya ?
marcar un gol | Nuestro delantero *marcó un gol* en el último minuto. | Notre attaquant a marqué un but à la dernière minute. | Plus familier : « meter un gol ».
empatar | Ayer *empatamos* a uno. | Hier, on a fait match nul, un partout. | « Empatar a uno, a cero ». Le résultat : « un empate ».
el aficionado | Los *aficionados* del Barça se llaman culés. | Les supporters du Barça s’appellent les culés.
el entrenador | *El entrenador* ha cambiado el sistema de juego. | L’entraîneur a changé le système de jeu. | Dans le vestiaire, on l’appelle souvent « el míster ».
el descanso | En *el descanso* íbamos perdiendo uno a cero. | À la mi-temps, on perdait un à zéro.
la afición | *La afición* cantó el himno antes del partido. | Les supporters ont chanté l’hymne avant le match. | Collectif singulier : « la afición está contenta ».
el fichaje | El club busca *un fichaje* para la defensa. | Le club cherche une recrue pour la défense.
`);

  add('sentimientos', `
tener ganas de | *Tengo ganas de* ver el clásico en el Camp Nou. | J’ai envie de voir le Clásico au Camp Nou. | Très courant en Espagne aussi : « me apetece » + infinitif.
echar de menos | *Echo de menos* la comida de mi madre. | La cuisine de ma mère me manque. | Construction inverse du français : le sujet est la personne qui ressent le manque. Devant une personne : « echo de menos a mi familia ».
tener razón | *Tienes razón*, el modelo necesita más datos. | Tu as raison, le modèle a besoin de plus de données. | Avec « tener », jamais « ser » ni « estar ».
me parece bien | Quedar el martes *me parece bien*. | Se voir mardi, ça me va.
¡Qué pena! | ¿No puedes venir al partido? *¡Qué pena!* | Tu ne peux pas venir au match ? Dommage !
tener prisa | Perdona, *tengo prisa*: empieza mi clase. | Pardon, je suis pressé : mon cours commence. | « Tener prisa » : être pressé. « Darse prisa » : se dépêcher.
`);

  add('restaurante', `
pedir | Para comer, *pido* el menú del día. | Pour le repas, je prends le menu du jour. | Au restaurant : « pedir » (commander). Pour ce qu’on mange ou boit : « tomar » (« ¿qué vas a tomar? »).
la cuenta | ¿Nos trae *la cuenta*, por favor? | Vous nous apportez l’addition, s’il vous plaît ? | Faux ami : « la nota » est la note scolaire.
la propina | En España *la propina* no es obligatoria. | En Espagne, le pourboire n’est pas obligatoire.
¿Me trae...? | *¿Me trae* un poco más de pan? | Vous m’apportez un peu plus de pain ? | Naturel avec usted. Au comptoir, on entend aussi « ¿me pones…? ».
tardar | La comida *tarda* veinte minutos. | Le repas prend vingt minutes. | « Tardar » + durée : mettre du temps. « ¿Cuánto tarda? » : ça prend combien de temps ?
el menú del día | *El menú del día* incluye primero, segundo y postre. | Le menu du jour comprend une entrée, un plat et un dessert.
`);

  global.USAGE = USAGE;
})(typeof window !== 'undefined' ? window : globalThis);
