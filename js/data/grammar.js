// Points de grammaire : fiche résumée (d'après les cours), exercices, sujets d'oral.
// Exercice : { q, a: [réponses acceptées], opts?: [choix], expl? }
(function (global) {
  const T = {};

  T.presente = {
    label: 'Le présent', level: 'A1',
    gen: { tenses: ['presente'], markers: ['Normalmente', 'Todos los días', 'Ahora', 'Los lunes', 'A veces', 'Siempre'] },
    fiche: `
<p>Terminaisons régulières :</p>
<table><tr><th></th><th>-ar (hablar)</th><th>-er (comer)</th><th>-ir (vivir)</th></tr>
<tr><td>yo</td><td>hablo</td><td>como</td><td>vivo</td></tr>
<tr><td>tú</td><td>hablas</td><td>comes</td><td>vives</td></tr>
<tr><td>él/ella/usted</td><td>habla</td><td>come</td><td>vive</td></tr>
<tr><td>nosotros</td><td>hablamos</td><td>comemos</td><td>vivimos</td></tr>
<tr><td>vosotros</td><td>habláis</td><td>coméis</td><td>vivís</td></tr>
<tr><td>ellos/ellas/ustedes</td><td>hablan</td><td>comen</td><td>viven</td></tr></table>
<p><b>Verbes à diphtongue</b> (sauf nosotros/vosotros) : e→ie (qu<b>ie</b>ro, p<b>ie</b>nso), o→ue (p<b>ue</b>do, v<b>ue</b>lvo, d<b>ue</b>rmo), e→i (p<b>i</b>do, rep<b>i</b>to), jugar → j<b>ue</b>go.</p>
<p><b>1re personne irrégulière</b> : tengo, vengo, hago, pongo, salgo, digo, sé, conozco, veo, doy, traigo.</p>
<p>Totalement irréguliers : <b>ser</b> (soy, eres, es, somos, sois, son), <b>estar</b> (estoy, estás, está…), <b>ir</b> (voy, vas, va, vamos, vais, van).</p>`,
    speak: ['Describe un día normal de tu semana.', '¿Qué haces normalmente los fines de semana?', 'Habla de tu trabajo o de tus estudios.'],
  };

  T.ser_estar = {
    label: 'Ser ou estar', level: 'A1',
    fiche: `
<p><b>SER</b> = ce que la chose <i>est</i> : identité, origine, profession, caractère, matière, heure, date.<br>
<i>Soy belga. Es médico. Es simpática. Son las tres. La mesa es de madera.</i></p>
<p><b>ESTAR</b> = <i>où</i> et <i>comment</i> elle est maintenant : lieu, état passager, émotion, + gérondif.<br>
<i>Estoy en casa. Estoy cansado. La sopa está fría. Estamos comiendo.</i></p>
<p>Astuce : <b>hay</b> = il y a (existence, avec un/une/des) → <i>Hay un banco en la plaza.</i> / <b>está</b> = où se trouve une chose définie → <i>El banco está en la plaza.</i></p>`,
    bank: [
      { q: 'Yo ___ de Bélgica.', a: ['soy'], opts: ['soy', 'estoy'], expl: 'Origine, nationalité : « ser ». « Soy de Bélgica » dit d’où tu viens.', fr: 'Je suis de Belgique.' },
      { q: 'Hoy ___ muy cansado.', a: ['estoy'], opts: ['soy', 'estoy'], expl: 'État passager (la fatigue) : « estar ». Demain, tu ne le seras peut-être plus.', fr: 'Aujourd’hui, je suis très fatigué.' },
      { q: 'Mi hermana ___ profesora.', a: ['es'], opts: ['es', 'está'], expl: 'Métier : « ser », sans article devant la profession : « es profesora ».', fr: 'Ma sœur est professeure.' },
      { q: 'El restaurante ___ en la Plaza Mayor.', a: ['está'], opts: ['es', 'está'], expl: 'Le lieu où se trouve quelque chose : toujours « estar », même pour un bâtiment qui ne bouge pas.', fr: 'Le restaurant est sur la Plaza Mayor.' },
      { q: 'La sopa ___ fría, ¡qué asco!', a: ['está'], opts: ['es', 'está'], expl: 'État constaté (la soupe a refroidi) : « estar ». « Es fría » voudrait dire froide par nature.', fr: 'La soupe est froide, beurk !' },
      { q: '___ las ocho de la tarde.', a: ['son'], opts: ['son', 'están'], expl: 'L’heure se donne avec « ser », au pluriel à partir de deux heures : « son las ocho ».', fr: 'Il est huit heures du soir.' },
      { q: 'Mis amigos ___ muy simpáticos.', a: ['son'], opts: ['son', 'están'], expl: 'Caractère, trait durable : « ser ». « Están simpáticos » voudrait dire « aimables en ce moment ».', fr: 'Mes amis sont très sympathiques.' },
      { q: 'Nosotros ___ comiendo en la terraza.', a: ['estamos'], opts: ['somos', 'estamos'], expl: 'Action en cours : « estar » + gérondif (« estamos comiendo »).', fr: 'Nous sommes en train de manger en terrasse.' },
      { q: '¿Dónde ___ mis gafas?', a: ['están'], opts: ['son', 'están'], expl: 'Localisation d’objets précis (mes lunettes) : « estar », au pluriel : « están ».', fr: 'Où sont mes lunettes ?' },
      { q: 'La mesa ___ de madera.', a: ['es'], opts: ['es', 'está'], expl: 'La matière : « ser de » (« es de madera »).', fr: 'La table est en bois.' },
      { q: 'En la plaza ___ una fuente.', a: ['hay'], opts: ['hay', 'está'], expl: 'Existence d’une chose non précisée (une fontaine) : « hay », invariable.', fr: 'Sur la place, il y a une fontaine.' },
      { q: 'La fuente ___ en el centro de la plaza.', a: ['está'], opts: ['hay', 'está'], expl: 'Localisation d’une chose déjà connue (la fontaine) : « está ». « Hay » présente, « está » situe.', fr: 'La fontaine est au centre de la place.' },
      { q: 'Madrid ___ la capital de España.', a: ['es'], opts: ['es', 'está'], expl: 'Identité, définition : « ser ». Madrid est, par définition, la capitale.', fr: 'Madrid est la capitale de l’Espagne.' },
      { q: '¿Qué tal?\n___ bien, gracias.', a: ['estoy'], opts: ['soy', 'estoy'], expl: 'Comment tu te sens en ce moment : « estar ». « Estoy bien, gracias ».', fr: 'Comment ça va ? Je vais bien, merci.' },
      { q: 'El piso ___ muy luminoso.', a: ['es'], opts: ['es', 'está'], expl: 'Caractéristique permanente du logement → ser.', fr: 'L’appartement est très lumineux.' },
      { q: 'La puerta ___ abierta.', a: ['está'], opts: ['es', 'está'], expl: 'État (résultat d’une action) → estar.', fr: 'La porte est ouverte.' },
    ],
    speak: ['Preséntate: ¿quién eres, de dónde eres, cómo eres?', '¿Cómo estás hoy y por qué?', 'Describe tu ciudad: ¿cómo es? ¿qué hay? ¿dónde está?'],
  };

  T.gustar = {
    label: 'Gustar & les goûts', level: 'A1',
    hint: 'Pronom : me, te, le, nos, os, les',
    fiche: `
<p><b>Gustar</b> fonctionne « à l'envers » : la chose aimée est le sujet.</p>
<table><tr><td>(a mí)</td><td><b>me</b> gusta el cine / gusta<b>n</b> los perros</td></tr>
<tr><td>(a ti)</td><td><b>te</b> gusta(n)</td></tr><tr><td>(a él/ella/usted)</td><td><b>le</b> gusta(n)</td></tr>
<tr><td>(a nosotros)</td><td><b>nos</b> gusta(n)</td></tr><tr><td>(a vosotros)</td><td><b>os</b> gusta(n)</td></tr>
<tr><td>(a ellos)</td><td><b>les</b> gusta(n)</td></tr></table>
<p>+ infinitif → toujours <b>gusta</b> : <i>Me gusta cocinar y leer.</i></p>
<p>Réagir : <i>A mí también</i> (moi aussi) · <i>A mí tampoco</i> (moi non plus) · <i>A mí sí / A mí no</i>. Même schéma : encantar, interesar, doler (<i>me duele la cabeza</i>).</p>`,
    bank: [
      { q: 'A mí ___ gusta el chocolate.', a: ['me'], expl: 'Avec « gustar », la personne est complément : « a mí me gusta ». Le pronom « me » reste obligatoire.', fr: 'Moi, j’aime le chocolat.' },
      { q: 'Me ___ los perros.', a: ['gustan'], opts: ['gusta', 'gustan'], expl: '« Gustar » s’accorde avec ce qui plaît : « los perros » est pluriel, donc « gustan ».', fr: 'J’aime les chiens.' },
      { q: 'Me ___ cocinar y bailar.', a: ['gusta'], opts: ['gusta', 'gustan'], expl: 'Devant des infinitifs, « gustar » reste au singulier, même s’il y en a plusieurs.', fr: 'J’aime cuisiner et danser.' },
      { q: 'A mi madre ___ encanta el teatro.', a: ['le'], expl: '« A mi madre » = à elle : pronom « le ». « Encantar » se construit comme « gustar ».', fr: 'Ma mère adore le théâtre.' },
      { q: 'A nosotros ___ gusta viajar.', a: ['nos'], expl: '« A nosotros » : pronom « nos ». Devant un infinitif (viajar), singulier : « gusta ».', fr: 'Nous, nous aimons voyager.' },
      { q: '¿A ti ___ gustan las series?', a: ['te'], expl: '« A ti » : pronom « te ». « Las series » est pluriel, donc « gustan ».', fr: 'Toi, tu aimes les séries ?' },
      { q: 'A mis amigos ___ gusta el fútbol.', a: ['les'], expl: '« A mis amigos » = à eux : pronom « les ». « El fútbol » est singulier : « gusta ».', fr: 'Mes amis aiment le football.' },
      { q: 'No me gusta el pescado.\nA mí ___ . (moi non plus)', a: ['tampoco'], expl: 'Réponse à une phrase négative (moi non plus) : « a mí tampoco ».', fr: 'Je n’aime pas le poisson. Moi non plus.' },
      { q: 'Me encanta la paella.\nA mí ___ . (moi aussi)', a: ['también'], expl: 'Réponse à une phrase positive (moi aussi) : « a mí también ».', fr: 'J’adore la paella. Moi aussi.' },
      { q: 'Me ___ la cabeza. (j’ai mal)', a: ['duele'], opts: ['duele', 'duelen'], expl: '« Doler » se construit comme « gustar » : « la cabeza » est singulier, donc « me duele ».', fr: 'J’ai mal à la tête.' },
      { q: 'Me duelen ___ pies.', a: ['los'], opts: ['los', 'mis'] , expl: 'Avec les parties du corps, on utilise l’article, pas le possessif.', fr: 'J’ai mal aux pieds.' },
    ],
    speak: ['¿Qué te gusta hacer en tu tiempo libre? ¿Y qué no te gusta nada?', 'Habla de tu comida favorita y de la que odias.', '¿Qué música te gusta? ¿Por qué?'],
  };

  T.interrogativos = {
    label: 'Les interrogatifs', level: 'A1',
    hint: 'Mot interrogatif',
    fiche: `
<p>Toujours avec <b>accent</b> et <b>¿ … ?</b></p>
<ul><li><b>¿Qué?</b> quoi / quel (+ nom) : <i>¿Qué hora es?</i></li>
<li><b>¿Quién? / ¿Quiénes?</b> qui : <i>¿Quién es tu mejor amigo?</i></li>
<li><b>¿Dónde?</b> où : <i>¿Dónde está la biblioteca?</i> · <b>¿Adónde?</b> où (direction) · <b>¿De dónde?</b> d'où</li>
<li><b>¿Cuándo?</b> quand : <i>¿Cuándo es tu cumpleaños?</i></li>
<li><b>¿Por qué?</b> pourquoi → réponse <b>porque</b> (parce que)</li>
<li><b>¿Cómo?</b> comment : <i>¿Cómo te llamas?</i></li>
<li><b>¿Cuánto/a/os/as?</b> combien (s’accorde avec le nom) : <i>¿Cuántos libros? ¿Cuántas personas?</i></li>
<li><b>¿Cuál? / ¿Cuáles?</b> lequel / quel (+ verbe) : <i>¿Cuál es tu color favorito?</i></li></ul>
<p>Piège : <b>¿Qué</b> + nom (<i>¿Qué libro?</i>) mais <b>¿Cuál</b> + es (<i>¿Cuál es tu libro?</i>).</p>`,
    bank: [
      { q: '¿___ te llamas?', a: ['cómo'], expl: '« ¿Cómo te llamas? » : « comment t’appelles-tu ? ». Le mot interrogatif prend toujours un accent.', fr: 'Comment t’appelles-tu ?' },
      { q: '¿___ vives?\nEn Bruselas.', a: ['dónde'], expl: 'La réponse est un lieu : « dónde », avec accent dans une question.', fr: 'Où habites-tu ? À Bruxelles.' },
      { q: '¿___ años tienes?', a: ['cuántos'], expl: '« Cuánto » s’accorde avec le nom : « años » est masculin pluriel, donc « cuántos ».', fr: 'Quel âge as-tu ?' },
      { q: '¿___ personas hay en tu familia?', a: ['cuántas'], expl: '« Personas » est féminin pluriel : « cuántas ».', fr: 'Combien de personnes y a-t-il dans ta famille ?' },
      { q: '¿___ es tu cumpleaños?\nEl 3 de marzo.', a: ['cuándo'], expl: 'La réponse est une date : « cuándo ».', fr: 'Quand est ton anniversaire ? Le 3 mars.' },
      { q: '¿___ no viniste a la fiesta?\nPorque estaba enfermo.', a: ['por qué'], expl: 'Question sur la cause : « por qué », deux mots avec accent. La réponse : « porque », un mot.', fr: 'Pourquoi n’es-tu pas venu à la fête ? Parce que j’étais malade.' },
      { q: '¿___ es tu color favorito?', a: ['cuál'], opts: ['qué', 'cuál'], expl: 'Choix dans un ensemble (parmi les couleurs) devant « es » : « cuál ». « Qué es » demande une définition.', fr: 'Quelle est ta couleur préférée ?' },
      { q: '¿___ hora es?', a: ['qué'], opts: ['qué', 'cuál'], expl: 'Devant un nom, on emploie « qué » : « ¿qué hora es? », jamais « cuál hora ».', fr: 'Quelle heure est-il ?' },
      { q: '¿___ es ese chico?\nEs mi hermano.', a: ['quién'], expl: 'Question sur une personne : « quién », au singulier pour une seule personne.', fr: 'Qui est ce garçon ? C’est mon frère.' },
      { q: '¿___ van a la fiesta?\nAna y Pablo.', a: ['quiénes'], expl: 'Plusieurs personnes et verbe au pluriel (van) : « quiénes ».', fr: 'Qui va à la fête ? Ana et Pablo.' },
      { q: '¿___ cuesta este libro?\n15 euros.', a: ['cuánto'], expl: 'Question sur un prix : « cuánto », invariable avec « cuesta ».', fr: 'Combien coûte ce livre ? 15 euros.' },
      { q: '¿De ___ eres?\nSoy de Bélgica.', a: ['dónde'], expl: 'Origine : « ¿de dónde eres? ». La préposition « de » se place devant le mot interrogatif.', fr: 'D’où es-tu ? Je suis de Belgique.' },
      { q: '¿___ haces el fin de semana?', a: ['qué'], expl: 'Question sur une action ou une chose : « qué ».', fr: 'Que fais-tu le week-end ?' },
      { q: '¿___ de estos cursos me recomiendas?', a: ['cuál'], opts: ['qué', 'cuál'], expl: 'Choix parmi des éléments connus (ces cours) : « cuál de… ».', fr: 'Lequel de ces cours me recommandes-tu ?' },
      { q: '¿___ vas?\nVoy al cine.', a: ['adónde', 'a dónde'], expl: 'Destination avec un verbe de mouvement (ir) : « adónde » ou « a dónde ».', fr: 'Où vas-tu ? Je vais au cinéma.' },
    ],
    speak: ['Hazme cinco preguntas para conocerme mejor.', 'Imagina que entrevistas a un famoso: ¿qué le preguntas?'],
  };

  T.preposiciones = {
    label: 'Les prépositions', level: 'A1',
    hint: 'Préposition',
    fiche: `
<ul><li><b>a</b> : direction, destination, COD de personne : <i>Voy <b>a</b> la universidad. Llamo <b>a</b> mi madre.</i> (a + el = <b>al</b>)</li>
<li><b>de</b> : possession, origine, matière : <i>La casa <b>de</b> mi abuela. Soy <b>de</b> Bélgica.</i> (de + el = <b>del</b>)</li>
<li><b>en</b> : lieu, moment, moyen de transport : <i>Estoy <b>en</b> casa. Viajo <b>en</b> avión.</i></li>
<li><b>con / sin</b> : avec / sans : <i>café <b>con</b> leche, <b>sin</b> azúcar</i></li>
<li><b>sobre</b> : sur (surface) / à propos de : <i>Hablamos <b>sobre</b> el trabajo.</i></li>
<li>Lieu : <b>delante de</b> (devant), <b>detrás de</b> (derrière), <b>encima de</b> (sur), <b>debajo de</b> (sous), <b>al lado de</b> (à côté), <b>enfrente de</b> (en face), <b>entre</b> (entre), <b>cerca de / lejos de</b>.</li></ul>
<p>Piège francophone : <i>ir <b>en</b> coche</i> mais <i>ir <b>a</b> pie</i> ; <i>pienso <b>en</b> ti</i> ; <i>estoy <b>en</b> Madrid</i> (pas « a »).</p>`,
    bank: [
      { q: 'Voy ___ la universidad cada día.', a: ['a'], expl: 'Direction après « ir » : « a ». « Voy a la universidad ».', fr: 'Je vais à l’université tous les jours.' },
      { q: 'La casa ___ mi abuela es grande.', a: ['de'], expl: 'Appartenance : « de », comme en français : « la casa de mi abuela ».', fr: 'La maison de ma grand-mère est grande.' },
      { q: 'Estoy ___ casa.', a: ['en'], expl: 'Être à la maison : « estar en casa », sans article.', fr: 'Je suis à la maison.' },
      { q: 'Viajamos ___ avión.', a: ['en'], expl: 'Moyen de transport : « en » (en avión, en tren, en coche).', fr: 'Nous voyageons en avion.' },
      { q: 'Voy al trabajo ___ pie.', a: ['a'], expl: 'Exception : « a pie » (à pied), comme « a caballo ».', fr: 'Je vais au travail à pied.' },
      { q: 'Un café ___ leche, por favor.', a: ['con'], expl: 'Accompagnement, ingrédient ajouté : « con ». « Café con leche ».', fr: 'Un café au lait, s’il vous plaît.' },
      { q: 'Preparé la cena ___ sal.', a: ['sin'], expl: 'Absence : « sin ». « Sin sal » = sans sel.', fr: 'J’ai préparé le dîner sans sel.' },
      { q: 'Hablamos ___ el trabajo.', a: ['sobre', 'de'], expl: 'Sujet d’une conversation : « hablar de » ou « hablar sobre », les deux sont corrects.', fr: 'Nous parlons du travail.' },
      { q: 'Vamos ___ cine esta noche. (a + el)', a: ['al'], expl: '« A » + « el » se contracte obligatoirement en « al ». C’est l’une des deux seules contractions.', fr: 'Nous allons au cinéma ce soir.' },
      { q: 'Vengo ___ supermercado. (de + el)', a: ['del'], expl: '« De » + « el » donne « del ». Pas de contraction avec « la » ni avec le pronom « él ».', fr: 'Je reviens du supermarché.' },
      { q: 'El gato está ___ de la caja (dessous).', a: ['debajo'], expl: 'Sous : « debajo de ». Sur, au-dessus : « encima de ».', fr: 'Le chat est sous la boîte.' },
      { q: 'El banco está ___ de la farmacia (en face).', a: ['enfrente'], expl: '« Delante de » veut dire « devant » ; « en face de » se dit « enfrente de ».', fr: 'La banque est en face de la pharmacie.' },
      { q: 'La fuente está ___ el parque y la iglesia.', a: ['entre'], expl: 'Entre deux éléments : « entre », comme en français.', fr: 'La fontaine est entre le parc et l’église.' },
      { q: 'Llamo ___ mi madre todos los domingos.', a: ['a'], expl: 'COD de personne → « a » personnel.', fr: 'J’appelle ma mère tous les dimanches.' },
      { q: 'Pienso mucho ___ ti.', a: ['en'], expl: '« Pensar en alguien » : penser à quelqu’un. Après une préposition, « ti » remplace « tú ».', fr: 'Je pense beaucoup à toi.' },
      { q: 'Vivo ___ Bruselas desde 2020.', a: ['en'], expl: 'Lieu où l’on vit : « en ». « A » marque la direction, pas le lieu où l’on est.', fr: 'J’habite à Bruxelles depuis 2020.' },
    ],
    speak: ['Describe tu habitación con muchos detalles: ¿dónde está cada cosa?', 'Explica cómo ir de tu casa a tu trabajo o universidad.'],
  };

  T.por_para = {
    label: 'Por ou para', level: 'A2',
    fiche: `
<p><b>PARA</b> → regard tourné vers le <b>but</b> : objectif, destinataire, destination, échéance.<br>
<i>Estudio <b>para</b> ser médico. Un regalo <b>para</b> mi hermana. Salgo <b>para</b> Madrid. Es <b>para</b> el lunes.</i></p>
<p><b>POR</b> → la <b>cause</b>, le chemin, le moyen, l'échange, la durée/moment approximatif.<br>
<i>Lo hago <b>por</b> ti. Paseo <b>por</b> el parque. Hablo <b>por</b> teléfono. Gracias <b>por</b> todo. 20 € <b>por</b> persona. <b>Por</b> la mañana.</i></p>`,
    bank: [
      { q: 'Estudio ___ ser médico.', a: ['para'], opts: ['por', 'para'], expl: 'But, objectif (pour devenir) : « para » + infinitif.', fr: 'J’étudie pour devenir médecin.' },
      { q: 'Compré un regalo ___ mi hermana.', a: ['para'], opts: ['por', 'para'], expl: 'Destinataire : « para ». Le cadeau est pour ma sœur.', fr: 'J’ai acheté un cadeau pour ma sœur.' },
      { q: 'Gracias ___ tu ayuda.', a: ['por'], opts: ['por', 'para'], expl: 'Cause, remerciement : « gracias por ».', fr: 'Merci pour ton aide.' },
      { q: 'Paseamos ___ el centro de la ciudad.', a: ['por'], opts: ['por', 'para'], expl: 'Déplacement à travers un lieu : « por » (pasear por el centro).', fr: 'Nous nous promenons dans le centre-ville.' },
      { q: 'Te llamo ___ teléfono.', a: ['por'], opts: ['por', 'para'], expl: 'Moyen de communication : « por teléfono », « por correo ».', fr: 'Je t’appelle par téléphone.' },
      { q: 'Tengo clase ___ la mañana.', a: ['por'], opts: ['por', 'para'], expl: 'Partie de la journée : « por la mañana », « por la tarde ».', fr: 'J’ai cours le matin.' },
      { q: 'El informe es ___ el lunes.', a: ['para'], opts: ['por', 'para'], expl: 'Échéance, date limite : « para el lunes ».', fr: 'Le rapport est pour lundi.' },
      { q: 'Salimos ___ Madrid mañana a las 9.', a: ['para'], opts: ['por', 'para'], expl: 'Destination : « salir para Madrid ». « Por Madrid » voudrait dire « en passant par Madrid ».', fr: 'Nous partons pour Madrid demain à 9 heures.' },
      { q: 'No vine ___ la lluvia.', a: ['por'], opts: ['por', 'para'], expl: 'Cause → por.', fr: 'Je ne suis pas venu à cause de la pluie.' },
      { q: 'El menú cuesta 15 euros ___ persona.', a: ['por'], opts: ['por', 'para'], expl: 'Répartition, prix par unité : « por persona ».', fr: 'Le menu coûte 15 euros par personne.' },
      { q: '¿___ qué estudias español?\nPara trabajar en España.', a: ['para'], opts: ['por', 'para'], expl: '¿Para qué? = dans quel but.', fr: 'Pourquoi étudies-tu l’espagnol ? Pour travailler en Espagne.' },
      { q: 'Estoy aquí ___ el trabajo.', a: ['por'], opts: ['por', 'para'], expl: 'Cause (à cause du travail) → por.', fr: 'Je suis ici pour le travail.' },
    ],
    speak: ['¿Para qué aprendes español? Da tres razones.', '¿Por qué te gusta (o no) tu ciudad?'],
  };

  T.perfecto = {
    label: 'Pretérito perfecto', level: 'A2',
    gen: { tenses: ['perfecto'], markers: ['Hoy', 'Esta mañana', 'Este año', 'Esta semana', 'Ya', 'Nunca', 'Todavía no'] },
    fiche: `
<p><b>haber</b> au présent + <b>participe</b> (invariable) : « He perdido mis gafas ».</p>
<table><tr><td>yo he</td><td>tú has</td><td>él ha</td><td>nosotros hemos</td><td>vosotros habéis</td><td>ellos han</td></tr></table>
<p>Participe : -ar → <b>-ado</b> (hablado), -er/-ir → <b>-ido</b> (comido, salido).<br>
Irréguliers : volver → <b>vuelto</b>, hacer → <b>hecho</b>, ver → <b>visto</b>, escribir → <b>escrito</b>, decir → <b>dicho</b>, poner → <b>puesto</b>, romper → <b>roto</b>, abrir → <b>abierto</b>.</p>
<p><b>Emploi</b> : action passée dans une période <b>pas encore terminée</b> ou liée au présent : <i>hoy, esta mañana, este año, ya, todavía no, nunca, alguna vez</i>.<br>
<i>¿Has comido sushi alguna vez? No, nunca he comido sushi.</i></p>
<p>On ne sépare jamais haber du participe : <i>Ya <b>lo he hecho</b></i> (pas « he lo hecho »).</p>`,
    speak: ['¿Qué has hecho hoy? Cuéntamelo todo.', '¿Has viajado a otro país alguna vez? ¿Cuál?', '¿Qué cosas nunca has hecho y te gustaría hacer?'],
  };

  T.indefinido = {
    label: 'Pretérito indefinido', level: 'A2',
    gen: { tenses: ['indefinido'], markers: ['Ayer', 'Anoche', 'La semana pasada', 'El año pasado', 'En 2019', 'El otro día', 'Hace dos años'] },
    fiche: `
<table><tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
<tr><td>yo</td><td>hablé</td><td>comí</td><td>viví</td></tr><tr><td>tú</td><td>hablaste</td><td>comiste</td><td>viviste</td></tr>
<tr><td>él/ella</td><td>habló</td><td>comió</td><td>vivió</td></tr><tr><td>nosotros</td><td>hablamos</td><td>comimos</td><td>vivimos</td></tr>
<tr><td>vosotros</td><td>hablasteis</td><td>comisteis</td><td>vivisteis</td></tr><tr><td>ellos</td><td>hablaron</td><td>comieron</td><td>vivieron</td></tr></table>
<p><b>-ir à diphtongue</b> (3e pers.) : pedir → p<b>i</b>dió, p<b>i</b>dieron ; sentir → s<b>i</b>ntió ; dormir → d<b>u</b>rmió.</p>
<p><b>Radicaux irréguliers</b> + <i>-e, -iste, -o, -imos, -isteis, -ieron</i> (sans accent !) : estar → estuv-, tener → tuv-, poder → pud-, poner → pus-, saber → sup-, querer → quis-, hacer → hic- (hizo), venir → vin-. decir → dij- (dijeron), traer → traj-.</p>
<p><b>Ser = Ir</b> : fui, fuiste, fue, fuimos, fuisteis, fueron. Orthographe : busqué, llegué, empecé.</p>
<p><b>Emploi</b> : action <b>terminée</b> dans une période <b>terminée</b> : <i>ayer, anoche, la semana pasada, en 2019</i>. C'est le temps du <b>récit</b>.</p>`,
    bank: [
      { q: 'La semana pasada nosotros (ir) ___ al cine.', a: ['fuimos'], expl: 'ir → fui, fuiste, fue, fuimos…', fr: 'La semaine dernière, nous sommes allés au cinéma.' },
      { q: 'El mes pasado yo (estudiar) ___ mucho.', a: ['estudié'], opts: ['estudé', 'estudié'], expl: 'Verbes en -ar, yo : « -é » avec accent. Le radical reste « estudi- » : estudié.', fr: 'Le mois dernier, j’ai beaucoup étudié.' },
      { q: 'Ayer mi madre (cocinar) ___ una cena deliciosa.', a: ['cocinó'], opts: ['cocinio', 'cocinó'], expl: 'Verbes en -ar, él : « -ó » avec accent. Il distingue « cocinó » (il cuisina) de « cocino » (je cuisine).', fr: 'Hier, ma mère a cuisiné un dîner délicieux.' },
      { q: 'El fin de semana pasado mis amigos y yo (ir) ___ de excursión.', a: ['fuimos'], opts: ['fueron', 'fuimos'], expl: '« Mis amigos y yo » = nosotros. « Ir » est irrégulier : fui, fuiste, fue, fuimos.', fr: 'Le week-end dernier, mes amis et moi sommes partis en excursion.' },
      { q: 'Le (pedir/nosotros) ___ al personal que mejorara la comida.', a: ['pedimos'], expl: '« Pedir » change e en i seulement aux 3es personnes (pidió, pidieron). Nosotros garde le e : pedimos.', fr: 'Nous avons demandé au personnel d’améliorer la nourriture.' },
      { q: 'La comida (llegar) ___ fría.', a: ['llegó'], expl: 'Verbe régulier en -ar, 3e personne du singulier (la comida) : « llegó ».', fr: 'Le repas est arrivé froid.' },
      { q: 'Ayer Luis (conducir) ___ un camión por primera vez.', a: ['condujo'], expl: 'Les verbes en -ducir prennent le radical -duj- : conduje, condujo, condujeron.', fr: 'Hier, Luis a conduit un camion pour la première fois.' },
      { q: 'Anoche no (poder/yo) ___ dormir.', a: ['pude'], expl: '« Poder » est irrégulier : radical « pud- », sans accent : pude, pudo.', fr: 'Hier soir, je n’ai pas pu dormir.' },
      { q: 'Mi amiga (elegir) ___ una pasta.', a: ['eligió'], expl: '« Elegir » : e devient i aux 3es personnes (eligió, eligieron), comme « pedir ».', fr: 'Mon amie a choisi des pâtes.' },
      { q: '¿Qué (hacer/tú) ___ ayer?', a: ['hiciste'], expl: '« Hacer » est irrégulier : hice, hiciste, hizo. « Ayer » appelle l’indefinido.', fr: 'Qu’as-tu fait hier ?' },
    ],
    speak: ['¿Qué hiciste el fin de semana pasado?', 'Cuenta una mala experiencia en un restaurante.', 'Cuenta tu último viaje: ¿adónde fuiste, con quién, qué hiciste?'],
  };

  T.imperfecto = {
    label: 'Pretérito imperfecto', level: 'A2',
    gen: { tenses: ['imperfecto'], markers: ['Antes', 'De niño', 'Cuando era pequeño', 'Siempre', 'Todos los veranos', 'Normalmente'] },
    fiche: `
<p>-ar → <b>-aba</b> : trabajaba, trabajabas, trabajaba, trabaj<b>á</b>bamos, trabajabais, trabajaban<br>
-er/-ir → <b>-ía</b> : comía, comías, comía, comíamos, comíais, comían</p>
<p>3 irréguliers seulement : <b>ser</b> (era, eras, era, éramos, erais, eran), <b>ir</b> (iba, ibas, iba, íbamos, ibais, iban), <b>ver</b> (veía…).</p>
<p><b>Emploi</b> : <b>habitudes</b> passées (<i>antes, de niño, siempre, todos los días</i>) et <b>descriptions</b> / décor du récit (<i>hacía sol, estaba cansado, era tarde</i>).<br>
≈ l'imparfait français. <i>Cuando viajaba, me levantaba a las siete.</i></p>`,
    speak: ['¿Cómo era tu vida cuando eras niño? ¿Qué hacías?', '¿Cómo era tu ciudad hace diez años?', 'Describe a tu mejor amigo de la infancia.'],
  };

  T.contraste_pasados = {
    label: 'Choisir le bon passé', level: 'A2',
    fiche: `
<table><tr><th>Temps</th><th>Quand l'utiliser</th><th>Marqueurs</th></tr>
<tr><td><b>Perfecto</b> (he comido)</td><td>période non terminée, lien avec maintenant, expérience</td><td>hoy, esta mañana, este año, ya, nunca, alguna vez</td></tr>
<tr><td><b>Indefinido</b> (comí)</td><td>action ponctuelle, terminée, période finie → <b>événements</b></td><td>ayer, anoche, el lunes, en 2020, hace 2 años</td></tr>
<tr><td><b>Imperfecto</b> (comía)</td><td>habitude, description, décor, action « en cours » interrompue</td><td>antes, de niño, siempre, mientras</td></tr></table>
<p>Récit : <b>imperfecto</b> = le décor, <b>indefinido</b> = ce qui se passe.<br>
<i>Llovía y estaba en la ducha cuando alguien llamó a la puerta.</i></p>`,
    bank: [
      { q: 'El mes pasado ___ en la universidad.', a: ['me inscribí'], opts: ['me he inscrito', 'me inscribí'], expl: '« El mes pasado » est une période terminée : indefinido.', fr: 'Le mois dernier, je me suis inscrit à l’université.' },
      { q: 'Como no ___ ninguna confirmación, la semana pasada llamé.', a: ['recibí'], opts: ['he recibido', 'recibí'], expl: 'Action ponctuelle et finie dans un récit au passé (la semaine dernière) : indefinido.', fr: 'Comme je n’ai reçu aucune confirmation, j’ai appelé la semaine dernière.' },
      { q: 'Hoy ___ el curso en la universidad.', a: ['he comenzado'], opts: ['he comenzado', 'comencé'], expl: '« Hoy » : la période n’est pas terminée, donc pretérito perfecto (he comenzado).', fr: 'Aujourd’hui, j’ai commencé le cours à l’université.' },
      { q: 'Ya ___ la carrera de periodismo. (terminar/yo)', a: ['he terminado'], opts: ['he terminado', 'terminé'], expl: '« Ya » relie l’action au présent : pretérito perfecto (ya he terminado).', fr: 'J’ai déjà terminé mes études de journalisme.' },
      { q: 'Ayer ___ al médico por la tarde.', a: ['fui'], opts: ['he ido', 'fui', 'iba'], expl: '« Ayer » : moment terminé, action ponctuelle. Indefinido : fui.', fr: 'Hier, je suis allé chez le médecin l’après-midi.' },
      { q: 'De niño ___ al fútbol todos los sábados.', a: ['jugaba'], opts: ['jugué', 'jugaba', 'he jugado'], expl: 'Habitude dans le passé (tous les samedis, enfant) : imperfecto.', fr: 'Enfant, je jouais au football tous les samedis.' },
      { q: 'Cuando ___ en la ducha, llamaron a la puerta.', a: ['estaba'], opts: ['estuve', 'estaba'], expl: 'Action en cours interrompue : imperfecto pour le décor (estaba), indefinido pour l’interruption (llamaron).', fr: 'Quand j’étais sous la douche, on a sonné à la porte.' },
      { q: '¿___ sushi alguna vez?', a: ['has comido'], opts: ['comiste', 'has comido', 'comías'], expl: 'Expérience de vie, sans moment précis (alguna vez) : pretérito perfecto.', fr: 'As-tu déjà mangé des sushis ?' },
      { q: 'El sábado pasado ___ el partido del Manchester City.', a: ['vimos'], opts: ['hemos visto', 'vimos', 'veíamos'], expl: '« El sábado pasado » : moment terminé et daté. Indefinido : vimos.', fr: 'Samedi dernier, nous avons vu le match de Manchester City.' },
      { q: 'Antes ___ para una compañía internacional.', a: ['trabajaba'], opts: ['trabajé', 'trabajaba'], expl: '« Antes » + situation qui durait autrefois : imperfecto.', fr: 'Avant, je travaillais pour une entreprise internationale.' },
      { q: 'Hacía sol y ___ mucha gente en la playa.', a: ['había'], opts: ['hubo', 'había'], expl: 'Description du décor (il faisait beau, il y avait du monde) : imperfecto « había ».', fr: 'Il faisait beau et il y avait beaucoup de monde à la plage.' },
      { q: 'En 2018 ___ a vivir a Madrid.', a: ['me mudé'], opts: ['me mudé', 'me he mudado', 'me mudaba'], expl: 'Date passée précise (2018) et action ponctuelle : indefinido.', fr: 'En 2018, je suis parti vivre à Madrid.' },
      { q: 'Esta mañana ___ tarde.', a: ['me he levantado'], opts: ['me levanté', 'me he levantado'], expl: 'En Espagne : « esta mañana » → perfecto (période d’aujourd’hui).', fr: 'Ce matin, je me suis levé tard.' },
      { q: 'El otro día ___ con Pedro por la calle.', a: ['me encontré'], opts: ['me he encontrado', 'me encontré'], expl: '« El otro día » situe un moment passé et terminé : indefinido.', fr: 'L’autre jour, j’ai croisé Pedro dans la rue.' },
    ],
    speak: ['Cuenta un día de tu infancia que recuerdas bien: ¿cómo era el día y qué pasó?', 'Cuenta qué has hecho esta semana y qué hiciste la semana pasada.'],
  };

  T.futuro = {
    label: 'Le futur', level: 'A2',
    gen: { tenses: ['futuro', 'ir_a'], markers: ['Mañana', 'El año que viene', 'La semana que viene', 'Este verano', 'Dentro de dos años', 'El sábado'] },
    fiche: `
<p><b>Futur proche</b> : <b>ir a</b> + infinitif : <i>Voy a ver una película esta noche.</i> (le plus utilisé à l'oral)</p>
<p><b>Futur simple</b> : infinitif + <b>-é, -ás, -á, -emos, -éis, -án</b> : comer<b>é</b>, viajar<b>emos</b>.<br>
Irréguliers (mêmes terminaisons) : tener → <b>tendr</b>é, poner → <b>pondr</b>é, salir → <b>saldr</b>é, venir → <b>vendr</b>é, poder → <b>podr</b>é, saber → <b>sabr</b>é, querer → <b>querr</b>é, hacer → <b>har</b>é, decir → <b>dir</b>é.</p>
<p>Autres façons : <i>pienso + inf.</i> (je compte), <i>quiero + inf.</i>, présent + marqueur (<i>Mañana trabajo</i>).</p>`,
    speak: ['¿Qué vas a hacer el fin de semana que viene?', '¿Cómo te imaginas tu vida dentro de diez años?', '¿Cuáles son tus planes para las próximas vacaciones?'],
  };

  T.gerundio = {
    label: 'Estar + gérondif', level: 'A1',
    gen: { tenses: ['gerundio'], markers: ['Ahora mismo', 'En este momento', 'Ahora'] },
    fiche: `
<p><b>estar</b> + gérondif = action <b>en cours</b> (« être en train de »).</p>
<p>-ar → <b>-ando</b> (habl<b>ando</b>), -er/-ir → <b>-iendo</b> (com<b>iendo</b>, viv<b>iendo</b>).</p>
<p>Irréguliers : leer → le<b>yendo</b>, oír → o<b>yendo</b>, ir → <b>yendo</b>, traer → tra<b>yendo</b> ; e→i : pedir → p<b>i</b>diendo, decir → d<b>i</b>ciendo, venir → v<b>i</b>niendo ; o→u : dormir → d<b>u</b>rmiendo, poder → p<b>u</b>diendo.</p>
<p><i>Mi hermano está aprendiendo a cocinar mientras está escuchando música.</i></p>`,
    speak: ['Describe lo que está pasando ahora mismo a tu alrededor.', 'Imagina una foto de un parque: ¿qué está haciendo la gente?'],
  };

  T.imperativo = {
    label: 'L\'impératif (tú)', level: 'A2',
    gen: { tenses: ['imperativo'], markers: [] },
    fiche: `
<p>Impératif affirmatif à <b>tú</b> = forme <b>él</b> du présent : habla, come, escribe, cierra, vuelve, pide.</p>
<p>8 irréguliers : <b>di</b> (decir), <b>haz</b> (hacer), <b>ve</b> (ir), <b>pon</b> (poner), <b>sal</b> (salir), <b>sé</b> (ser), <b>ten</b> (tener), <b>ven</b> (venir).</p>
<p>Les pronoms s'accrochent à la fin (+ accent si besoin) : <i>Corta la cebolla → <b>Córtala</b>. Pon el huevo → <b>Ponlo</b>.</i></p>
<p>Recette : <i>Pela las patatas, córtalas en rodajas y fríelas.</i></p>`,
    bank: [
      { q: '¡José! ___ las patatas en el horno. (poner)', a: ['pon'], expl: '« Poner » a un impératif court : pon. Les autres : haz, ven, di, sal, ten, ve, sé.', fr: 'José ! Mets les pommes de terre au four.' },
      { q: '___ lo que te digo. (hacer)', a: ['haz'], expl: '« Hacer » : impératif irrégulier « haz ».', fr: 'Fais ce que je te dis.' },
      { q: '___ la cebolla para ganar tiempo. (cortar)', a: ['corta'], expl: 'Verbe régulier : l’impératif tú = présent de « él » : corta.', fr: 'Coupe l’oignon pour gagner du temps.' },
      { q: '___ las patatas antes de freírlas. (pelar)', a: ['pela'], expl: 'Verbe régulier : l’impératif tú = présent de « él » : pela.', fr: 'Épluche les pommes de terre avant de les frire.' },
      { q: '___ aquí, por favor. (venir)', a: ['ven'], expl: '« Venir » : impératif irrégulier « ven ».', fr: 'Viens ici, s’il te plaît.' },
      { q: '___ la verdad. (decir)', a: ['di'], expl: '« Decir » : impératif irrégulier « di ».', fr: 'Dis la vérité.' },
      { q: '___ la puerta, hace frío. (cerrar)', a: ['cierra'], expl: '« Cerrar » diphtongue : l’impératif tú garde la forme du présent de « él » : cierra.', fr: 'Ferme la porte, il fait froid.' },
      { q: '___ una pizca de sal. (añadir)', a: ['añade'], expl: 'Verbe régulier en -ir : l’impératif tú = présent de « él » : añade.', fr: 'Ajoute une pincée de sel.' },
      { q: 'Corta la cebolla → ___ (avec pronom)', a: ['córtala'], expl: 'Pronom collé à l’impératif affirmatif ; l’accent écrit garde la syllabe forte : córtala.', fr: 'Coupe l’oignon. Coupe-le.' },
      { q: 'Pon el huevo en el plato → ___ en el plato.', hint: 'Impératif (tú) + pronom collé : le huevo → lo', a: ['ponlo'], expl: '« Pon » + « lo » : pas d’accent ajouté, la syllabe forte reste « pon ».', fr: 'Mets l’œuf dans l’assiette. Mets-le dans l’assiette.' },
      { q: '___ a la derecha en el semáforo. (girar)', a: ['gira'], expl: 'Verbe régulier : gira. Pour un itinéraire, l’impératif est la forme naturelle.', fr: 'Tourne à droite au feu.' },
      { q: '___ recto hasta la plaza. (seguir)', a: ['sigue'], expl: '« Seguir » : e devient i (sigue). « Seguir recto » : continuer tout droit.', fr: 'Continue tout droit jusqu’à la place.' },
    ],
    speak: ['Explica la receta de un plato que sabes cocinar.', 'Explica a un turista cómo ir de la estación al centro.'],
  };

  T.articulos = {
    label: 'Articles, genre & accords', level: 'A1',
    fiche: `
<p>Définis : <b>el</b>, <b>la</b>, <b>los</b>, <b>las</b>. Indéfinis : <b>un</b>, <b>una</b>, <b>unos</b>, <b>unas</b>.</p>
<p>En général : -o → masculin, -a → féminin. Pièges : <b>el</b> día, <b>el</b> mapa, <b>el</b> problema, <b>el</b> idioma, <b>el</b> agua (mais <i>el agua fría</i>), <b>la</b> mano, <b>la</b> foto, <b>la</b> moto. Mots en -ción/-dad → féminin (la canción, la ciudad).</p>
<p>Différences avec le français : <b>la</b> leche, <b>el</b> coche, <b>la</b> sal, <b>el</b> árbol, <b>la</b> nariz, <b>el</b> color, <b>el</b> dolor, <b>la</b> sangre.</p>
<p>L'adjectif s'accorde : <i>unas casas bonit<b>as</b>, los chicos simpátic<b>os</b></i>.</p>`,
    bank: [
      { q: '___ problema es difícil.', a: ['el'], opts: ['el', 'la'], expl: 'Les mots en -ma d’origine grecque sont masculins : el problema, el tema, el sistema.', fr: 'Le problème est difficile.' },
      { q: '___ leche está fría.', a: ['la'], opts: ['el', 'la'], expl: '« La leche » est féminin en espagnol, alors que « le lait » est masculin.', fr: 'Le lait est froid.' },
      { q: '___ coche de mi padre es rojo.', a: ['el'], opts: ['el', 'la'], expl: '« Coche » est masculin (el coche), alors que « la voiture » est féminin.', fr: 'La voiture de mon père est rouge.' },
      { q: 'Me encanta ___ canción.', a: ['esta'], opts: ['este', 'esta'], expl: '« Canción » est féminin, comme tous les mots en -ción : « esta canción ».', fr: 'J’adore cette chanson.' },
      { q: '___ día fue muy largo.', a: ['el'], opts: ['el', 'la'], expl: '« Día » finit en -a mais il est masculin : el día. Exception à retenir.', fr: 'La journée a été très longue.' },
      { q: '¿Me pasas ___ sal?', a: ['la'], opts: ['el', 'la'], expl: '« La sal » est féminin en espagnol, alors que « le sel » est masculin.', fr: 'Tu me passes le sel ?' },
      { q: '___ foto es muy bonita.', a: ['la'], opts: ['el', 'la'], expl: '« Foto » abrège « fotografía » et garde son féminin : la foto.', fr: 'La photo est très belle.' },
      { q: 'Las chicas son muy simpátic___.', a: ['as'], opts: ['os', 'as'], expl: '« Las chicas » est féminin pluriel : l’adjectif s’accorde en -as.', fr: 'Les filles sont très sympathiques.' },
      { q: '___ árbol es muy alto.', a: ['el'], opts: ['el', 'la'], expl: '« Árbol » est masculin : el árbol, comme « l’arbre ».', fr: 'L’arbre est très grand.' },
      { q: 'Madrid es una ciudad muy ___ (bonito).', a: ['bonita'], expl: '« Ciudad » est féminin, comme les mots en -dad : l’adjectif devient « bonita ».', fr: 'Madrid est une très belle ville.' },
      { q: 'Tengo ___ dolor de cabeza horrible.', a: ['un'], opts: ['un', 'una'], expl: '« Dolor » est masculin (el dolor), alors que « la douleur » est féminin.', fr: 'J’ai un mal de tête horrible.' },
      { q: '___ agua está fría.', a: ['el'], opts: ['el', 'la'], expl: 'Féminin, mais « el » devant un a- tonique.', fr: 'L’eau est froide.' },
    ],
    speak: ['Describe tu casa o tu piso: las habitaciones y los muebles.'],
  };

  T.registro = {
    label: 'Registre soutenu', level: 'B1',
    hint: 'Équivalent en registre soutenu',
    fiche: `
<p>Avec un encadrant, un jury ou dans un e-mail, on monte d'un cran. Trois leviers simples :</p>
<p><b>1. Usted</b> au lieu de tú (verbe à la 3e personne) : <i>¿<b>Podría</b> usted…? ¿<b>Le</b> parece bien…?</i> Le conditionnel adoucit : <i>quería</i> / <i>querría</i>, <i>podría</i>, <i>le agradecería</i>.</p>
<p><b>2. Connecteurs</b> plus précis :</p>
<table><tr><th>Courant</th><th>Soutenu</th></tr>
<tr><td>pero</td><td>sin embargo, no obstante</td></tr>
<tr><td>por eso</td><td>por consiguiente, por lo tanto</td></tr>
<tr><td>también</td><td>asimismo, igualmente</td></tr>
<tr><td>porque</td><td>dado que, puesto que, debido a</td></tr>
<tr><td>sobre (un tema)</td><td>en cuanto a, en lo que respecta a</td></tr>
<tr><td>para</td><td>a fin de, con el fin de</td></tr></table>
<p><b>3. Verbes précis</b> au lieu des verbes passe-partout :</p>
<table><tr><th>Courant</th><th>Soutenu</th></tr>
<tr><td>hacer (un estudio)</td><td>llevar a cabo, realizar</td></tr>
<tr><td>decir</td><td>señalar, afirmar, indicar</td></tr>
<tr><td>dar (datos)</td><td>proporcionar, aportar</td></tr>
<tr><td>conseguir</td><td>lograr, alcanzar</td></tr>
<tr><td>tener</td><td>disponer de, contar con</td></tr>
<tr><td>hablar de</td><td>abordar, tratar</td></tr></table>
<p>E-mail : <i>Estimado profesor Martínez:</i> (deux-points, pas de virgule) … <i>Quedo a su disposición. Un cordial saludo.</i></p>`,
    bank: [
      { q: 'Courant : « pero » → soutenu : ___', a: ['sin embargo', 'no obstante'], expl: '« Sin embargo » et « no obstante » remplacent « pero » à l’écrit, souvent en début de phrase.' },
      { q: 'Courant : « por eso » → soutenu : ___', a: ['por consiguiente', 'por lo tanto', 'en consecuencia'], expl: 'Conséquence, registre soutenu : « por consiguiente », « por lo tanto », « en consecuencia ».' },
      { q: 'Courant : « también » → soutenu : ___', a: ['asimismo', 'igualmente'], expl: '« Asimismo » ajoute un argument dans un texte formel.' },
      { q: 'Courant : « porque » (en début de phrase) → soutenu : ___', a: ['dado que', 'puesto que', 'ya que'], expl: 'En début de phrase, la cause s’exprime avec « dado que », « puesto que » ou « ya que ».' },
      { q: 'Hemos hecho un estudio → Hemos ___ un estudio.', hint: 'Synonyme soutenu de « hecho » (participe passé)', a: ['llevado a cabo', 'realizado', 'efectuado'], expl: '« Llevar a cabo » (mener à bien) est typique des mémoires. Participe : llevado a cabo.', fr: 'Nous avons réalisé une étude.' },
      { q: 'El autor dice que… → El autor ___ que…', hint: 'Synonyme soutenu de « dice » (présent, él)', a: ['señala', 'afirma', 'indica', 'sostiene'], expl: 'Pour citer un auteur : « señala », « afirma », « sostiene ». « Dice » fait trop oral.', fr: 'L’auteur souligne que…' },
      { q: 'El modelo da buenos resultados → El modelo ___ buenos resultados.', hint: 'Synonyme soutenu de « da » (présent, él)', a: ['proporciona', 'ofrece', 'aporta', 'obtiene'], expl: '« Proporcionar » (fournir) ou « ofrecer » sont plus précis que « dar ».', fr: 'Le modèle fournit de bons résultats.' },
      { q: 'Hemos conseguido mejorar la precisión → Hemos ___ mejorar la precisión.', hint: 'Synonyme soutenu de « conseguido » (participe passé)', a: ['logrado'], expl: '« Lograr » : parvenir à. Il se construit avec un infinitif, sans préposition.', fr: 'Nous sommes parvenus à améliorer la précision.' },
      { q: 'Tenemos tres conjuntos de datos → ___ de tres conjuntos de datos.', hint: 'Synonyme soutenu de « tenemos » (présent, nosotros)', a: ['disponemos', 'contamos'] , expl: 'Disponer de / contar con + nom.', fr: 'Nous disposons de trois jeux de données.' },
      { q: 'En este capítulo hablo de los resultados → En este capítulo ___ los resultados.', hint: 'Synonyme soutenu de « hablo de » (présent, yo)', a: ['abordo', 'trato', 'analizo', 'presento'], expl: '« Abordar » ou « tratar » un sujet : verbes transitifs, sans « de ».', fr: 'Dans ce chapitre, j’aborde les résultats.' },
      { q: '¿Puedes revisar mi borrador? (formel) → ¿___ usted revisar mi borrador?', hint: 'poder au conditionnel de politesse (usted)', a: ['podría'], expl: 'Le conditionnel « podría » adoucit la demande. Avec « usted » : 3e personne du singulier.', fr: 'Pourriez-vous relire mon brouillon ?' },
      { q: 'Je vous serais reconnaissant de me répondre → Le ___ que me respondiera.', hint: 'agradecer au conditionnel (yo)', a: ['agradecería'], expl: 'Formule polie : « le agradecería que » + subjonctif imparfait (respondiera).' },
      { q: 'Sobre la metodología… (soutenu) → En ___ a la metodología…', hint: 'Locution : « en ce qui concerne »', a: ['cuanto', 'lo que respecta'], expl: '« En cuanto a » : en ce qui concerne. Synonyme : « en lo que respecta a ».', fr: 'En ce qui concerne la méthodologie…' },
      { q: 'Para mejorar el modelo (soutenu) → A ___ de mejorar el modelo', hint: 'Locution : « afin de »', a: ['fin'], expl: '« A fin de » + infinitif : afin de.', fr: 'Afin d’améliorer le modèle.' },
      { q: 'Début d’un e-mail formel : « ___ profesor Martínez: »', hint: '« Cher » (adjectif, masculin)', a: ['estimado'], expl: 'Ouverture formelle : « Estimado » (ou « Estimada ») + titre + deux-points.' },
      { q: 'Fin d’un e-mail formel : « Quedo a su ___. Un cordial saludo. »', hint: '« Je reste à votre … »', a: ['disposición'], expl: '« Quedo a su disposición » : je reste à votre disposition. Formule de clôture classique.' },
    ],
    speak: ['Explica tu proyecto de TFE en registro formal, como si fuera ante un tribunal (1 minuto).', 'Deja un mensaje de voz formal a tu tutor para pedir una reunión.'],
  };

  // Points de grammaire disponibles + libellés des sujets utilisés par l'IA
  T.comparativos = {
    label: 'Comparer', level: 'A2',
    hint: 'Mot de comparaison : más, menos, tan, tanto, que, como, mejor, peor…',
    fiche: `
<p><b>Plus / moins</b> : <b>más</b> ou <b>menos</b> + adjectif + <b>que</b>. <i>Barcelona es <b>más</b> grande <b>que</b> Gante. El metro es <b>menos</b> caro <b>que</b> el taxi.</i></p>
<p><b>Aussi</b> : <b>tan</b> + adjectif ou adverbe + <b>como</b>. <i>Aquí es <b>tan</b> caro <b>como</b> en Bruselas.</i><br>
<b>Autant de</b> : <b>tanto, tanta, tantos, tantas</b> + nom + <b>como</b> (accordé avec le nom). <i>No tengo <b>tantos</b> datos <b>como</b> tú.</i> Avec un verbe : <i>Trabajo <b>tanto como</b> tú.</i></p>
<p><b>Irréguliers</b> : bueno → <b>mejor</b>, malo → <b>peor</b>, plus âgé → <b>mayor</b>, plus jeune → <b>menor</b>. On ne dit jamais « más bueno » pour « meilleur ».</p>
<p><b>Superlatif</b> : <b>el, la, los, las más</b> + adjectif (+ <b>de</b>). <i>Es el modelo <b>más</b> rápido <b>del</b> equipo.</i> Pour dire « très, très » : <b>-ísimo</b> (<i>carísimo, buenísima</i>).</p>
<p>Astuce : <b>más</b> et <b>menos</b> vont avec <b>que</b> ; <b>tan</b> et <b>tanto</b> vont avec <b>como</b>.</p>`,
    bank: [
      { q: 'Madrid es ___ grande que Barcelona.', a: ['más'], opts: ['más', 'tan'], expl: 'Supériorité : « más » + adjectif + « que ». « Tan » sert à l’égalité (tan… como).', fr: 'Madrid est plus grande que Barcelone.' },
      { q: 'Este piso es tan caro ___ el otro.', a: ['como'], opts: ['como', 'que'], expl: 'L’égalité se construit avec « tan… como », jamais « tan… que ».', fr: 'Cet appartement est aussi cher que l’autre.' },
      { q: 'Mi hermano tiene 25 años y yo 22: él es ___ que yo.', a: ['mayor'], hint: 'Comparatif irrégulier de l’âge (plus âgé)', expl: 'Pour l’âge : « mayor » (plus âgé) et « menor » (plus jeune), pas « más viejo ».', fr: 'Mon frère a 25 ans et moi 22 : il est plus âgé que moi.' },
      { q: 'Este modelo es ___ que el anterior: sus respuestas son más precisas.', a: ['mejor'], hint: 'Comparatif irrégulier de bueno', expl: '« Bueno » a un comparatif irrégulier : « mejor ». Pour la qualité, « más bueno » ne se dit pas.', fr: 'Ce modèle est meilleur que le précédent : ses réponses sont plus précises.' },
      { q: 'Hoy hace ___ calor como ayer.', a: ['tanto'], opts: ['tanto', 'tan'], expl: 'Devant un nom (calor), tanto.', fr: 'Aujourd’hui, il fait aussi chaud qu’hier.' },
      { q: 'No tengo ___ experiencia como tú.', a: ['tanta'], hint: 'Égalité devant un nom féminin (experiencia)', expl: 'Égalité devant un nom : « tanto » s’accorde. « Experiencia » est féminin singulier : « tanta ».', fr: 'Je n’ai pas autant d’expérience que toi.' },
      { q: 'El Barça es el equipo más fuerte ___ la liga.', a: ['de'], opts: ['de', 'que'], expl: 'Superlatif : el más… de.', fr: 'Le Barça est l’équipe la plus forte du championnat.' },
      { q: 'Esta paella está ___: ¡quiero más!', a: ['buenísima', 'riquísima'], hint: 'bueno ou rico avec -ísimo (paella : féminin)', expl: '« -ísimo » s’accorde avec « paella » : « buenísima ». Avec « rico », le c devient qu : riquísima.', fr: 'Cette paella est délicieuse : j’en veux encore !' },
      { q: 'El metro es ___ rápido que el autobús.', a: ['más'], hint: 'Supériorité', expl: 'Supériorité : « más rápido que ».', fr: 'Le métro est plus rapide que le bus.' },
      { q: 'Hoy me encuentro ___ que ayer: tengo fiebre.', a: ['peor'], hint: 'Comparatif irrégulier de mal (moins bien)', expl: '« Mal » a un comparatif irrégulier : « peor ». « Más mal » ne se dit pas.', fr: 'Aujourd’hui, je me sens plus mal qu’hier : j’ai de la fièvre.' },
      { q: 'Trabajo tanto ___ mis compañeros.', a: ['como'], opts: ['como', 'que'], expl: 'Égalité avec un verbe : verbe + « tanto como ». Toujours « como ».', fr: 'Je travaille autant que mes collègues.' },
      { q: 'Gante es ___ grande que Bruselas.', a: ['menos'], hint: 'Infériorité', expl: 'Infériorité : « menos » + adjectif + « que ». Gand est plus petite que Bruxelles.', fr: 'Gand est moins grande que Bruxelles.' },
    ],
    speak: ['Compara tu ciudad con Barcelona: el tamaño, los precios, el clima.', 'Compara dos modelos de lenguaje que conoces: ¿cuál es mejor y por qué?', '¿Quién es el mejor jugador de la historia del Barça? Defiende tu opinión.'],
  };

  T.pronombres = {
    label: 'Les pronoms compléments', level: 'A2',
    hint: 'Pronom complément : lo, la, los, las, le, les, me, te, nos, se',
    fiche: `
<p><b>COD</b> (on répond à « quoi ? » ou « qui ? ») : <b>lo</b> (masculin), <b>la</b> (féminin), <b>los</b>, <b>las</b>.<br>
<i>¿El informe? <b>Lo</b> tengo aquí. ¿Las gafas? No <b>las</b> encuentro.</i></p>
<p><b>COI</b> (« à qui ? ») : <b>le</b>, <b>les</b>. <i><b>Le</b> escribo un correo a mi tutor.</i></p>
<p><b>Me, te, nos, os</b> servent dans les deux cas : <i><b>Te</b> llamo mañana. ¿<b>Me</b> ayudas?</i></p>
<p><b>Place</b> : devant le verbe conjugué, comme en français. Mais le pronom se <b>colle à la fin</b> d'un infinitif, d'un gérondif ou d'un impératif affirmatif : <i>Voy a enviar<b>lo</b>. Estoy leyéndo<b>lo</b>. ¡Ayúda<b>me</b>!</i></p>
<p><b>Deux pronoms</b> : la personne d'abord, la chose ensuite. Et <b>le</b> ou <b>les</b> devient <b>se</b> devant lo, la, los, las : <i><b>Se lo</b> doy</i> (je le lui donne), jamais « le lo ».</p>`,
    bank: [
      { q: '¿Tienes el informe?\nSí, ___ tengo aquí.', a: ['lo'], hint: 'Pronom COD qui remplace « el informe »', expl: '« El informe » est COD masculin singulier : « lo », placé avant le verbe conjugué.', fr: 'Tu as le rapport ? Oui, je l’ai ici.' },
      { q: '¿Has visto a Marta?\nNo, no ___ he visto hoy.', a: ['la'], hint: 'Pronom COD qui remplace « Marta »', expl: 'Marta est COD féminin : « la ». Le « a » personnel disparaît avec le pronom.', fr: 'Tu as vu Marta ? Non, je ne l’ai pas vue aujourd’hui.' },
      { q: '¿Dónde están mis llaves?\nNo sé, no ___ encuentro.', a: ['las'], hint: 'Pronom COD qui remplace « mis llaves »', expl: '« Mis llaves » est COD féminin pluriel : « las ».', fr: 'Où sont mes clés ? Je ne sais pas, je ne les trouve pas.' },
      { q: 'Mañana ___ escribo un correo a mi tutor.', a: ['le'], hint: 'Pronom COI : « à mon encadrant »', expl: '« À mon encadrant » est un COI : « le », pour lui comme pour elle.', fr: 'Demain, j’écris un courriel à mon encadrant.' },
      { q: '¿Qué ___ regalas a tus padres en Navidad?', a: ['les'], hint: 'Pronom COI : « à tes parents »', expl: 'COI pluriel (à tes parents) : « les ». L’espagnol garde souvent les deux : « les regalas a tus padres ».', fr: 'Qu’offres-tu à tes parents à Noël ?' },
      { q: '¿Me ayudas con la presentación?\nClaro, ___ ayudo.', a: ['te'], hint: 'Pronom : « je t’aide »', expl: '« Ayudar a alguien » : la personne aidée, toi, devient « te ».', fr: 'Tu m’aides pour la présentation ? Bien sûr, je t’aide.' },
      { q: 'El código no funciona. Voy a ___ esta tarde.', a: ['revisarlo'], hint: 'revisar + pronom COD collé à la fin (el código)', expl: 'Avec un infinitif, le pronom se colle à la fin : « revisarlo ». « Lo voy a revisar » est aussi correct.', fr: 'Le code ne fonctionne pas. Je vais le vérifier cet après-midi.' },
      { q: '¿Le das el libro a Pablo?\nSí, ___ doy mañana.', a: ['se lo'], hint: 'Deux pronoms : « à lui » + « el libro »', expl: 'Le + lo devient se lo.', fr: 'Tu donnes le livre à Pablo ? Oui, je le lui donne demain.' },
      { q: '¿Me envías las diapositivas?\nSí, ahora ___ envío.', a: ['te las'], hint: 'Deux pronoms : « à toi » + « las diapositivas »', expl: 'COI avant COD : « te » (à toi), puis « las » (les diapositives), avant le verbe conjugué.', fr: 'Tu m’envoies les diapositives ? Oui, je te les envoie tout de suite.' },
      { q: '¿Las facturas? ___, por favor.', a: ['fírmalas'], hint: 'firmar à l’impératif (tú) + pronom collé (las facturas)', expl: 'À l’impératif affirmatif, le pronom se colle au verbe ; l’accent écrit garde la syllabe forte : fírmalas.', fr: 'Les factures ? Signe-les, s’il te plaît.' },
      { q: '___ lo explico a mi hermano.', a: ['se'], opts: ['se', 'le'], expl: 'Devant lo, le devient se.', fr: 'Je l’explique à mon frère.' },
      { q: 'Estoy leyendo el artículo. → Estoy ___.', a: ['leyéndolo'], hint: 'leyendo + pronom COD collé (el artículo)', expl: 'Pronom collé au gérondif : on ajoute un accent pour garder la syllabe forte : leyéndolo.', fr: 'Je suis en train de lire l’article. Je suis en train de le lire.' },
    ],
    speak: ['¿Qué haces con tus apuntes después de clase? Responde con lo, la, los, las.', '¿Qué les regalas a tu familia y a tus amigos en Navidad?', 'Explica cómo preparas una presentación: la escribo, la reviso, se la envío a mi tutor…'],
  };

  T.subjuntivo = {
    label: 'Le subjonctif présent', level: 'B1',
    hint: 'Verbe au présent du subjonctif',
    fiche: `
<p><b>Formation</b> : pars du <i>yo</i> du présent, enlève le -o et <b>échange la voyelle</b> : les verbes en -ar prennent un <b>e</b>, les verbes en -er et -ir prennent un <b>a</b>.</p>
<table><tr><th></th><th>hablar</th><th>comer</th><th>tener (tengo)</th></tr>
<tr><td>yo</td><td>hable</td><td>coma</td><td>tenga</td></tr>
<tr><td>tú</td><td>hables</td><td>comas</td><td>tengas</td></tr>
<tr><td>él/ella/usted</td><td>hable</td><td>coma</td><td>tenga</td></tr>
<tr><td>nosotros</td><td>hablemos</td><td>comamos</td><td>tengamos</td></tr>
<tr><td>vosotros</td><td>habléis</td><td>comáis</td><td>tengáis</td></tr>
<tr><td>ellos/ustedes</td><td>hablen</td><td>coman</td><td>tengan</td></tr></table>
<p>Irréguliers à connaître : <b>ser</b> → sea, <b>estar</b> → esté, <b>ir</b> → vaya, <b>haber</b> → haya, <b>saber</b> → sepa, <b>dar</b> → dé.</p>
<p><b>Quand ?</b> Après un souhait ou une demande adressés à quelqu'un d'autre (<i>quiero que, espero que, ojalá</i>), une émotion (<i>me alegra que</i>), un doute (<i>no creo que</i>), un but (<i>para que</i>), et <b>cuando</b> + futur : <i>Cuando <b>llegue</b>, te llamo.</i></p>
<p>Astuce : même sujet → infinitif (<i>Quiero ir</i>) ; deux sujets différents → que + subjonctif (<i>Quiero que <b>vengas</b></i>). Comme en français.</p>`,
    bank: [
      { q: 'Quiero que tú (venir) ___ a la reunión.', a: ['vengas'], expl: 'Volonté avec deux sujets différents (yo quiero, tú vienes) : « que » + subjonctif.', fr: 'Je veux que tu viennes à la réunion.' },
      { q: 'Espero que el modelo (funcionar) ___ mañana.', a: ['funcione'], expl: '« Esperar que » + subjonctif : un souhait, pas un fait.', fr: 'J’espère que le modèle fonctionnera demain.' },
      { q: 'Ojalá (ganar) ___ el Barça esta noche.', a: ['gane'], expl: '« Ojalá » est toujours suivi du subjonctif.', fr: 'Pourvu que le Barça gagne ce soir !' },
      { q: 'Cuando (llegar, yo) ___ a Barcelona, te llamo.', a: ['llegue'], expl: '« Cuando » + action future : subjonctif présent, jamais le futur.', fr: 'Quand j’arriverai à Barcelone, je t’appelle.' },
      { q: 'Te lo explico para que lo (entender, tú) ___.', a: ['entiendas'], expl: '« Para que » (but, avec un autre sujet) est toujours suivi du subjonctif.', fr: 'Je te l’explique pour que tu le comprennes.' },
      { q: 'Mi tutor quiere que (ser, yo) ___ más concreto.', a: ['sea'], expl: 'Volonté de quelqu’un sur un autre sujet : « quiere que » + subjonctif. « Ser » : sea.', fr: 'Mon encadrant veut que je sois plus concret.' },
      { q: 'Me alegra que (estar, vosotros) ___ aquí.', a: ['estéis'], expl: 'Sentiment (me alegra que) + subjonctif. « Estar », vosotros : estéis.', fr: 'Je suis content que vous soyez ici.' },
      { q: 'No creo que (haber) ___ un error en los datos.', a: ['haya'], expl: '« No creo que » exprime un doute : subjonctif. « Haber » : haya.', fr: 'Je ne crois pas qu’il y ait une erreur dans les données.' },
      { q: 'Es importante que (saber, tú) ___ explicar tu método.', a: ['sepas'], expl: 'Jugement impersonnel (es importante que) + subjonctif. « Saber » : sepas.', fr: 'Il est important que tu saches expliquer ta méthode.' },
      { q: 'Quiero ___ a la playa este fin de semana.', a: ['ir'], opts: ['ir', 'vaya'], expl: 'Un seul sujet (yo) : infinitif.', fr: 'Je veux aller à la plage ce week-end.' },
      { q: 'Quiero que mis padres ___ a verme.', a: ['vengan'], opts: ['vienen', 'vengan'], expl: 'Deux sujets différents : que + subjonctif.', fr: 'Je veux que mes parents viennent me voir.' },
      { q: 'Cuando (tener, yo) ___ tiempo, leeré tu artículo.', a: ['tenga'], expl: 'Futur après « cuando » : subjonctif présent. « Tener » : tenga.', fr: 'Quand j’aurai le temps, je lirai ton article.' },
    ],
    speak: ['¿Qué esperas de tu Erasmus? Usa « espero que… » tres veces.', 'Da tres consejos a un nuevo estudiante Erasmus: « te recomiendo que… ».', 'Ojalá… : di tres deseos para este año.'],
  };

  const ORDER = ['presente', 'ser_estar', 'gustar', 'articulos', 'interrogativos', 'preposiciones', 'comparativos', 'gerundio', 'perfecto', 'pronombres', 'indefinido', 'imperfecto', 'contraste_pasados', 'futuro', 'imperativo', 'por_para', 'subjuntivo', 'registro'];
  const EXTRA_TOPICS = { vocabulario: 'Vocabulaire', pronunciacion: 'Prononciation', otro: 'Autre' };

  global.GRAMMAR = { TOPICS: T, ORDER, EXTRA_TOPICS };
})(typeof window !== 'undefined' ? window : globalThis);
