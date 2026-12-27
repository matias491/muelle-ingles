// Contenido de Muelle. Para sumar frases: agregarlas SIEMPRE AL FINAL de cada lista
// (el progreso se guarda por posición; si se intercalan, se mezcla).
// Cada frase: [quién la dice, inglés, español].  'y' = la decís vos, 't' = la dice el turista.

const SITUACIONES = [
  { id: 'bienv', bandera: 'W', nombre: 'Dar la bienvenida', frases: [
    ['y', 'Welcome to the island!', '¡Bienvenidos a la isla!'],
    ['y', 'How was your trip?', '¿Cómo estuvo el viaje?'],
    ['t', 'We just got here this morning.', 'Llegamos recién esta mañana.'],
    ['y', 'Is this your first time here?', '¿Es la primera vez que vienen?'],
    ['y', 'How long are you staying?', '¿Cuánto tiempo se quedan?'],
    ['t', "We're only here for the day.", 'Venimos solo por el día.'],
    ['y', 'Let me know if you need anything.', 'Avisame si necesitás algo.'],
    ['t', "We'd love to look around first.", 'Primero nos gustaría dar una vuelta.'],
    ['y', 'Take your time, no rush.', 'Tranquilos, sin apuro.'],
    ['y', 'Can I give you a hand with your bags?', '¿Te ayudo con los bolsos?'],
    ['t', "We're supposed to meet our group here.", 'Se supone que nos encontramos acá con nuestro grupo.'],
    ['y', "I'll be with you in a minute.", 'Enseguida estoy con ustedes.'],
  ]},
  { id: 'entender', bandera: 'K', nombre: 'Cuando no entendés', frases: [
    ['y', 'Sorry, could you say that again?', 'Perdón, ¿me lo repetís?'],
    ['y', 'Could you speak a bit slower, please?', '¿Podés hablar un poco más despacio?'],
    ['y', "Sorry, I didn't catch that.", 'Perdón, no llegué a entender eso.'],
    ['t', 'Do you know what I mean?', '¿Me entendés lo que quiero decir?'],
    ['y', 'What do you mean by that?', '¿Qué querés decir con eso?'],
    ['y', 'So you need two tickets, right?', 'Entonces necesitás dos pasajes, ¿no?'],
    ['y', 'How do you say this in English?', '¿Cómo se dice esto en inglés?'],
    ['t', "Never mind, I'll figure it out.", 'No importa, ya me voy a arreglar.'],
    ['y', 'Let me check and get back to you.', 'Dejame averiguar y te digo.'],
    ['y', "I'm not sure, but I can find out.", 'No estoy seguro, pero lo averiguo.'],
    ['t', 'Sorry, I was talking too fast.', 'Perdón, estaba hablando muy rápido.'],
    ['y', 'Can you show me on your phone?', '¿Me lo mostrás en el celular?'],
  ]},
  { id: 'lugar', bandera: 'P', nombre: 'Indicar cómo llegar', frases: [
    ['t', 'How do we get to the beach from here?', '¿Cómo llegamos a la playa desde acá?'],
    ['y', "It's about a ten-minute walk.", 'Son unos diez minutos caminando.'],
    ['y', 'Go straight until you see the dock.', 'Seguí derecho hasta ver el muelle.'],
    ['y', 'Turn left at the corner.', 'Doblá a la izquierda en la esquina.'],
    ['t', 'Is it within walking distance?', '¿Se puede ir caminando?'],
    ['y', "You can't miss it.", 'No te podés perder, se ve enseguida.'],
    ['y', "It's right next to the restaurant.", 'Está justo al lado del restaurante.'],
    ['t', "I think we're lost.", 'Me parece que estamos perdidos.'],
    ['y', "I'm heading that way, come with me.", 'Voy para ese lado, vengan conmigo.'],
    ['y', "It's on the other side of the island.", 'Está del otro lado de la isla.'],
    ['t', 'Is there a shortcut?', '¿Hay algún camino más corto?'],
    ['y', 'Follow the path and stay on the right.', 'Seguí el sendero y mantenete a la derecha.'],
  ]},
  { id: 'barco', bandera: 'H', nombre: 'Barcos y horarios', frases: [
    ['t', 'What time does the last boat leave?', '¿A qué hora sale el último barco?'],
    ['y', 'The last boat leaves at six.', 'El último barco sale a las seis.'],
    ['y', 'Please be here fifteen minutes early.', 'Por favor, estén acá quince minutos antes.'],
    ['t', 'Do we need to book in advance?', '¿Hay que reservar con anticipación?'],
    ['y', 'It runs every hour.', 'Sale cada una hora.'],
    ['y', 'The boat is running a bit late.', 'El barco viene un poco atrasado.'],
    ['t', 'We missed our boat.', 'Perdimos el barco.'],
    ['y', "Don't worry, there's another one at four.", 'No te preocupes, hay otro a las cuatro.'],
    ['y', 'It depends on the weather.', 'Depende del clima.'],
    ['t', 'How long does it take to get there?', '¿Cuánto se tarda en llegar?'],
    ['y', 'Watch your step getting on.', 'Cuidado al subir.'],
    ['y', "Today's trips have been cancelled.", 'Las salidas de hoy se cancelaron.'],
  ]},
  { id: 'comida', bandera: 'C', nombre: 'Comida y bebida', frases: [
    ['y', 'Are you ready to order?', '¿Ya saben qué van a pedir?'],
    ['t', 'What do you recommend?', '¿Qué me recomendás?'],
    ['y', 'The fish is really fresh today.', 'El pescado hoy está fresquísimo.'],
    ['t', "I'm allergic to seafood.", 'Soy alérgico a los mariscos.'],
    ['y', 'Do you have any allergies?', '¿Tienen alguna alergia?'],
    ['y', 'Would you like anything else?', '¿Algo más?'],
    ['t', 'Could we get the check, please?', '¿Nos traés la cuenta, por favor?'],
    ['y', "I'm sorry, we're out of that.", 'Disculpá, de eso no nos queda.'],
    ['y', 'It comes with rice or salad.', 'Viene con arroz o ensalada.'],
    ['t', 'Can I have it without onions?', '¿Puede ser sin cebolla?'],
    ['y', "It's a bit spicy, is that okay?", 'Es un poco picante, ¿está bien?'],
    ['t', "We're still deciding.", 'Todavía estamos eligiendo.'],
  ]},
  { id: 'pagos', bandera: 'U', nombre: 'Precios y pagos', frases: [
    ['t', 'How much is it per person?', '¿Cuánto sale por persona?'],
    ['y', "It's twenty dollars each.", 'Son veinte dólares cada uno.'],
    ['t', 'Do you take cards?', '¿Aceptan tarjeta?'],
    ['y', 'Sorry, we only take cash.', 'Disculpá, solo efectivo.'],
    ['y', 'Kids under six get in free.', 'Los menores de seis no pagan.'],
    ['t', "That's more than I expected.", 'Es más de lo que esperaba.'],
    ['y', 'Lunch is included in the price.', 'El almuerzo está incluido en el precio.'],
    ['y', "Here's your change.", 'Acá tenés tu vuelto.'],
    ['t', 'Is there an ATM around here?', '¿Hay un cajero por acá?'],
    ['y', 'The card was declined. Do you have another one?', 'La tarjeta salió rechazada. ¿Tenés otra?'],
    ['y', 'Would you like a receipt?', '¿Querés el recibo?'],
    ['t', 'Can we split it?', '¿Podemos pagar por separado?'],
  ]},
  { id: 'clima', bandera: 'S', nombre: 'Playa y clima', frases: [
    ['y', "It's a beautiful day for the beach.", 'Es un día hermoso para la playa.'],
    ['t', "Is it safe to swim here?", '¿Es seguro nadar acá?'],
    ['y', 'The current is strong today.', 'Hoy la corriente está fuerte.'],
    ['y', "Don't forget to put on sunscreen.", 'No te olvides de ponerte protector.'],
    ['t', 'Is it supposed to rain later?', '¿Está anunciado que llueva más tarde?'],
    ['y', 'It should clear up this afternoon.', 'A la tarde debería despejar.'],
    ['t', 'Can we rent snorkels here?', '¿Se pueden alquilar snorkels acá?'],
    ['y', 'The water is calmer on that side.', 'De ese lado el agua está más tranquila.'],
    ['y', "It gets windy in the evening.", 'Al atardecer se levanta viento.'],
    ['t', "It's boiling out here!", '¡Hace un calor terrible!'],
    ['y', 'The best time to go is early morning.', 'El mejor momento para ir es bien temprano.'],
    ['t', 'Where can we find some shade?', '¿Dónde podemos encontrar sombra?'],
  ]},
  { id: 'recom', bandera: 'G', nombre: 'Recomendar', frases: [
    ['t', 'What is there to do around here?', '¿Qué se puede hacer por acá?'],
    ['y', 'If I were you, I would go early.', 'Yo que vos, iría temprano.'],
    ['y', 'You should try the local food.', 'Tendrías que probar la comida de acá.'],
    ['t', 'Is it worth it?', '¿Vale la pena?'],
    ['y', "It's totally worth it.", 'Vale totalmente la pena.'],
    ['y', 'Most people love the sunset from there.', 'A casi todos les encanta el atardecer desde ahí.'],
    ['t', "We're looking for something quieter.", 'Buscamos algo más tranquilo.'],
    ['y', 'What kind of things do you like?', '¿Qué tipo de cosas les gustan?'],
    ['y', 'It gets crowded on weekends.', 'Los fines de semana se llena.'],
    ['t', 'Where do the locals go?', '¿A dónde va la gente de acá?'],
    ['y', "It's my favorite place on the island.", 'Es mi lugar preferido de la isla.'],
    ['y', 'You could do both in one day.', 'Podrían hacer las dos cosas en un día.'],
  ]},
  { id: 'charla', bandera: 'D', nombre: 'Charlar un rato', frases: [
    ['y', 'Where are you guys from?', '¿De dónde son?'],
    ['t', 'Have you lived here all your life?', '¿Viviste acá toda tu vida?'],
    ['y', "I've been working here for two years.", 'Trabajo acá hace dos años.'],
    ['y', "I've never been there, what's it like?", 'Nunca fui, ¿cómo es?'],
    ['t', 'What do you do in the off-season?', '¿Qué hacés en temporada baja?'],
    ['y', "It's quiet, but I enjoy it.", 'Es tranquilo, pero lo disfruto.'],
    ['t', 'You must love living here.', 'Te debe encantar vivir acá.'],
    ['y', "I'm still working on my English.", 'Todavía estoy mejorando mi inglés.'],
    ['t', 'Your English is really good!', '¡Hablás muy bien inglés!'],
    ['y', 'What do you do for a living?', '¿A qué te dedicás?'],
    ['y', 'What have you liked most so far?', '¿Qué es lo que más les gustó hasta ahora?'],
    ['y', 'It was really nice talking to you.', 'Fue muy lindo charlar con vos.'],
  ]},
  { id: 'reglas', bandera: 'B', nombre: 'Poner límites con amabilidad', frases: [
    ['y', "I'm afraid you can't go in there.", 'Lamentablemente no se puede entrar ahí.'],
    ['t', 'Are we allowed to take pictures?', '¿Se pueden sacar fotos?'],
    ['y', 'Would you mind moving over there?', '¿Te molestaría correrte para allá?'],
    ['y', 'Please keep your life jacket on.', 'Por favor, no se saquen el chaleco salvavidas.'],
    ['t', "Sorry, we didn't know.", 'Perdón, no sabíamos.'],
    ['y', "No problem, it happens all the time.", 'No hay problema, pasa siempre.'],
    ['y', 'Please take your trash with you.', 'Por favor, llévense la basura.'],
    ['y', "It's for your own safety.", 'Es por su propia seguridad.'],
    ['t', 'Can we leave our stuff here?', '¿Podemos dejar nuestras cosas acá?'],
    ['y', "Please don't feed the animals.", 'Por favor, no alimenten a los animales.'],
    ['y', "We're about to close.", 'Estamos por cerrar.'],
    ['y', "I wish I could, but it's not up to me.", 'Ojalá pudiera, pero no depende de mí.'],
  ]},
  { id: 'problemas', bandera: 'E', nombre: 'Resolver quejas', frases: [
    ['t', "There's something wrong with the shower.", 'Hay un problema con la ducha.'],
    ['y', "I'm so sorry about that.", 'Te pido mil disculpas por eso.'],
    ['y', "I'll take care of it right away.", 'Me ocupo ahora mismo.'],
    ['t', 'This is not what we booked.', 'Esto no es lo que reservamos.'],
    ['y', 'Let me see what I can do.', 'Dejame ver qué puedo hacer.'],
    ['y', 'Can I see your booking, please?', '¿Me mostrás la reserva, por favor?'],
    ['t', "We've been waiting for an hour.", 'Hace una hora que estamos esperando.'],
    ['y', 'Thank you for your patience.', 'Gracias por la paciencia.'],
    ['t', "I'd like my money back.", 'Quiero que me devuelvan la plata.'],
    ['y', 'I understand, let me call my manager.', 'Entiendo, dejame llamar al encargado.'],
    ['y', 'It should be fixed by tonight.', 'Para esta noche debería estar arreglado.'],
    ['y', 'Is everything okay now?', '¿Ahora está todo bien?'],
  ]},
  { id: 'emerg', bandera: 'V', nombre: 'Salud y emergencias', frases: [
    ['t', 'My son got stung by something.', 'A mi hijo lo picó algo.'],
    ['y', 'Are you all right?', '¿Estás bien?'],
    ['y', 'Where does it hurt?', '¿Dónde te duele?'],
    ['y', 'Stay calm, help is on the way.', 'Tranquilo, la ayuda está en camino.'],
    ['t', 'I feel dizzy.', 'Estoy mareado.'],
    ['y', 'Sit down and drink some water.', 'Sentate y tomá un poco de agua.'],
    ['t', "I can't find my daughter.", 'No encuentro a mi hija.'],
    ['y', 'What is she wearing?', '¿Qué ropa tiene puesta?'],
    ['y', "I'm calling a doctor right now.", 'Estoy llamando a un médico ahora mismo.'],
    ['t', 'I lost my passport.', 'Perdí el pasaporte.'],
    ['y', 'When did you last see it?', '¿Cuándo lo viste por última vez?'],
    ['t', 'Is there a pharmacy nearby?', '¿Hay una farmacia cerca?'],
  ]},
];

// Errores típicos de los que hablamos español: [lo que sale, cómo se dice, por qué]
const NATURAL = [
  ['I have 30 years.', "I'm 30.", 'La edad va con "to be", no con "have".'],
  ['I work here since two years.', "I've been working here for two years.", 'Algo que empezó antes y sigue: "I\'ve been …ing" + "for" + cantidad de tiempo.'],
  ['The people is very friendly.', 'The people are very friendly.', '"People" es plural: people are, people have, people like.'],
  ['Do you want that I help you?', 'Do you want me to help you?', 'Después de "want" va la persona y "to": want me to, want him to.'],
  ['Is very hot today.', "It's very hot today.", 'En inglés no se puede omitir el sujeto: siempre "it".'],
  ['I am agree.', 'I agree.', '"Agree" ya es verbo, no lleva "am".'],
  ['How do you call this?', 'What do you call this?', 'Para preguntar el nombre de algo se usa "what".'],
  ['Explain me the problem.', 'Explain the problem to me.', '"Explain" no lleva la persona pegada: explain something TO someone.'],
  ['I will ask to my boss.', "I'll ask my boss.", '"Ask" va directo a la persona, sin "to".'],
  ['You can to swim here.', 'You can swim here.', 'Después de can, should, must y will no va "to".'],
  ["The boat don't leave today.", "The boat doesn't leave today.", 'Con he, she, it: "doesn\'t".'],
  ['It depends of the wind.', 'It depends on the wind.', 'Se dice "depend ON".'],
  ["I didn't went yesterday.", "I didn't go yesterday.", 'El "did" ya marca el pasado; el verbo queda igual.'],
  ['More cheap.', 'Cheaper.', 'Adjetivo corto + "-er": cheaper, faster, closer.'],
  ['I can tell you where is.', 'I can tell you where it is.', 'Adentro de otra frase el orden cambia: "where it is".'],
  ['We are open the Mondays.', "We're open on Mondays.", 'Los días van con "on" y sin "the".'],
  ['In the night is quiet.', "It's quiet at night.", 'Se dice "at night", pero "in the morning" e "in the afternoon".'],
  ['I have a doubt.', 'I have a question.', '"Doubt" es desconfiar. Una duda para preguntar es "question".'],
  ['I recommend you to go early.', 'I recommend going early.', '"Recommend" + "-ing". Más simple todavía: "You should go early".'],
  ['What do you want?', 'What can I get you?', 'Es correcto, pero suena seco. Atendiendo, "What can I get you?" es mucho más amable.'],
];

// Charlas: en cada turno habla el turista y elegís la respuesta.
// La primera opción es siempre la mejor (la app las mezcla).
const CHARLAS = [
  { id: 'c1', titulo: 'Recién bajados del barco', lugar: 'Una pareja mira para todos lados en el muelle.', turnos: [
    { t: "Hi there! We just got off the boat and we have no idea where to start.", es: '¡Hola! Recién bajamos del barco y no tenemos idea por dónde empezar.', o: [
      ['Welcome! How long are you staying?', 'Saludás y preguntás lo que necesitás para poder ayudarlos.'],
      ['Welcome! How much time you stay?', 'Se entiende, pero falta "are": How long are you staying?'],
      ['Yes, the boat is there.', 'No preguntaron por el barco: "no idea where to start" es que no saben por dónde empezar.']]},
    { t: "Just until tomorrow, so we want to make the most of it.", es: 'Solo hasta mañana, así que queremos aprovecharlo al máximo.', o: [
      ["Then you should see the sunset tonight. It's totally worth it.", '"You should" es la forma más natural de recomendar.'],
      ['Then I recommend you to see the sunset.', 'Después de "recommend" no va "you to". Más fácil: You should see…'],
      ['Tomorrow is closed.', '"Make the most of it" es aprovechar al máximo, no preguntaron si abre.']]},
    { t: "Oh, lovely! Is it far? We've got quite a lot of luggage.", es: '¡Qué lindo! ¿Queda lejos? Tenemos bastante equipaje.', o: [
      ["It's a ten-minute walk, but you can leave your bags here.", 'Contestás la pregunta y resolvés el problema de las valijas.'],
      ['Is ten minutes walking, you can leave your bags.', 'Falta el "it": It\'s a ten-minute walk.'],
      ['No, there is no luggage.', '"Luggage" es equipaje: te cuentan que vienen cargados.']]},
    { t: "You're a lifesaver, thank you!", es: '¡Nos salvaste, gracias!', o: [
      ['No worries! Enjoy your stay.', 'Cierre perfecto: relajado y amable.'],
      ['Of nothing.', 'Es traducción literal de "de nada". Usá "No worries" o "You\'re welcome".'],
      ['I am not a lifesaver.', '"You\'re a lifesaver" es una expresión: "me salvaste".']]},
  ]},
  { id: 'c2', titulo: 'Se les fue el barco', lugar: 'Una familia llega corriendo y el barco ya salió.', turnos: [
    { t: "Oh no, was that our boat? We're supposed to be back at the hotel by five!", es: '¡Uy, no! ¿Ese era nuestro barco? ¡Tenemos que estar en el hotel a las cinco!', o: [
      ["Don't worry, there's another one at four.", 'Primero calmás y después das la solución.'],
      ["Don't worry, have another at four.", '"Hay" es "there is", no "have".'],
      ['Yes, it was. Goodbye!', 'Es verdad, pero los dejás sin solución.']]},
    { t: "Phew! Do we have to buy new tickets?", es: '¡Uf! ¿Tenemos que comprar pasajes nuevos?', o: [
      ["Let me check, but I think you can use the same ones.", 'Si no estás seguro, "let me check" te da tiempo y suena profesional.'],
      ['I think that you can to use the same.', 'Después de "can" no va "to".'],
      ['Yes, tickets.', 'Queda cortante y no se sabe si tienen que pagar otra vez.']]},
    { t: "Great. Is there somewhere we can grab a bite while we wait?", es: 'Genial. ¿Hay algún lugar para comer algo mientras esperamos?', o: [
      ["Sure, there's a café right next to the dock.", '"Grab a bite" es comer algo rápido. Respuesta clara y completa.'],
      ['Sure, is a café next to the dock.', 'Falta "there\'s": There\'s a café…'],
      ['Be careful, nothing bites here.', '"Bite" también es mordida, pero acá "grab a bite" es comer algo.']]},
    { t: "Perfect. When should we be back here?", es: 'Perfecto. ¿A qué hora tenemos que volver acá?', o: [
      ['Please be here fifteen minutes early.', 'Claro y amable.'],
      ['You must come before fifteen minutes.', '"Must" suena a orden, y "before fifteen minutes" no se entiende.'],
      ['Four back.', 'Falta armar la frase: "Be back by a quarter to four".']]},
  ]},
  { id: 'c3', titulo: 'Alergia en la mesa', lugar: 'Una clienta duda con el menú en la mano.', turnos: [
    { t: "Everything looks amazing. What would you go for?", es: 'Todo se ve increíble. ¿Vos qué pedirías?', o: [
      ["I'd go for the fish. It's really fresh today.", 'Usás sus mismas palabras: "I\'d go for…". Suena muy natural.'],
      ['I recommend you the fish, is very fresh.', 'Se entiende. Mejor: "I\'d go for the fish, it\'s really fresh".'],
      ['I go to the kitchen.', '"Go for" es elegir, no ir a un lugar.']]},
    { t: "Sounds good, but I'm allergic to shellfish. Would that be a problem?", es: 'Suena bien, pero soy alérgica a los mariscos. ¿Sería un problema?', o: [
      ['Thanks for telling me. Let me check with the kitchen.', 'Con las alergias nunca se adivina: se consulta.'],
      ['No problem, I think.', 'Con una alergia, "I think" es riesgoso. Mejor consultar.'],
      ['Yes, shellfish is very good.', '"Allergic to shellfish": no puede comer mariscos.']]},
    { t: "Thank you, I appreciate it. And could I get that with salad instead of rice?", es: 'Gracias, te lo agradezco. ¿Y puede ser con ensalada en vez de arroz?', o: [
      ['Of course. Would you like anything to drink?', 'Confirmás y seguís el pedido con naturalidad.'],
      ['Of course. What do you want to drink?', 'Correcto, pero "Would you like…" es más amable.'],
      ['Okay, salad and rice.', '"Instead of" es "en lugar de": ensalada y nada de arroz.']]},
    { t: "Just some water, thanks. Still, please.", es: 'Agua nomás, gracias. Sin gas, por favor.', o: [
      ["Still water, coming right up.", '"Coming right up" = "enseguida sale". "Still" es sin gas.'],
      ['I bring it now.', 'Para algo que decidís en el momento: "I\'ll bring it now".'],
      ['You still want water?', '"Still water" es agua sin gas; no es "todavía".']]},
  ]},
  { id: 'c4', titulo: '¿Se puede nadar?', lugar: 'Un grupo está por meterse al agua en una zona complicada.', turnos: [
    { t: "Hey, is it okay if we go for a swim here?", es: 'Che, ¿está bien si nos metemos a nadar acá?', o: [
      ["I wouldn't. The current is strong today.", '"I wouldn\'t" es una manera corta y muy natural de desaconsejar.'],
      ['You can not swim. Is dangerous.', 'Falta "it": It\'s dangerous. Y conviene explicar por qué.'],
      ['Yes, it is okay.', 'La corriente está fuerte: es peligroso.']]},
    { t: "Really? It looks pretty calm to me.", es: '¿En serio? A mí me parece bastante tranquilo.', o: [
      ["It looks calm, but it can pull you out fast.", 'Le das la razón en lo que ve y le explicás el riesgo.'],
      ['Yes, is pretty.', 'Acá "pretty calm" es "bastante tranquilo"; no es "lindo".'],
      ['No. You are wrong.', 'Suena agresivo. Mejor: "It looks calm, but…".']]},
    { t: "Fair enough. Where would you go, then?", es: 'Tenés razón. ¿Y vos a dónde irías?', o: [
      ['The water is calmer on the other side of the island.', 'Comparativo bien usado: calmer.'],
      ['The water is more calm in the other side.', 'Mejor "calmer" y "ON the other side".'],
      ['I go home at six.', '"Where would you go" = a dónde irías vos: te pide un consejo.']]},
    { t: "Cheers, mate. We'll head over there.", es: 'Gracias, amigo. Vamos para allá.', o: [
      ['Have fun, and take care!', 'Cierre cálido. "Cheers" en inglés británico es "gracias".'],
      ['Good luck in the water!', 'Después de avisar un peligro, "good luck" puede sonar raro.'],
      ['I cannot drink, I am working.', '"Cheers" acá es "gracias"; no están brindando.']]},
  ]},
  { id: 'c5', titulo: 'La reserva que no aparece', lugar: 'Un turista cansado y molesto, con la reserva en el celular.', turnos: [
    { t: "Look, we booked this two months ago and now you're telling me there's no record of it?", es: 'Mire, reservamos hace dos meses, ¿y ahora me dice que no figura?', o: [
      ["I'm so sorry about that. Can I see your booking, please?", 'Primero disculpa, después acción. Baja la tensión.'],
      ['Is not my fault. Show me the reservation.', 'Echar culpas y dar órdenes empeora todo.'],
      ['Two months is a long time.', 'No resuelve nada y puede sonar a burla.']]},
    { t: "Here. It says it's confirmed, right there.", es: 'Acá está. Dice que está confirmada, ahí.', o: [
      ["You're right. Let me see what I can do.", 'Reconocés y te hacés cargo.'],
      ['You have reason.', 'Es traducción literal de "tenés razón". Se dice "You\'re right".'],
      ['It says, but no.', 'Queda cortante. Validá primero: "You\'re right".']]},
    { t: "We've been travelling since six in the morning. We're exhausted.", es: 'Venimos viajando desde las seis de la mañana. Estamos agotados.', o: [
      ["I understand. Have a seat, I'll sort it out right away.", '"Sort it out" = resolverlo. Empatía y acción en una frase.'],
      ['I understand you. Sit down.', '"Sit down" suena a orden; "Have a seat" es amable.'],
      ['I am also tired.', 'El problema es de ellos: mostrales que te ocupás.']]},
    { t: "Alright. Thanks for sorting this out.", es: 'Está bien. Gracias por resolverlo.', o: [
      ['Thank you for your patience.', 'Cierre profesional.'],
      ['Thanks for wait.', 'Después de "for" va "-ing": Thanks for waiting.'],
      ['Finally!', 'Suena a que te sacaste un peso de encima.']]},
  ]},
  { id: 'c6', titulo: 'Charla sin apuro', lugar: 'Una turista se queda conversando con vos.', turnos: [
    { t: "So, have you always lived on the island?", es: 'Y, ¿siempre viviste en la isla?', o: [
      ["No, I've been working here for two years.", 'Tiempo verbal justo: empezó antes y sigue hoy.'],
      ['No, I work here since two years.', 'Clásico error nuestro: "I\'ve been working here for two years".'],
      ['No, I am living in two years.', 'Eso no se entiende. Usá "I\'ve been here for two years".']]},
    { t: "What a place to work! Don't you ever get bored?", es: '¡Qué lugar para trabajar! ¿Nunca te aburrís?', o: [
      ["Sometimes it's quiet, but I meet people from everywhere.", 'Respondés y dejás la charla abierta.'],
      ['Sometimes I am boring.', '"Boring" es aburrido como persona. Estar aburrido es "bored".'],
      ['No.', 'Correcto, pero mata la charla. Agregá un detalle.']]},
    { t: "I bet! We're from Scotland, by the way.", es: '¡Me imagino! Nosotros somos de Escocia, por cierto.', o: [
      ["I've never been there. What's it like?", '"What\'s it like?" = ¿cómo es? La mejor pregunta para seguir charlando.'],
      ["I never went. How is it?", 'Se entiende. Más natural: "I\'ve never been there. What\'s it like?"'],
      ['How much do you bet?', '"I bet!" acá es "¡me imagino!", no hay ninguna apuesta.']]},
    { t: "Cold and rainy, but gorgeous. You should come someday!", es: 'Fría y lluviosa, pero hermosa. ¡Tenés que venir algún día!', o: [
      ["I'd love to! It was really nice talking to you.", '"I\'d love to!" es la respuesta ideal a una invitación.'],
      ['Yes, I like.', '"Like" necesita algo después. Para una invitación: "I\'d love to!"'],
      ['No, I am working.', 'Es una invitación simpática para "algún día", no para hoy.']]},
  ]},
  { id: 'c7', titulo: 'Un nene perdido', lugar: 'Una madre se te acerca desesperada.', turnos: [
    { t: "Please, you have to help me! I can't find my little boy!", es: '¡Por favor, ayudame! ¡No encuentro a mi nene!', o: [
      ["Stay calm, I'll help you. What is he wearing?", 'Calma, ayuda y la pregunta más útil.'],
      ['Calm down! What clothes he has?', '"Calm down" puede irritar, y la pregunta es "What is he wearing?".'],
      ['Little boys are at the beach.', 'Está pidiendo ayuda: su hijo se perdió.']]},
    { t: "A red T-shirt and a blue cap. He was right behind me a second ago!", es: 'Una remera roja y una gorra azul. ¡Estaba justo atrás mío hace un segundo!', o: [
      ['Okay. How old is he, and what is his name?', 'Preguntas cortas y correctas.'],
      ['Okay. How many years does he have?', 'La edad va con "to be": How old is he?'],
      ['Okay, behind you.', '"He was behind me" es que ESTABA atrás; ya no está.']]},
    { t: "He's six. His name's Oliver.", es: 'Tiene seis. Se llama Oliver.', o: [
      ["I'm calling my team right now. Please wait here with me.", 'Le contás qué estás haciendo: eso tranquiliza.'],
      ['I call to my team now. Wait.', '"Call" va sin "to", y para algo de ahora mismo: "I\'m calling".'],
      ['Nice to meet you, Oliver.', 'Oliver es el nene perdido.']]},
    { t: "Oh, there he is! Oliver! Thank you so, so much.", es: '¡Ay, ahí está! ¡Oliver! Muchísimas gracias.', o: [
      ["I'm so glad he's okay!", '"I\'m so glad" = qué alegría. Perfecto.'],
      ["I'm so happy for he.", 'Después de "for" va "him". Mejor: "I\'m so glad he\'s okay!"'],
      ['Next time be careful.', 'Puede ser cierto, pero no es el momento.']]},
  ]},
  { id: 'c8', titulo: '¿Me hacés precio?', lugar: 'Un grupo grande pregunta por una excursión.', turnos: [
    { t: "How much would it be for the eight of us?", es: '¿Cuánto saldría para los ocho?', o: [
      ["It's twenty dollars each, and lunch is included.", 'Precio por persona y lo que incluye, todo en una frase.'],
      ['It costs twenty dollars for each one, with the lunch inside.', '"Incluido" es "included". Y alcanza con "twenty dollars each".'],
      ["It's eight dollars.", '"The eight of us" = nosotros ocho, no el precio.']]},
    { t: "Hmm, that's a bit steep. Any chance of a discount?", es: 'Mmm, es un poco caro. ¿Habría algún descuento?', o: [
      ["I wish I could, but it's not up to me.", 'Decís que no sin sonar mal.'],
      ['No, there is no discount.', 'Correcto pero seco. Suavizalo: "I wish I could, but…".'],
      ['No, the path is not steep.', '"Steep" es empinado, pero hablando de precios es "caro".']]},
    { t: "No worries, had to ask! What exactly do we get?", es: 'No pasa nada, ¡tenía que preguntar! ¿Qué incluye exactamente?', o: [
      ['The boat trip, lunch and a guide.', 'Directo y claro. "What do we get" = qué nos incluye.'],
      ['You get on the boat.', '"What do we get" es qué reciben por ese precio.'],
      ['The travel in boat, the lunch and guide.', '"Boat trip" es un paseo en barco; "travel" no se usa así.']]},
    { t: "Alright, you've talked me into it. We're in!", es: 'Bueno, me convenciste. ¡Nos sumamos!', o: [
      ["Great! You're going to love it.", 'Festejás la venta con naturalidad.'],
      ['Great! You will like.', '"Like" necesita "it": You\'ll like it. Mejor: "You\'re going to love it".'],
      ['Where are you in?', '"We\'re in!" = nos sumamos.']]},
  ]},
];

if (typeof module !== 'undefined') module.exports = { SITUACIONES, NATURAL, CHARLAS };
