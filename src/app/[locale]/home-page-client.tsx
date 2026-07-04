'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import type { ZodiacSignId, PeriodTab, CategoryId } from '@/lib/types';
import { zodiacEmojis } from '@/lib/types';
import { getDictionary } from '@/lib/i18n';
import type { Locale } from '@/lib/types';

// ── Horoscope reading data ──────────────────────────────────────────────────

const CATEGORIES: CategoryId[] = ['love', 'money', 'health', 'luck'];

// 3 pre-generated readings per sign/category (rotated by day of year)
const READINGS: Record<PeriodTab, Record<ZodiacSignId, Record<CategoryId, string[]>>> = {
  daily: {
    aries: {
      love: [
        'Hoy sentirás una conexión especial con tu pareja. La comunicación fluye y es el momento ideal para resolver malentendidos del pasado. Los solteros podrían conocer a alguien interesante en un evento social.',
        'La pasión se enciende bajo este cielo estelar. Atrévete a expresar tus sentimientos sin reservas. Una conversación sincera puede transformar tu relación amorosa por completo.',
        'Las estrellas favorecen los nuevos comienzos en el amor. Si estás en pareja, planea una cita sorpresa. Si buscas pareja, mantén los ojos abiertos — alguien especial está cerca.',
      ],
      money: [
        'Momento favorable para inversiones a largo plazo. Revisa tu presupuesto y encontrarás oportunidades de ahorro que habías pasado por alto. Evita gastos impulsivos en la tarde.',
        'Tu intuición financiera está especialmente aguda. Es buen momento para negociar un aumento o buscar nuevas fuentes de ingresos. No firmes contratos sin leer la letra pequeña.',
        'El dinero llega de una fuente inesperada. Un proyecto paralelo que habías abandonado merece una segunda oportunidad. Sé prudente con los gastos hormiga.',
      ],
      health: [
        'Tu energía está en alza. Aprovecha para iniciar una rutina de ejercicios que hace tiempo pospones. La alimentación consciente te dará resultados visibles en pocos días.',
        'Escucha las señales de tu cuerpo. Necesitas descanso y desconexión digital. Una caminata al aire libre renovará tu espíritu y despejará tu mente.',
        'Día excelente para actividades físicas en grupo. El deporte compartido te motivará más que hacerlo solo. Cuida tu postura si trabajas muchas horas sentado.',
      ],
      luck: [
        'La suerte te sonríe en el ámbito social. Tus habilidades de comunicación están en su punto máximo. Es un día excelente para networking y hacer nuevas conexiones.',
        'El universo conspira a tu favor. Confía en tu instinto para tomar decisiones importantes. Las oportunidades llegarán cuando menos lo esperes.',
        'Un golpe de suerte cambiará tu perspectiva. Mantén una actitud positiva y abierta a lo inesperado. La serendipia está de tu lado hoy.',
      ],
    },
    tauro: {
      love: [
        'La estabilidad que tanto buscas en el amor llega hoy. Tu pareja valora tu lealtad y compromiso. Si estás soltero, alguien confiable está por entrar en tu vida.',
        'Es momento de mimar a tu ser querido con pequeños detalles. Los gestos simples pero sinceros fortalecerán el vínculo. Demuestra tu amor con acciones, no solo palabras.',
        'La paciencia es tu mejor aliada en el amor hoy. Las cosas buenas toman tiempo. Confía en el proceso y deja que el amor fluya de manera natural.',
      ],
      money: [
        'Tus finanzas se estabilizan después de un periodo de incertidumbre. Es buen momento para crear un fondo de emergencia. Evita prestar dinero a menos que estés seguro de recuperarlo.',
        'Recompensa por tu esfuerzo constante. Un ingreso extra o bonificación está en camino. Ahorra al menos un tercio de cualquier ganancia inesperada.',
        'Revisa tus suscripciones y gastos recurrentes. Podrías estar pagando por servicios que ya no usas. Redirige ese dinero a tus metas de ahorro.',
      ],
      health: [
        'Tu cuerpo te pide rutina y constancia. Establece horarios regulares para comer y dormir. Un pequeño cambio en tus hábitos diarios tendrá gran impacto.',
        'La tensión se acumula en el cuello y los hombros. Incorpora estiramientos suaves a tu rutina. La música relajante puede ser tu mejor medicina hoy.',
        'Tu sistema digestivo necesita atención. Opta por comidas ligeras y naturales. Una caminata después de cada comida mejorará tu digestión.',
      ],
      luck: [
        'La persistencia finalmente da frutos. Ese proyecto o meta que has estado persiguiendo muestra señales positivas. No te rindas ahora, estás más cerca de lo que crees.',
        'Tu determinación atrae la buena fortuna. Las oportunidades llegan a quienes perseveran. Mantén el rumbo y confía en tu camino.',
        'La suerte se manifiesta en las pequeñas cosas del día a día. Aprecia los momentos simples y encontrarás alegría donde menos lo esperas.',
      ],
    },
    geminis: {
      love: [
        'Tu carisma está en su punto más alto hoy. Aprovecha tu facilidad de palabra para conquistar corazones. Las conversaciones profundas fortalecerán tus lazos afectivos.',
        'La dualidad de Géminis se manifiesta en el amor. Tómate un momento para conectar con tus verdaderos sentimientos antes de tomar decisiones importantes en pareja.',
        'Una conversación pendiente encuentra el momento perfecto para ocurrir. Habla con honestidad y escucha con el corazón abierto. El entendimiento mutuo llegará.',
      ],
      money: [
        'Tu mente ágil encuentra oportunidades donde otros no ven. Una idea creativa puede generar ingresos inesperados. Comparte tus proyectos con personas de confianza.',
        'Cuidado con las compras impulsivas. Tu entusiasmo puede jugarte una mala pasada. Haz una lista y apégate a ella para mantener tus finanzas en orden.',
        'Buen momento para diversificar tus fuentes de ingresos. Un curso o capacitación podría abrirte puertas laborales. Invertir en conocimiento siempre da frutos.',
      ],
      health: [
        'Tu mente está sobreestimulada. Necesitas actividades que calmen el flujo constante de pensamientos. La meditación o el yoga pueden ser tus aliados hoy.',
        'La comunicación es medicina para tu alma. Habla con alguien de confianza sobre lo que te preocupa. El simple acto de expresar tus emociones te aliviará.',
        'Alterna entre actividad y descanso. Tu cuerpo necesita movimiento pero también pausas conscientes. Encuentra el equilibrio entre la acción y la quietud.',
      ],
      luck: [
        'Tu curiosidad te lleva por caminos afortunados. Explora ese tema que te llama la atención — podría traerte una oportunidad inesperada. Sigue tu instinto.',
        'La comunicación es tu llave de la suerte. Un mensaje, llamada o encuentro casual traerá noticias positivas. Mantén tus canales de comunicación abiertos.',
        'Tu versatilidad te abre puertas. Acepta esa invitación o propuesta que te parece interesante. Lo inesperado suele traer las mejores sorpresas.',
      ],
    },
    cancer: {
      love: [
        'La sensibilidad de Cáncer te permite conectar profundamente con tu pareja. Hoy es un día ideal para expresar tus sentimientos más profundos. El hogar será el escenario del amor.',
        'Tu naturaleza protectora se hace presente. Cuida a tu pareja con gestos de cariño y atención. Los pequeños detalles crearán un ambiente de amor y seguridad.',
        'El pasado amoroso vuelve a tu mente. Reflexiona sobre lo aprendido y suelta lo que ya no te sirve. Tu corazón está listo para nuevas experiencias.',
      ],
      money: [
        'Tu intuición financiera está especialmente afinada. Confía en tu instinto para tomar decisiones de inversión. Un ingreso relacionado con el hogar o la familia está en camino.',
        'Es momento de organizar tus finanzas domésticas. Revisa gastos del hogar y busca maneras de ahorrar en servicios. La estabilidad económica comienza en casa.',
        'Una oportunidad laboral relacionada con la nutrición, el hogar o el cuidado de otros se presenta. Tu sensibilidad es un activo profesional valioso.',
      ],
      health: [
        'Las emociones afectan tu estómago y sistema digestivo. Come con calma y elige alimentos que te reconforten. La infusión de manzanilla o menta puede aliviar la tensión.',
        'Necesitas tiempo a solas para recargar energías. Un baño caliente, música suave y tiempo en casa te renovarán. Escucha lo que tu cuerpo necesita.',
        'Tu sensibilidad te hace absorber las energías de otros. Establece límites saludables y protégete del agotamiento emocional. El descanso es prioritario.',
      ],
      luck: [
        'La fortuna llega a través de la familia y el hogar. Una reunión familiar traerá noticias alegres. Confía en el apoyo de tus seres queridos.',
        'Tu memoria emocional es tu guía. Recuerda momentos pasados donde la intuición te llevó por el camino correcto. Hoy esa misma brújula interna te guía.',
        'La seguridad emocional atrae la buena suerte. Cuando te sientes seguro y amado, el universo te recompensa. Cultiva tu paz interior.',
      ],
    },
    leo: {
      love: [
        'El brillo de Leo ilumina tu vida amorosa. Hoy es tu día para brillar y ser el centro de atención de tu pareja. Organiza algo especial y deja que tu luz interior deslumbre.',
        'Tu generosidad en el amor no tiene límites. Comparte tu calor y afecto sin miedo. Tu pareja apreciará tus muestras de cariño y lealtad.',
        'El amor propio es el protagonista hoy. Antes de dar amor a los demás, asegúrate de amarte a ti mismo. Un corazón lleno de amor propio atrae relaciones sanas.',
      ],
      money: [
        'Tu liderazgo natural te abre puertas en el ámbito financiero. Un proyecto que diriges está listo para dar frutos. Confía en tu capacidad para generar ingresos.',
        'El derroche puede ser tentador pero la prudencia es necesaria. Disfruta de los placeres de la vida pero mantén un ojo en tu presupuesto. El equilibrio es clave.',
        'Momento de brillar profesionalmente. Tu talento es reconocido y podrías recibir una oferta interesante. Negocia con confianza, sabes lo que vales.',
      ],
      health: [
        'Tu energía vital está radiante. Aprovecha para realizar actividades que te hagan sentir fuerte y vital. El ejercicio cardiovascular te sentará de maravilla.',
        'El corazón necesita cuidados especiales hoy. Actividades moderadas pero constantes beneficiarán tu salud cardiovascular. No descuides las revisiones médicas.',
        'Tu espalda puede resentirse por el estrés. Incorpora ejercicios de fortalecimiento y estiramientos. Una buena postura te hará sentir más seguro y saludable.',
      ],
      luck: [
        'Tu confianza atrae la buena fortuna como un imán. Hoy el universo responde a tu seguridad interior. Arriésgate con fe, las estrellas están de tu lado.',
        'El reconocimiento que tanto esperas llega hoy. Tu esfuerzo y dedicación son vistos y apreciados. Disfruta el momento de gloria, te lo has ganado.',
        'La generosidad te regresa multiplicada. Ayuda a alguien sin esperar nada a cambio y la vida te sorprenderá con una bendición inesperada.',
      ],
    },
    virgo: {
      love: [
        'Tu atención al detalle es tu superpoder en el amor hoy. Nota esos pequeños gestos de tu pareja y correspondelos. La perfección está en los detalles simples.',
        'Deja de lado el perfeccionismo y permítete ser vulnerable en el amor. No necesitas tener todo bajo control para merecer amor. Relájate y fluye.',
        'Una conversación práctica sobre el futuro fortalece la relación. Hablar de metas compartidas crea un vínculo más sólido. Tu pareja valora tu sentido de planificación.',
      ],
      money: [
        'Tu habilidad para analizar números da resultados. Es momento ideal para hacer tu declaración de impuestos o revisar tu cartera de inversiones. Los detalles marcan la diferencia.',
        'Un presupuesto detallado te dará tranquilidad financiera. Organiza tus gastos en categorías y verás claramente dónde puedes ahorrar. La organización es poder.',
        'Tu sentido práctico te beneficia. Una compra inteligente o inversión bien pensada dará frutos a largo plazo. Investiga antes de comprometerte.',
      ],
      health: [
        'Tu cuerpo responde bien a la rutina y la disciplina. Establece una rutina de ejercicios y alimentación y notarás la diferencia. La constancia es más importante que la intensidad.',
        'El estrés se manifiesta en tensiones musculares. Incorpora pausas activas en tu jornada laboral. El estiramiento y la respiración consciente serán tus mejores aliados.',
        'Presta atención a tu salud intestinal. Una dieta equilibrada rica en fibra y probióticos naturales mejorará tu bienestar general. Tu cuerpo te lo agradecerá.',
      ],
      luck: [
        'Tu meticulosidad atrae la buena suerte. Ese proyecto que has revisado mil veces está listo para brillar. La excelencia siempre es recompensada.',
        'La suerte favorece a quien se prepara. Tu dedicación y esfuerzo constante crean tu propia fortuna. Sigue puliendo tus habilidades, el éxito está cerca.',
        'Ayudar a otros con tu sabiduría práctica te traerá recompensas inesperadas. Tu generosidad intelectual abre puertas que no imaginabas.',
      ],
    },
    libra: {
      love: [
        'El equilibrio que buscas en el amor llega hoy. Armoniza tus necesidades con las de tu pareja y encontrarás la paz que tanto anhelas. La belleza del amor está en su equilibrio.',
        'Tu encanto natural está irresistible. Aprovecha tu don para crear armonía y belleza a tu alrededor. Una cita romántica en un entorno estético te llenará de energía.',
        'Es momento de tomar decisiones en pareja. Busca el punto medio donde ambos se sientan escuchados y valorados. El diálogo equilibrado fortalece la relación.',
      ],
      money: [
        'Tu sentido de la justicia te beneficia financieramente. Una negociación justa traerá beneficios para todas las partes. Busca el equilibrio entre gasto y ahorro.',
        'Buen momento para invertir en belleza, arte o cultura. Tu sensibilidad estética puede convertirse en una fuente de ingresos. Confía en tu buen gusto.',
        'Revisa contratos y acuerdos financieros con atención. Podrías encontrar términos que necesitan renegociación. La balanza debe estar equilibrada.',
      ],
      health: [
        'Tu salud se beneficia del equilibrio y la armonía. Busca actividades que combinen movimiento y placer estético. La danza o el yoga pueden ser perfectos para ti.',
        'Los riñones y la piel requieren atención. Bebe suficiente agua y cuida tu alimentación. La belleza exterior refleja el bienestar interior.',
        'El estrés afecta tu equilibrio interno. Tómate tiempo para actividades que te relajen y te conecten con la belleza. Un paseo por la naturaleza te renovará.',
      ],
      luck: [
        'Tu diplomacia atrae la buena fortuna. Tu habilidad para crear consenso y armonía te abre puertas inesperadas. Las relaciones equilibradas traen oportunidades.',
        'La belleza que creas a tu alrededor regresa a ti multiplicada. Decora tu espacio, viste con colores que te hagan sentir bien y atrae la buena energía.',
        'La justicia y la equidad te recompensan. Una situación que parecía injusta encuentra su resolución. Confía en el equilibrio del universo.',
      ],
    },
    escorpio: {
      love: [
        'La pasión de Escorpio arde con intensidad hoy. Conéctate con tu pareja a un nivel profundo y transformador. La intimidad emocional será tan importante como la física.',
        'La transformación llega a tu vida amorosa. Es momento de dejar ir viejos patrones y renacer en el amor. Tu capacidad de renovación es tu mayor fortaleza.',
        'Tu mirada penetrante ve más allá de las palabras. Confía en tu intuición para leer entre líneas lo que tu pareja no dice abiertamente. La verdad siempre sale a la luz.',
      ],
      money: [
        'Tu determinación y enfoque te llevan al éxito financiero. Un objetivo que parecía difícil de alcanzar está a tu alcance. Persiste con intensidad.',
        'Es momento de transformar tus finanzas. Deja atrás viejas deudas o malos hábitos financieros. Renueva tu relación con el dinero desde una perspectiva más saludable.',
        'Tu capacidad de investigación te ayuda a encontrar oportunidades de inversión que otros pasan por alto. Profundiza antes de tomar decisiones.',
      ],
      health: [
        'Tu energía sexual y vital están en su punto máximo. Canaliza esta intensidad en actividades físicas que te apasionen. La transformación corporal comienza con la intención.',
        'Necesitas liberar emociones reprimidas. El ejercicio intenso o una sesión de terapia pueden ayudarte a soltar lo que ya no necesitas. Renovación interior.',
        'Presta atención a tus órganos reproductivos y sistema excretor. La hidratación y una alimentación depurativa beneficiarán tu salud general.',
      ],
      luck: [
        'Tu intensidad atrae la buena fortuna. Cuando pones toda tu pasión en algo, el universo responde. Canaliza tu poder interior hacia tus metas.',
        'La transformación trae consigo la buena suerte. Lo que termina hoy dará paso a algo mejor. Confía en el proceso de renovación constante.',
        'Tu capacidad de regeneración es tu mayor fortuna. No importa cuántas veces caigas, siempre renaces más fuerte. Esa resiliencia atrae oportunidades.',
      ],
    },
    sagitario: {
      love: [
        'Tu espíritu aventurero inspira a tu pareja. Planea una escapada o actividad diferente que rompa la rutina. El amor se fortalece compartiendo nuevas experiencias.',
        'La honestidad es tu mejor herramienta en el amor hoy. Expresa tus verdaderos sentimientos sin miedo. Tu autenticidad atraerá a personas que te valoren por quien eres.',
        'El optimismo de Sagitario contagia a quienes te rodean. Tu visión positiva del amor crea un campo magnético que atrae relaciones sanas y alegres.',
      ],
      money: [
        'Tu optimismo financiero se ve respaldado por el universo. Una oportunidad relacionada con viajes, educación o comercio internacional se presenta. Atrévete a explorar.',
        'Es momento de expandir tus horizontes financieros. Invertir en educación o viajes te traerá retornos que van más allá del dinero. El conocimiento es la mejor inversión.',
        'Cuidado con el exceso de confianza en las finanzas. Tu entusiasmo puede llevarte a riesgos innecesarios. Mantén un equilibrio entre optimismo y prudencia.',
      ],
      health: [
        'El movimiento es medicina para Sagitario. Actividades al aire libre, deportes y viajes cortos revitalizarán tu cuerpo y espíritu. La naturaleza es tu mejor gimnasio.',
        'Tus caderas y muslos pueden resentirse por el sedentarismo. Incorpora más movimiento en tu día a día. Subir escaleras, caminar y estirar te sentará bien.',
        'El exceso de actividades puede agotarte. Encuentra tiempo para la quietud y la reflexión. Tu cuerpo también necesita pausas para recargar energías.',
      ],
      luck: [
        'Tu optimismo es tu imán de la suerte. Una actitud positiva atrae oportunidades y personas afines. El universo responde a tu energía alegre y expansiva.',
        'La aventura te espera en cada esquina. Di que sí a esa oportunidad de viaje o experiencia nueva. La fortuna favorece a quienes se atreven a explorar.',
        'Tu filosofía de vida optimista te trae recompensas. Comparte tu sabiduría y alegría con otros y recibirás bendiciones multiplicadas.',
      ],
    },
    capricornio: {
      love: [
        'Tu responsabilidad y compromiso son tus mayores virtudes en el amor. Tu pareja valora tu lealtad y dedicación. El amor construido sobre bases sólidas perdura.',
        'Es momento de equilibrar trabajo y amor. No dejes que las responsabilidades laborales opaque la llama del romance. Programa tiempo de calidad en pareja.',
        'Tu paciencia en el amor da frutos. Las relaciones construidas con calma y dedicación son las más duraderas. Sigue construyendo con esmero.',
      ],
      money: [
        'Tu disciplina financiera da sus frutos. Es momento de cosechar lo que has sembrado con tu esfuerzo constante. Una inversión madura está lista para dar rendimientos.',
        'Reconocimiento profesional y económico. Tu dedicación y trabajo duro son notados por las personas adecuadas. Una promoción o aumento está en camino.',
        'Planifica tu futuro financiero con cuidado. Un buen plan de retiro o inversión a largo plazo te dará la seguridad que tanto valoras.',
      ],
      health: [
        'Tu resistencia física es admirable pero no infinita. El descanso es tan importante como el trabajo. Permite que tu cuerpo se recupere después del esfuerzo.',
        'Las rodillas y las articulaciones necesitan cuidados especiales. Fortalece los músculos que las rodean con ejercicios de bajo impacto. La natación es ideal.',
        'El estrés laboral afecta tu salud. Establece límites claros entre el trabajo y el descanso. Tu salud es tu activo más valioso, cuídala.',
      ],
      luck: [
        'Tu perseverancia crea tu propia suerte. El éxito que llega hoy es resultado de años de esfuerzo constante. Celebra tus logros, te los has ganado.',
        'La disciplina y la estructura atraen la buena fortuna. Tu capacidad de planificar y ejecutar te lleva más lejos que la suerte casual. Sigue construyendo con solidez.',
        'El reconocimiento de tu autoridad llega. Tu experiencia y sabiduría son valoradas. Una posición de mayor responsabilidad traerá recompensas.',
      ],
    },
    acuario: {
      love: [
        'Tu originalidad es magnética en el amor hoy. No tengas miedo de ser diferente y mostrar tu verdadera esencia. Las personas que te aman te aman por tu autenticidad.',
        'La amistad es la base del amor verdadero. Fortalece la conexión de amistad con tu pareja y el romance fluirá naturalmente. Los mejores amores nacen de la amistad sincera.',
        'Tu mente innovadora encuentra formas creativas de expresar amor. Sorprende a tu pareja con algo fuera de lo común. Lo inesperado renueva la chispa.',
      ],
      money: [
        'Tu creatividad es tu mayor activo financiero. Una idea innovadora puede convertirse en una fuente de ingresos. Comparte tus conceptos con personas que puedan materializarlos.',
        'La tecnología y la innovación te traen oportunidades económicas. Invertir en startups, criptomonedas o tecnología punta podría ser beneficioso. Investiga bien antes de actuar.',
        'El trabajo en equipo multiplica tus ingresos. Colabora con personas que compartan tu visión. Juntos pueden lograr lo que individualmente parece imposible.',
      ],
      health: [
        'Tu salud se beneficia de la innovación. Prueba nuevas formas de ejercicio o alimentación que te resulten interesantes. La variedad mantiene tu motivación.',
        'El sistema circulatorio y nervioso merecen atención. La meditación y ejercicios de respiración te ayudarán a mantener la calma mental y el bienestar físico.',
        'La desconexión digital es necesaria para tu salud mental. Pasa tiempo lejos de pantallas y conéctate con la naturaleza y las personas que amas.',
      ],
      luck: [
        'Tu individualidad es tu firma de la suerte. Ser diferente no es un obstáculo, es tu mayor fortaleza. El mundo necesita tu perspectiva única.',
        'La innovación que traes al mundo te devuelve oportunidades. Sigue creando, inventando y mejorando. Tus ideas tienen el poder de cambiar tu realidad.',
        'Las conexiones sociales que cultivas te traen suerte. Tu red de amigos y conocidos es más valiosa de lo que crees. Una amistad te abrirá una puerta importante.',
      ],
    },
    piscis: {
      love: [
        'Tu sensibilidad soñadora enamora hoy. Comparte tus sueños y fantasías con tu pareja. La conexión espiritual y emocional será más fuerte que nunca.',
        'El amor romántico y poético fluye en tu ser. Escribe una carta, un poema o simplemente expresa con palabras lo que sientes. Tu pareja se derretirá con tu dulzura.',
        'Presta atención a las señales del universo en el amor. Un encuentro "casual" puede tener un significado más profundo. Confía en la magia del destino.',
      ],
      money: [
        'Tu intuición te guía hacia buenas decisiones financieras. Si algo te parece correcto, confía en esa corazonada. Evita decisiones basadas únicamente en la emoción.',
        'Tu creatividad artística puede ser una fuente de ingresos. Canaliza tu imaginación en proyectos que además de dinero te den satisfacción personal. El arte paga.',
        'Cuidado con la confusión financiera. Revisa tus cuentas con atención y no firmes nada que no entiendas completamente. Pide ayuda si es necesario.',
      ],
      health: [
        'Tu sensibilidad te hace propenso a absorber el estrés ambiental. Rodéate de entornos tranquilos y personas positivas. Un baño relajante con sales te renovará.',
        'Los pies necesitan cuidados especiales. Un masaje, reflexología o simplemente caminar descalzo sobre el césped te conectará con la tierra y te equilibrará.',
        'La salud mental es prioritaria. La meditación, el arte o la música son medicina para tu alma. Dedica tiempo a actividades que alimenten tu espíritu creativo.',
      ],
      luck: [
        'Tu conexión espiritual atrae la buena fortuna. Confía en el flujo del universo y permítete soñar en grande. La magia existe para quienes creen en ella.',
        'La compasión que muestras a otros regresa a ti multiplicada. Ayuda a alguien que lo necesite y recibirás una bendición inesperada. El karma te sonríe.',
        'Tu imaginación crea tu realidad. Visualiza tus metas con detalle y el universo encontrará la manera de materializarlas. Tus sueños tienen poder creador.',
      ],
    },
  },
  weekly: {
    aries: {
      love: ['Esta semana la comunicación será clave en tu relación. Aprovecha para tener conversaciones pendientes. Los solteros podrían conocer a alguien especial a través del trabajo.', 'La pasión se intensifica a mitad de semana. Planea una cena romántica o una escapada de fin de semana. El amor está en el aire.', 'El fin de semana trae sorpresas agradables en el amor. Una reconciliación o reencuentro inesperado alegrará tu corazón.'],
      money: ['Semana favorable para revisiones financieras. Organiza tus cuentas y busca oportunidades de inversión. El miércoles es tu día más próspero.', 'Un proyecto laboral importante avanza esta semana. Tu liderazgo será reconocido y podrías recibir una bonificación inesperada.', 'Evita gastos importantes el viernes. La prudencia financiera de principios de semana dará frutos el fin de semana.'],
      health: ['Tu energía está en aumento. Inicia la semana con una rutina de ejercicios que puedas mantener. El lunes es ideal para establecer nuevos hábitos.', 'El miércoles tu cuerpo pedirá descanso. Escúchalo y toma una pausa activa. El yoga o estiramientos suaves te ayudarán.', 'Fin de semana perfecto para actividades al aire libre. El contacto con la naturaleza revitalizará tu espíritu.'],
      luck: ['La semana comienza con buena estrella en el ámbito social. Nuevas conexiones te abrirán puertas inesperadas. Tu carisma está en su punto más alto.', 'El jueves la suerte te acompaña en decisiones importantes. Confía en tu intuición para tomar ese paso que has estado considerando.', 'El domingo trae claridad mental. Una idea brillante llegará en el momento más inesperado. Presta atención a tu entorno.'],
    },
    tauro: {
      love: ['Una semana de estabilidad y armonía en el amor. Tu pareja aprecia tu constancia y dedicación. Los momentos tranquilos juntos serán los más valiosos.', 'El miércoles surge una oportunidad de fortalecer el vínculo. Una conversación sincera sobre el futuro traerá paz y certidumbre.', 'El fin de semana es ideal para mimar a tu ser querido. Prepara su comida favorita o planea una actividad que ambos disfruten.'],
      money: ['Tus finanzas se estabilizan esta semana. Es momento de revisar tu presupuesto y ajustar gastos. Un pequeño sacrificio ahora traerá grandes beneficios después.', 'El jueves podrías recibir una noticia financiera positiva. Un reembolso, devolución o ingreso extra alegrará tu día.', 'Semana favorable para compras inteligentes. Investiga bien antes de hacer una compra importante. La paciencia te ahorrará dinero.'],
      health: ['La rutina es tu aliada esta semana. Establece horarios regulares para las comidas y el sueño. Tu cuerpo responderá positivamente a la consistencia.', 'El martes la tensión en cuello y hombros puede aparecer. Incorpora estiramientos suaves a tu rutina diaria.', 'El domingo es día de descanso y recuperación. Un baño caliente y una buena noche de sueño serán tu mejor medicina.'],
      luck: ['Tu perseverancia da frutos esta semana. Ese proyecto que has estado cultivando muestra señales positivas. No te rindas, estás cerca de la meta.', 'La suerte te llega a través de la rutina y la disciplina. Lo que construyes con constancia hoy dará grandes frutos mañana.', 'El fin de semana la buena energía te rodea. Aprovecha para conectar con la naturaleza y recargar tu espíritu.'],
    },
    geminis: {
      love: ['Semana de comunicación fluida en el amor. Tu capacidad de expresar sentimientos está en su punto máximo. Conversaciones profundas fortalecerán tus lazos.', 'El miércoles tu carisma atrae miradas. Si estás soltero, podrías conocer a alguien fascinante en una reunión social o evento cultural.', 'El fin de semana es ideal para actividades en pareja que estimulen la mente. Un taller, museo o conversación interesante será el mejor plan.'],
      money: ['Tu mente versátil encuentra oportunidades financieras esta semana. Una idea creativa puede generar ingresos extra. Comparte tus planes con personas de confianza.', 'El jueves cuidado con gastos impulsivos. Tu entusiasmo puede jugarte una mala pasada. Haz una lista de prioridades antes de comprar.', 'Una oportunidad laboral relacionada con la comunicación se presenta. Un proyecto freelance o colaboración puede ser muy rentable.'],
      health: ['Tu mente está especialmente activa esta semana. Canaliza esa energía en actividades que estimulen tu creatividad sin agotarte.', 'El miércoles necesitas pausas activas. Levántate, estira y cambia de ambiente cada hora. Tu concentración te lo agradecerá.', 'Fin de semana de descanso mental. Desconéctate de pantallas y dedica tiempo a leer un libro o escuchar música.'],
      luck: ['Tu curiosidad es tu mejor aliada esta semana. Explorar nuevos temas e intereses te llevará por caminos afortunados. Sigue tu instinto.', 'La comunicación te trae buenas noticias. Un mensaje o llamada inesperada cambiará tu perspectiva. Mantén tu teléfono cerca.', 'El domingo la inspiración llega en forma de conversación casual. Una charla con un desconocido podría sembrar una idea brillante.'],
    },
    cancer: {
      love: ['Semana de emociones profundas en el amor. Tu sensibilidad te permite conectar con tu pareja a un nivel muy íntimo. El hogar será tu refugio romántico.', 'El martes una conversación con la familia influye en tu vida amorosa. Escucha los consejos pero decide con el corazón.', 'Fin de semana perfecto para actividades en casa en pareja. Cocinar juntos o ver una película acurrucados será el plan ideal.'],
      money: ['Tu intuición financiera está especialmente afinada esta semana. Confía en tu instinto para decisiones de inversión o compras importantes.', 'Una oportunidad relacionada con el hogar o la familia trae beneficios económicos. Podrías considerar una inversión inmobiliaria o mejora del hogar.', 'El viernes revisa tus gastos emocionales. A veces compras para llenar vacíos. Identifica patrones y ahorrarás más.'],
      health: ['Las emociones afectan tu bienestar físico esta semana. Practica la alimentación consciente y evita comer por ansiedad. Tu estómago te lo agradecerá.', 'El miércoles necesitas tiempo a solas para recargar energías. Un baño relajante o tiempo de meditación te renovarán por completo.', 'El domingo es ideal para conectar con la naturaleza. Un paseo por el parque o la playa calmará tu espíritu sensible.'],
      luck: ['La fortuna llega a través de la familia y el hogar esta semana. Una reunión o llamada familiar traerá noticias que alegrarán tu corazón.', 'Tu sensibilidad te permite leer las energías a tu alrededor. Confía en esa capacidad para tomar decisiones acertadas.', 'El fin de semana la paz interior atrae la buena suerte. Cuando estás en armonía contigo mismo, el universo conspira a tu favor.'],
    },
    leo: {
      love: ['Semana de brillo y pasión en el amor. Tu carisma natural atrae a tu pareja como un imán. Organiza algo especial para el fin de semana.', 'El miércoles tu generosidad en el amor toca el corazón de tu ser querido. Un detalle significativo hablará más que mil palabras.', 'El sábado la energía romántica está en su punto máximo. Una cita elegante o cena a la luz de las velas será inolvidable.'],
      money: ['Tu liderazgo brilla esta semana en el ámbito laboral. Un proyecto que diriges avanza significativamente. Tu esfuerzo será recompensado.', 'El jueves cuidado con gastos excesivos para impresionar. Tu generosidad es hermosa pero asegúrate de no descuidar tus finanzas personales.', 'Una oportunidad de inversión interesante se presenta. Investiga bien antes de decidir. Tu intuición financiera está fuerte.'],
      health: ['Tu energía vital está radiante esta semana. Aprovecha para realizar actividades físicas que te hagan sentir fuerte y poderoso. El ejercicio cardiovascular es ideal.', 'El miércoles tu corazón necesita atención. Actividades moderadas pero constantes beneficiarán tu salud cardiovascular.', 'Fin de semana de autocuidado y mimos. Un tratamiento de spa o simplemente tiempo para consentirte renovará tu brillo interior.'],
      luck: ['Tu confianza atrae la buena fortuna como un imán. Esta semana el universo responde a tu seguridad interior. Arriésgate con fe.', 'El reconocimiento que esperas llega esta semana. Tu esfuerzo y dedicación son vistos y aplaudidos. Disfruta tu momento de gloria.', 'La generosidad te regresa multiplicada el fin de semana. Ayuda a alguien sin esperar nada a cambio y recibirás una bendición inesperada.'],
    },
    virgo: {
      love: ['Semana para prestar atención a los detalles en el amor. Esos pequeños gestos que a veces pasan desapercibidos son los que más valora tu pareja hoy.', 'El martes una conversación práctica sobre el futuro fortalece la relación. Hablen de metas compartidas y sueños en común.', 'El fin de semana relájate y deja de lado el perfeccionismo en el amor. No necesitas tener todo bajo control para merecer amor verdadero.'],
      money: ['Tu habilidad analítica brilla esta semana en asuntos financieros. Revisa inversiones y busca oportunidades de optimización. Los detalles te darán ventaja.', 'El miércoles es buen momento para organizar tus finanzas. Crea un presupuesto detallado y verás claramente dónde puedes mejorar.', 'Un gasto relacionado con tu salud o bienestar es una inversión inteligente. No escatimes en lo que mejora tu calidad de vida.'],
      health: ['Tu cuerpo responde bien a la rutina y disciplina esta semana. Establece horarios regulares y notarás la diferencia en tu energía diaria.', 'El estrés se manifiesta en tensiones musculares. Incorpora pausas activas y estiramientos a tu jornada laboral.', 'La salud intestinal merece atención. Una dieta equilibrada rica en fibra y probióticos mejorará tu bienestar general.'],
      luck: ['Tu meticulosidad atrae la buena suerte. Ese proyecto que has pulido está listo para brillar esta semana. La excelencia siempre es recompensada.', 'La suerte favorece a quien se prepara. Tu dedicación constante crea tu propia fortuna. Sigue perfeccionando tus habilidades.', 'Ayudar a otros con tu sabiduría práctica te traerá recompensas inesperadas esta semana. Tu generosidad intelectual abre puertas.'],
    },
    libra: {
      love: ['Semana de equilibrio y armonía en el amor. Busca el punto medio donde ambos se sientan escuchados y valorados. La belleza del amor está en su balance.', 'El miércoles tu encanto natural está irresistible. Aprovecha para crear un ambiente romántico y estético. Tu pareja quedará cautivada.', 'El fin de semana es ideal para una cita cultural. Teatro, museo o concierto serán el escenario perfecto para el romance.'],
      money: ['Tu sentido de la justicia te beneficia financieramente. Una negociación justa traerá beneficios para todas las partes. Busca el equilibrio.', 'El jueves es buen momento para invertir en arte, belleza o cultura. Tu sensibilidad estética puede convertirse en una fuente de ingresos.', 'Revisa gastos compartidos y acuerdos financieros con tu pareja o socios. La transparencia crea armonía y evita conflictos.'],
      health: ['Tu salud se beneficia del equilibrio. Busca actividades que combinen movimiento y placer estético. La danza o el yoga son perfectos para ti esta semana.', 'Los riñones y la piel necesitan hidratación. Bebe suficiente agua y cuida tu alimentación. La belleza exterior refleja bienestar interior.', 'Fin de semana de descanso y armonía. Rodéate de belleza y personas que te hagan sentir en paz. Tu equilibrio interno se fortalece.'],
      luck: ['Tu diplomacia atrae la buena fortuna. Tu habilidad para crear consenso y armonía te abre puertas inesperadas esta semana.', 'La belleza que creas a tu alrededor regresa a ti multiplicada. Decora tu espacio y viste colores que te hagan sentir bien para atraer buena energía.', 'La justicia te recompensa. Una situación que parecía injusta encuentra resolución. Confía en el equilibrio del universo.'],
    },
    escorpio: {
      love: ['Semana de pasión intensa y transformación en el amor. Conéctate con tu pareja a un nivel profundo. La intimidad emocional es tan importante como la física.', 'El martes una revelación transforma tu perspectiva del amor. Deja ir viejos patrones y renueva tu forma de relacionarte.', 'El fin de semana la energía romántica es magnética. Una noche especial llena de misterio y pasión será inolvidable.'],
      money: ['Tu determinación te lleva al éxito financiero esta semana. Un objetivo que parecía difícil está a tu alcance. Persiste con intensidad y enfoque.', 'El miércoles transforma tus finanzas. Deja atrás deudas o malos hábitos. Renueva tu relación con el dinero.', 'Una investigación profunda revela una oportunidad de inversión que otros pasan por alto. Tu capacidad de análisis es tu ventaja.'],
      health: ['Tu energía vital y sexual están en su punto máximo. Canaliza esta intensidad en actividades físicas apasionantes. La transformación comienza con la acción.', 'Necesitas liberar emociones reprimidas. La terapia o el ejercicio intenso te ayudarán a soltar lo que ya no necesitas.', 'Fin de semana de renovación. Una desintoxicación digital y emocional te preparará para la próxima semana con energía renovada.'],
      luck: ['Tu intensidad atrae la fortuna. Cuando pones toda tu pasión en algo, el universo responde. Canaliza tu poder hacia tus metas esta semana.', 'La transformación trae buena suerte. Lo que termina hoy dará paso a algo mejor. Confía en el proceso de renovación constante.', 'Tu resiliencia es tu mayor fortuna. No importa los obstáculos, siempre renaces más fuerte. Esa capacidad atrae oportunidades.'],
    },
    sagitario: {
      love: ['Semana de aventura y optimismo en el amor. Planea una actividad diferente que rompa la rutina. Tu espíritu aventurero inspira a tu pareja.', 'El miércoles la honestidad es tu mejor herramienta. Expresa tus sentimientos sin miedo. Tu autenticidad atrae a quienes te valoran.', 'El fin de semana es perfecto para una escapada corta. Un cambio de ambiente renovará la chispa en tu relación.'],
      money: ['Tu optimismo financiero se ve respaldado por el universo. Una oportunidad relacionada con viajes, educación o comercio internacional se presenta.', 'El jueves expande tus horizontes financieros. Invertir en conocimiento o experiencias te traerá retornos invaluables.', 'Cuidado con el exceso de confianza. Tu entusiasmo puede llevarte a riesgos innecesarios. Mantén el equilibrio.'],
      health: ['El movimiento es tu medicina esta semana. Actividades al aire libre, deportes y caminatas revitalizarán tu cuerpo. La naturaleza es tu mejor gimnasio.', 'El miércoles tus caderas y muslos necesitan movimiento. Incorpora más actividad física en tu rutina diaria.', 'Fin de semana de aventura activa. Una excursión o deporte al aire libre te llenará de energía positiva.'],
      luck: ['Tu optimismo es tu imán de la suerte. Una actitud positiva atrae oportunidades y personas afines. El universo responde a tu alegría expansiva.', 'La aventura te espera. Di que sí a esa oportunidad de viaje o experiencia nueva. La fortuna favorece a los valientes.', 'Tu filosofía optimista te trae recompensas. Comparte tu alegría con otros y recibirás bendiciones multiplicadas.'],
    },
    capricornio: {
      love: ['Semana de compromiso y solidez en el amor. Tu responsabilidad es tu mayor virtud. Construye sobre bases sólidas y el amor perdurará.', 'El miércoles equilibra trabajo y amor. No dejes que las responsabilidades apaguen la llama romántica. Programa tiempo de calidad.', 'El fin de semana es ideal para planes a futuro en pareja. Hablar de metas compartidas fortalece el vínculo y da dirección a la relación.'],
      money: ['Tu disciplina financiera da frutos esta semana. Es momento de cosechar lo que has sembrado. Una inversión madura está lista para rendir.', 'El jueves el reconocimiento profesional llega. Tu dedicación es notada por las personas adecuadas. Una promoción o aumento está en camino.', 'Planifica a largo plazo. Un buen plan de retiro o inversión te dará la seguridad que valoras.'],
      health: ['Tu resistencia es admirable pero no infinita. El descanso es tan importante como el trabajo esta semana. Permite que tu cuerpo se recupere.', 'El martes las rodillas y articulaciones necesitan cuidados. Ejercicios de bajo impacto como natación son ideales para fortalecer sin lastimar.', 'Fin de semana de descanso merecido. Desconéctate del trabajo y dedica tiempo a actividades placenteras.'],
      luck: ['Tu perseverancia crea tu propia suerte. El éxito de esta semana es resultado de años de esfuerzo constante. Celebra tus logros, te los has ganado.', 'La disciplina atrae la buena fortuna. Tu capacidad de planificar te lleva más lejos que la suerte casual. Sigue construyendo con solidez.', 'Tu autoridad es reconocida. Tu experiencia y sabiduría son valoradas. Una posición de mayor responsabilidad trae recompensas.'],
    },
    acuario: {
      love: ['Semana de originalidad y libertad en el amor. Muestra tu verdadera esencia sin miedo. Las personas que te aman te aman por tu autenticidad única.', 'El miércoles fortalece la amistad con tu pareja. Los mejores amores nacen de la amistad sincera. Planeen algo divertido juntos.', 'El fin de semana sorprende a tu pareja con algo fuera de lo común. Tu creatividad renovará la chispa del romance.'],
      money: ['Tu creatividad es tu activo financiero esta semana. Una idea innovadora puede generar ingresos. Comparte tus conceptos con quien pueda materializarlos.', 'La tecnología te trae oportunidades. Invertir en innovación podría ser beneficioso. Investiga bien antes de actuar.', 'El trabajo en equipo multiplica tus ingresos. Colabora con personas afines. Juntos lograrán lo que individualmente parece imposible.'],
      health: ['Tu salud se beneficia de la innovación. Prueba nuevas formas de ejercicio que te resulten interesantes. La variedad mantiene tu motivación alta.', 'El miércoles el sistema circulatorio y nervioso necesitan atención. Meditación y respiración consciente te ayudarán a mantener la calma.', 'Fin de semana de desconexión digital. Pasa tiempo lejos de pantallas y conecta con la naturaleza y las personas que amas.'],
      luck: ['Tu individualidad es tu firma de la suerte. Ser diferente es tu mayor fortaleza. El mundo necesita tu perspectiva única esta semana.', 'La innovación te devuelve oportunidades. Sigue creando e inventando. Tus ideas tienen el poder de cambiar tu realidad.', 'Tus conexiones sociales te traen suerte. Una amistad te abrirá una puerta importante. Cultiva tus relaciones.'],
    },
    piscis: {
      love: ['Semana de sueños y romanticismo en el amor. Comparte tus fantasías con tu pareja. La conexión espiritual será más fuerte que nunca.', 'El miércoles presta atención a las señales del universo. Un encuentro casual puede tener un significado más profundo. Confía en la magia.', 'El fin de semana es ideal para una cita romántica y poética. Escribe una carta o poema para expresar tus sentimientos más profundos.'],
      money: ['Tu intuición te guía hacia buenas decisiones financieras esta semana. Si algo te parece correcto, confía en esa corazonada.', 'El jueves tu creatividad artística puede ser fuente de ingresos. Canaliza tu imaginación en proyectos que te den satisfacción y dinero.', 'Cuidado con la confusión financiera. Revisa tus cuentas con atención y no firmes nada que no entiendas. Pide ayuda si lo necesitas.'],
      health: ['Tu sensibilidad te hace absorber el estrés ambiental. Rodéate de entornos tranquilos y personas positivas esta semana. Un baño relajante te renovará.', 'Los pies necesitan cuidados. La reflexología o caminar descalzo sobre el césped te conectará con la tierra y te equilibrará.', 'La salud mental es prioritaria esta semana. El arte, la música o la meditación son medicina para tu alma creativa.'],
      luck: ['Tu conexión espiritual atrae la buena fortuna. Confía en el flujo del universo y permítete soñar en grande. La magia existe para quienes creen.', 'Tu compasión regresa multiplicada. Ayuda a alguien que lo necesite y recibirás una bendición inesperada. El karma te sonríe.', 'Tu imaginación crea tu realidad. Visualiza tus metas con detalle y el universo encontrará la manera de materializarlas.'],
    },
  },
  monthly: {
    aries: {
      love: ['Este mes la comunicación será tu mayor aliada en el amor. Las conversaciones profundas fortalecerán tu vínculo de pareja. Los solteros tendrán varias oportunidades de conocer personas interesantes a través de actividades sociales.',
        'La pasión estará presente durante todo el mes, con un pico especial en la segunda semana. Aprovecha para revitalizar la chispa con tu pareja planeando citas creativas.',
        'Este mes cierra con energía positiva en el amor. Las decisiones que tomes ahora tendrán un impacto duradero en tu vida afectiva. Confía en tu corazón.'],
      money: ['Mes excelente para finanzas. Tu liderazgo natural abre puertas en el ámbito laboral y pueden surgir oportunidades de ascenso o nuevos proyectos. A mediados de mes, revisa tus inversiones.', 'La tercera semana trae una oportunidad financiera importante. Un proyecto paralelo podría generar ingresos adicionales significativos. Sé proactivo.',
        'Final de mes: momento de hacer balance financiero. Organiza tus cuentas y establece metas para el próximo mes. La planificación es tu mejor herramienta.'],
      health: ['Tu energía está en su punto máximo este mes. Es el momento ideal para iniciar un nuevo régimen de ejercicios o deporte. Tu cuerpo responde con vitalidad y entusiasmo.',
        'La segunda mitad del mes requiere atención a tu salud cardiovascular. Actividades moderadas pero constantes serán más beneficiosas que esfuerzos extremos.',
        'El mes cierra con una sensación de bienestar general. Mantén la rutina de ejercicios que has establecido y los resultados se notarán.'],
      luck: ['La suerte te acompaña este mes en el ámbito profesional. Tu iniciativa y valentía son recompensadas con oportunidades que impulsan tu carrera.',
        'La segunda semana es especialmente afortunada para viajes y aventuras. Una experiencia nueva te traerá crecimiento personal y profesional.',
        'El mes termina con una racha de buena suerte en el ámbito social. Nuevas amistades y conexiones valiosas llegan a tu vida.'],
    },
    tauro: {
      love: ['Este mes la estabilidad emocional es tu mayor fortaleza en el amor. Las relaciones existentes se fortalecen con gestos cotidianos de cariño y atención.',
        'A mediados de mes, una conversación pendiente encuentra su momento ideal. Habla con honestidad y escucha con paciencia para fortalecer el vínculo.',
        'El mes cierra con un ambiente de paz y armonía en el hogar. El amor florece en los pequeños momentos compartidos. Valora la compañía de tu ser querido.'],
      money: ['Mes de estabilidad financiera. Es buen momento para revisar tu presupuesto y ajustar gastos. La disciplina de principios de mes dará frutos más adelante.',
        'La tercera semana trae una oportunidad de inversión relacionada con el hogar o la propiedad. Analiza con calma antes de decidir.',
        'Final de mes: ingresos extras o reembolsos inesperados mejoran tu situación económica. Ahorra al menos una parte para futuros proyectos.'],
      health: ['Tu cuerpo te pide rutina y constancia este mes. Establecer horarios regulares para comer y dormir tendrá un impacto muy positivo en tu bienestar general.',
        'La tensión en cuello y hombros puede aparecer a mediados de mes. Incorpora estiramientos suaves y masajes a tu rutina semanal.',
        'El mes cierra con buena energía física. Una alimentación equilibrada y ejercicio moderado te mantendrán en óptimas condiciones.'],
      luck: ['La perseverancia da sus frutos este mes. Un proyecto que has estado cultivando muestra señales positivas de éxito. No te rindas, estás cada vez más cerca.',
        'Tu determinación atrae la buena fortuna en la segunda quincena. Las oportunidades llegan a quienes mantienen el rumbo con paciencia.',
        'El mes termina con la satisfacción de ver resultados concretos de tu esfuerzo constante. Celebra tus logros, grandes y pequeños.'],
    },
    geminis: {
      love: ['Este mes tu carisma y habilidad comunicativa están en su punto más alto. Aprovecha para expresar tus sentimientos con claridad y conquistar corazones.',
        'La segunda semana trae encuentros sociales que pueden tener un impacto en tu vida amorosa. Una conversación casual podría ser el inicio de algo especial.',
        'El mes cierra con mayor profundidad emocional en tus relaciones. Las conexiones superficiales dan paso a vínculos más significativos y auténticos.'],
      money: ['Tu versatilidad es tu mejor activo financiero este mes. Una idea creativa puede materializarse en ingresos adicionales si actúas con determinación.',
        'Cuidado con gastos impulsivos a mediados de mes. Tu entusiasmo puede llevarte a compras innecesarias. Haz una lista y mantén el foco.',
        'Final de mes: una oportunidad laboral relacionada con la comunicación o la tecnología se presenta. Evalúa con atención antes de decidir.'],
      health: ['Tu mente está hiperactiva este mes. Canaliza esa energía en actividades creativas y estimulantes. La meditación te ayudará a encontrar calma mental.',
        'A mediados de mes, tu sistema nervioso necesita pausas regulares. Incorpora descansos conscientes en tu jornada laboral.',
        'El mes cierra con mayor equilibrio entre actividad y descanso. Escucha a tu cuerpo y dale lo que necesita en cada momento.'],
      luck: ['Tu curiosidad es tu mejor aliada este mes. Explorar nuevos temas, lugares y personas te llevará por caminos afortunados e inesperados.',
        'La comunicación te trae buenas noticias en la segunda quincena. Un mensaje o llamada cambiará el rumbo de tu semana.',
        'El mes termina con una sensación de expansión y crecimiento. Las puertas que se abren ahora te llevarán a lugares emocionantes.'],
    },
    cancer: {
      love: ['Este mes tus emociones están a flor de piel, lo que te permite conectar profundamente con tu pareja. El hogar será el escenario de momentos románticos inolvidables.',
        'A mediados de mes, una conversación con la familia influye positivamente en tu vida amorosa. Los consejos de seres queridos traen claridad.',
        'El mes cierra con un ambiente de paz y seguridad en el amor. Las relaciones se fortalecen desde la confianza y el cuidado mutuo.'],
      money: ['Tu intuición financiera está especialmente afinada este mes. Confía en tu instinto para decisiones de inversión y compras importantes.',
        'Una oportunidad relacionada con el hogar o la familia trae beneficios económicos en la tercera semana. Podrías considerar invertir en mejoras para tu casa.',
        'Final de mes: es momento de revisar gastos y ajustar el presupuesto doméstico. Pequeños cambios en tus hábitos de consumo generarán ahorros significativos.'],
      health: ['Las emociones afectan tu sistema digestivo este mes. Practica alimentación consciente y evita comer como respuesta al estrés. Tu estómago te lo agradecerá.',
        'Necesitas tiempo a solas para recargar energías a mediados de mes. Un baño caliente, música suave y momentos de silencio te renovarán.',
        'El mes cierra con mayor equilibrio emocional y físico. La conexión con tu mundo interior te da la fuerza para enfrentar cualquier desafío.'],
      luck: ['La fortuna llega a través de la familia y los seres queridos este mes. Una reunión o conversación familiar traerá noticias que alegrarán tu corazón.',
        'Tu sensibilidad te permite leer las energías a tu alrededor con precisión. Confía en esa capacidad para tomar decisiones acertadas.',
        'El mes termina con una profunda sensación de gratitud y plenitud. Reconocer tus bendiciones atrae más abundancia a tu vida.'],
    },
    leo: {
      love: ['Este mes brillas con luz propia en el amor. Tu carisma y calidez atraen a tu pareja como nunca. Organiza momentos especiales para celebrar su amor.',
        'La segunda semana es especialmente romántica. Tu generosidad y detalles significativos tocarán el corazón de tu ser querido de una manera profunda.',
        'El mes cierra con energía de celebración en el amor. Una cita especial o evento social en pareja será el broche de oro para un mes maravilloso.'],
      money: ['Tu liderazgo brilla en el ámbito profesional este mes. Los proyectos que diriges avanzan significativamente y tu esfuerzo es reconocido y recompensado.',
        'Cuidado con gastos excesivos para impresionar a mediados de mes. Tu generosidad es admirable, pero asegúrate de mantener el equilibrio financiero.',
        'Final de mes: una oportunidad de inversión o negocio interesante se presenta. Tu confianza y visión te ayudarán a tomar la decisión correcta.'],
      health: ['Tu energía vital está radiante este mes. Aprovecha para iniciar un nuevo programa de ejercicios que te haga sentir fuerte y lleno de vitalidad.',
        'Tu corazón necesita atención en la segunda quincena. Actividades cardiovasculares moderadas beneficiarán tu salud a largo plazo.',
        'El mes cierra con una sensación de bienestar y plenitud física. El autocuidado y la atención a tu cuerpo dan resultados visibles.'],
      luck: ['Tu confianza atrae la buena fortuna como un imán este mes. El universo responde a tu seguridad interior con oportunidades y sincronicidades.',
        'El reconocimiento que esperas llega en la segunda semana. Tu esfuerzo y dedicación son vistos y aplaudidos por quienes admiras.',
        'El mes termina con una oleada de generosidad que regresa multiplicada. Ayudar a otros te trae bendiciones inesperadas.'],
    },
    virgo: {
      love: ['Este mes tu atención al detalle conquista corazones. Esos pequeños gestos que a veces pasan desapercibidos son los que más valora tu pareja hoy.',
        'A mediados de mes, relájate y deja de lado el perfeccionismo en el amor. No necesitas tener todo bajo control para merecer amor verdadero y auténtico.',
        'El mes cierra con una conversación profunda que fortalece el vínculo. Hablar de metas y sueños compartidos crea un futuro en común más sólido.'],
      money: ['Tu habilidad analítica brilla este mes en asuntos financieros. Revisa inversiones, busca oportunidades de optimización y organiza tu presupuesto.',
        'La tercera semana es ideal para hacer compras inteligentes. Tu capacidad de investigación te ayuda a encontrar las mejores ofertas y calidad.',
        'Final de mes: un ingreso extra relacionado con tu trabajo o habilidades llega. El esfuerzo constante da sus frutos económicos.'],
      health: ['Tu cuerpo responde bien a la rutina este mes. Establece horarios regulares y nota la diferencia en tu energía y bienestar general.',
        'El estrés se manifiesta en tensiones musculares a mediados de mes. Incorpora pausas activas y estiramientos en tu jornada.',
        'El mes cierra con sensación de logro y bienestar. La disciplina en el cuidado de tu salud da resultados visibles y duraderos.'],
      luck: ['Tu meticulosidad atrae la buena suerte este mes. Ese proyecto que has pulido durante semanas está listo para brillar y ser reconocido.',
        'La suerte favorece a quien se prepara. Tu dedicación constante crea tu propia fortuna. Sigue perfeccionando tus habilidades únicas.',
        'Ayudar a otros con tu sabiduría práctica te trae recompensas inesperadas. Tu generosidad intelectual abre puertas que no imaginabas.'],
    },
    libra: {
      love: ['Este mes el equilibrio y la armonía gobiernan tu vida amorosa. Busca el punto medio donde ambos se sientan escuchados y valorados por igual.',
        'Tu encanto natural está irresistible en la segunda semana. Aprovecha para crear momentos románticos en entornos estéticos y armoniosos.',
        'El mes cierra con decisiones importantes en pareja. El diálogo equilibrado y la búsqueda de consenso fortalecen la relación de manera significativa.'],
      money: ['Tu sentido de la justicia te beneficia financieramente este mes. Las negociaciones justas traerán beneficios para todas las partes involucradas.',
        'Invertir en arte, belleza o cultura en la tercera semana puede ser especialmente rentable. Tu sensibilidad estética tiene valor económico.',
        'Final de mes: revisa acuerdos financieros y contratos. La transparencia en asuntos económicos crea armonía y evita conflictos futuros.'],
      health: ['Tu salud se beneficia del equilibrio y la armonía este mes. Busca actividades que combinen movimiento con placer estético.',
        'Los riñones y la piel necesitan hidratación constante a mediados de mes. Bebe suficiente agua y cuida tu alimentación.',
        'El mes cierra con una sensación de paz y bienestar integral. El equilibrio entre cuerpo, mente y espíritu es tu mayor fortaleza.'],
      luck: ['Tu diplomacia atrae la buena fortuna este mes. Tu habilidad para crear consenso y armonía te abre puertas inesperadas en todos los ámbitos.',
        'La belleza que creas a tu alrededor regresa multiplicada en la segunda quincena. Decora, viste y vive rodeado de belleza.',
        'El mes termina con la sensación de que el universo te recompensa por tu búsqueda constante de equilibrio y justicia.'],
    },
    escorpio: {
      love: ['Este mes la pasión y la transformación gobiernan tu vida amorosa. Conéctate con tu pareja a un nivel profundo y transformador.',
        'A mediados de mes, una revelación cambia tu perspectiva del amor. Dejar ir viejos patrones te abre a una nueva forma de relacionarte.',
        'El mes cierra con una intensidad romántica que renueva la chispa. La vulnerabilidad compartida fortalece el vínculo de manera extraordinaria.'],
      money: ['Tu determinación te lleva al éxito financiero este mes. Un objetivo que parecía difícil está ahora a tu alcance. Persiste con intensidad.',
        'Transforma tus finanzas en la tercera semana. Deja atrás deudas y malos hábitos financieros para renacer económicamente.',
        'Final de mes: una investigación profunda revela una oportunidad de inversión que otros pasan por alto. Tu capacidad de análisis es tu ventaja.'],
      health: ['Tu energía vital está en su punto máximo este mes. Canaliza tu intensidad en actividades físicas que te apasionen y transformen tu cuerpo.',
        'Necesitas liberar emociones reprimidas a mediados de mes. El ejercicio intenso o la terapia te ayudarán a soltar lo que ya no necesitas.',
        'El mes cierra con una profunda renovación física y emocional. Has soltado lo viejo para dar la bienvenida a lo nuevo.'],
      luck: ['Tu intensidad atrae la fortuna este mes. Cuando pones toda tu pasión en algo, el universo responde con oportunidades y sincronicidades.',
        'La transformación trae buena suerte en la segunda quincena. Lo que termina da paso a algo mejor. Confía en el proceso.',
        'El mes termina con la certeza de que tu resiliencia es tu mayor fortuna. Tu capacidad de renacer es tu superpoder.'],
    },
    sagitario: {
      love: ['Este mes la aventura y el optimismo son tus aliados en el amor. Planea actividades diferentes que rompan la rutina y aviven la chispa.',
        'Tu honestidad es tu mejor herramienta en la segunda semana. Expresa tus sentimientos sin miedo y tu autenticidad atraerá a quienes te valoran.',
        'El mes cierra con una escapada o experiencia compartida que fortalecerá el vínculo. Los recuerdos creados juntos durarán para siempre.'],
      money: ['Tu optimismo financiero está respaldado por el universo este mes. Una oportunidad relacionada con viajes, educación o expansión se presenta.',
        'Invertir en conocimiento en la tercera semana te traerá retornos que van más allá del dinero. El aprendizaje es tu mejor inversión.',
        'Final de mes: mantén el equilibrio entre optimismo y prudencia. Tu entusiasmo es valioso, pero la planificación cuidadosa es necesaria.'],
      health: ['El movimiento es tu medicina este mes. Actividades al aire libre, deportes y exploración revitalizarán tu cuerpo y espíritu aventurero.',
        'Necesitas actividad física variada a mediados de mes. La monotonía te aburre, cambia tu rutina de ejercicios para mantener la motivación.',
        'El mes cierra con energía renovada y optimismo. El ejercicio regular combinado con descanso adecuado es la fórmula perfecta.'],
      luck: ['Tu optimismo es tu imán de la suerte este mes. Una actitud positiva atrae oportunidades y personas que enriquecen tu vida.',
        'La aventura te espera en cada esquina durante la segunda quincena. Di que sí a nuevas experiencias, la fortuna favorece a los valientes.',
        'El mes termina con la certeza de que tu filosofía de vida optimista es tu mayor tesoro. Compartir tu alegría multiplica tu fortuna.'],
    },
    capricornio: {
      love: ['Este mes tu compromiso y responsabilidad son tus mayores virtudes en el amor. Las relaciones construidas sobre bases sólidas perduran y se fortalecen.',
        'Equilibra trabajo y amor en la segunda semana. No dejes que las responsabilidades laborales apaguen la llama del romance.',
        'El mes cierra con planes a futuro en pareja que ilusionan y dan dirección. Hablar de metas compartidas fortalece el vínculo.'],
      money: ['Tu disciplina financiera da sus frutos este mes. Es momento de cosechar lo que has sembrado con esfuerzo y dedicación constante.',
        'El reconocimiento profesional llega en la tercera semana. Una promoción, aumento o nueva oportunidad laboral está en camino.',
        'Final de mes: planifica tu futuro financiero con cuidado. Un buen plan de inversión a largo plazo te dará la seguridad que tanto valoras.'],
      health: ['Tu resistencia es admirable pero no infinita. Este mes recuerda que el descanso es tan importante como el trabajo para mantener tu salud.',
        'Las articulaciones necesitan cuidados especiales a mediados de mes. Fortalece los músculos alrededor de rodillas y caderas.',
        'El mes cierra con una renovada conciencia sobre la importancia del equilibrio entre trabajo y descanso para tu bienestar.'],
      luck: ['Tu perseverancia crea tu propia suerte este mes. El éxito que llega es resultado directo de años de esfuerzo constante y dedicación.',
        'La disciplina y la estructura atraen la buena fortuna en la segunda quincena. Tu capacidad de planificar te lleva más lejos.',
        'El mes termina con el reconocimiento de tu autoridad y experiencia. Tu sabiduría es valorada y recompensada.'],
    },
    acuario: {
      love: ['Este mes tu originalidad es magnética en el amor. Muestra tu verdadera esencia sin miedo al juicio. Tu autenticidad es tu mayor atractivo.',
        'La amistad es la base del amor verdadero esta semana. Fortalece la conexión de amistad con tu pareja y el romance fluirá naturalmente.',
        'El mes cierra con una sorpresa creativa que renueva la chispa en tu relación. Tu mente innovadora encuentra formas únicas de expresar amor.'],
      money: ['Tu creatividad es tu mayor activo financiero este mes. Una idea innovadora puede convertirse en una fuente sólida de ingresos adicionales.',
        'La tecnología y la innovación te traen oportunidades económicas en la tercera semana. Un proyecto digital o startup podría ser muy rentable.',
        'Final de mes: el trabajo en equipo multiplica tus ingresos. Colabora con personas que compartan tu visión para lograr metas ambiciosas.'],
      health: ['Tu salud se beneficia de la innovación este mes. Prueba nuevas formas de ejercicio y alimentación que mantengan tu interés y motivación.',
        'El sistema circulatorio y nervioso necesitan atención a mediados de mes. La meditación y ejercicios de respiración te ayudarán a mantener el equilibrio.',
        'El mes cierra con una renovada conexión entre mente y cuerpo. La variedad en tu rutina de bienestar mantiene tu entusiasmo por cuidarte.'],
      luck: ['Tu individualidad es tu firma de la suerte este mes. Ser diferente no es un obstáculo, es tu mayor fortaleza y tu carta de presentación al universo.',
        'La innovación que aportas al mundo te devuelve oportunidades en la segunda quincena. Sigue creando e inventando sin miedo.',
        'El mes termina con nuevas conexiones sociales que te abren puertas inesperadas. Tu red de contactos es más valiosa de lo que crees.'],
    },
    piscis: {
      love: ['Este mes tu sensibilidad soñadora enamora y cautiva. Comparte tus sueños y fantasías con tu pareja y la conexión espiritual será más fuerte que nunca.',
        'Presta atención a las señales del universo a mediados de mes. Un encuentro casual o coincidencia tiene un significado más profundo.',
        'El mes cierra con un romanticismo poético que renueva la magia en tu relación. Expresa tus sentimientos con creatividad y sensibilidad.'],
      money: ['Tu intuición te guía hacia buenas decisiones financieras este mes. Si algo te parece correcto, confía en esa corazonada profunda.',
        'Tu creatividad artística puede ser fuente de ingresos en la tercera semana. Canaliza tu imaginación en proyectos que combinen pasión y rentabilidad.',
        'Final de mes: cuidado con la confusión financiera. Revisa tus cuentas con atención y no firmes nada que no entiendas completamente.'],
      health: ['Tu sensibilidad te hace absorber el estrés ambiental este mes. Rodéate de entornos tranquilos y personas que eleven tu espíritu.',
        'Los pies necesitan cuidados especiales a mediados de mes. La reflexología o caminar descalzo sobre la naturaleza te conectará y equilibrará.',
        'El mes cierra con una renovada conexión espiritual y emocional. El arte, la música o la meditación son medicina para tu alma.'],
      luck: ['Tu conexión espiritual atrae la buena fortuna este mes. Confía en el flujo del universo y permítete soñar sin límites. La magia existe.',
        'Tu compasión regresa multiplicada en la segunda quincena. Ayudar a quienes lo necesitan te trae bendiciones inesperadas.',
        'El mes termina con la certeza de que tu imaginación tiene poder creador. Visualiza tus metas con detalle y el universo las materializará.'],
    },
  },
};

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

function getReading(
  period: PeriodTab,
  sign: ZodiacSignId,
  category: CategoryId,
): string {
  const readings = READINGS[period][sign][category];
  const dayOfYear = getDayOfYear();
  // Rotate through the 3 readings per category based on day of year
  const idx = (dayOfYear + CATEGORIES.indexOf(category)) % readings.length;
  return readings[idx];
}

// ── Component ──────────────────────────────────────────────────────────────

const SIGN_IDS: ZodiacSignId[] = [
  'aries', 'tauro', 'geminis', 'cancer',
  'leo', 'virgo', 'libra', 'escorpio',
  'sagitario', 'capricornio', 'acuario', 'piscis',
];

const PERIODS: PeriodTab[] = ['daily', 'weekly', 'monthly'];

export default function HomePageClient() {
  const params = useParams();
  const locale = (params?.locale as Locale) || 'es';
  const dict = getDictionary(locale as Locale);

  const [selectedSign, setSelectedSign] = useState<ZodiacSignId | null>(null);
  const [period, setPeriod] = useState<PeriodTab>('daily');

  const periodLabels: Record<PeriodTab, string> = {
    daily: dict.today,
    weekly: dict.week,
    monthly: dict.month,
  };

  const categoryLabels: Record<CategoryId, string> = {
    love: dict.love,
    money: dict.money,
    health: dict.health,
    luck: dict.luck,
  };

  const signColors: Record<ZodiacSignId, string> = {
    aries: 'from-red-400 to-orange-500',
    tauro: 'from-emerald-400 to-teal-500',
    geminis: 'from-yellow-400 to-amber-500',
    cancer: 'from-sky-400 to-blue-500',
    leo: 'from-orange-400 to-red-500',
    virgo: 'from-green-400 to-emerald-500',
    libra: 'from-pink-400 to-rose-500',
    escorpio: 'from-purple-400 to-violet-500',
    sagitario: 'from-indigo-400 to-blue-500',
    capricornio: 'from-stone-400 to-zinc-500',
    acuario: 'from-cyan-400 to-sky-500',
    piscis: 'from-fuchsia-400 to-purple-500',
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-8 text-center sm:mb-12">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl tool-icon shadow-lg sm:h-16 sm:w-16">
          <span className="text-xl sm:text-2xl">🔮</span>
        </div>
        <h1 className="mb-2 text-3xl font-bold text-foreground sm:text-5xl">{dict.siteTitle}</h1>
        <p className="text-sm text-muted-foreground sm:text-lg">{dict.siteTagline}</p>
      </div>

      {/* Zodiac Sign Grid */}
      {!selectedSign && (
        <div>
          <h2 className="mb-6 text-center text-lg font-semibold text-muted-foreground sm:text-xl">
            {dict.selectSign}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
            {SIGN_IDS.map((id) => (
              <button
                key={id}
                onClick={() => setSelectedSign(id)}
                className="tool-card flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:gap-3 sm:p-5"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-xl shadow-sm sm:h-14 sm:w-14 sm:text-2xl ${signColors[id]}`}
                  style={{ color: 'white' }}
                >
                  {zodiacEmojis[id]}
                </div>
                <span className="text-sm font-medium text-foreground sm:text-base">
                  {dict.signs[id]}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Horoscope Reading */}
      {selectedSign && (
        <div>
          {/* Back Button */}
          <button
            onClick={() => setSelectedSign(null)}
            className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            {dict.selectSign}
          </button>

          {/* Selected Sign Header */}
          <div className="mb-6 flex items-center gap-4">
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl shadow-md sm:h-16 sm:w-16 sm:text-3xl ${signColors[selectedSign]}`}
              style={{ color: 'white' }}
            >
              {zodiacEmojis[selectedSign]}
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                {dict.signs[selectedSign]}
              </h2>
              <p className="text-sm text-muted-foreground">{dict.yourSign}</p>
            </div>
          </div>

          {/* Period Tabs */}
          <div className="mb-6 flex gap-2">
            {PERIODS.map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  period === p
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {periodLabels[p]}
              </button>
            ))}
          </div>

          {/* Reading Sections */}
          <div className="space-y-4">
            {CATEGORIES.map((cat) => (
              <div
                key={cat}
                className="rounded-xl border border-border bg-card p-4 sm:p-5"
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-lg">{cat === 'love' ? '❤️' : cat === 'money' ? '💰' : cat === 'health' ? '💪' : '🍀'}</span>
                  <h3 className="font-semibold text-foreground">
                    {categoryLabels[cat]}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {getReading(period, selectedSign, cat)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
