**Brief UX – Mockup preliminar para la interfaz de cliente** 

*Brief interno para el equipo de diseño UX* 

9 de junio de 2026 

| Proyecto  | Contender Logistics – Interfaz de Cliente  |
| :---- | :---- |
| **Propósito del documento**  | Guiar el primer mockup preliminar  |
| **Estado**  | Brief de trabajo basado en las últimas llamadas y notas del cliente  |
| **Idioma**  | Español  |

 

**1\. Contexto del proyecto** 

Estamos diseñando el primer mockup preliminar de la interfaz de cliente de Contender. El objetivo no es reinventar la plataforma desde cero, sino adaptar el sistema interno actual a una experiencia más simple, más limpia y más amigable para el cliente. 

La dirección del cliente es mantener la estructura actual como base, eliminar complejidad que solo sirve para uso interno, reducir fricción y hacer que la interfaz sea más fácil de entender y usar. El énfasis más fuerte de las llamadas fue simplicidad, facilidad de uso y reducción de la cantidad de información que el cliente debe entregar al inicio. 

**2\. Objetivo de este mockup** 

El mockup preliminar debe explorar cómo un cliente puede recorrer tres acciones principales: 

* Obtener una cotización rápidamente   
* Avanzar a la reserva con información de envío más detallada   
* Hacer seguimiento de los envíos de forma clara e intuitiva 

La experiencia debe sentirse operativa, autoservicio y liviana. No debe parecer una herramienta administrativa interna expuesta al cliente. Debe sentirse como un portal de cliente simplificado construido sobre el sistema existente. 

**3\. Dirección principal de UX** 

* Simplificar la experiencia interna actual en lugar de rediseñar el producto desde cero   
* Reducir módulos visibles y eliminar áreas solo internas como Settings   
* Usar revelación progresiva: pedir solo lo necesario en cada etapa   
* Hacer que cotizar sea rápido y de baja fricción   
* Mover la información detallada de shipper y consignee a la etapa de booking, no a la etapa inicial de cotización   
* Hacer que el tracking sea visible y útil incluso cuando no haya tracking perfecto vía API   
* Priorizar claridad, autoservicio y facilidad de navegación por encima de la densidad de funciones 

**4\. Supuesto principal de diseño** 

Por ahora, la interfaz de cliente debe diseñarse como una versión simplificada del producto actual, no como un producto separado con un modelo de navegación completamente distinto. 

* Mismo lenguaje general de layout   
* Menos módulos   
* Menos campos obligatorios   
* Acciones más claras   
* Menos ruido operativo 

En esta etapa, el diseñador no debe explorar estructuras radicalmente diferentes. El layout actual se considera una base fuerte y la tarea principal es simplificarlo. 

**5\. Áreas principales a incluir en el mockup preliminar** 

**A. Entrada al portal de cliente / estado inicial liviano** 

Crear una primera experiencia simple que oriente al usuario alrededor de las acciones principales: 

* Obtener cotización   
* Reservar envío   
* Rastrear envío 

Esto no necesita convertirse en un concepto completo de sitio web de marketing, pero sí debe sentirse conectado con un journey de cliente más amplio y con un futuro punto de entrada desde el sitio web. 

**B. Flujo de cotización – primer paso simplificado** 

Este es el flujo más importante a simplificar. La entrada de cotización debe pedir únicamente la información mínima necesaria para calcular una cotización. 

* Código postal/zip de origen   
* Código postal/zip de destino   
* Ciudad autocompletada a partir del código postal/zip cuando sea posible   
* Información de carga   
* Dimensiones del skid y peso   
* Accessorials como appointment, tailgate, residential, etc.   
* Fechas, cuando sea necesario 

La información detallada de shipper y consignee no debe solicitarse en este primer paso. 

**C. Estado de resultado de cotización** 

Después de enviar la información mínima, el usuario debe ver el precio rápidamente y entender con claridad cuál es el siguiente paso. 

* Mostrar claramente el resultado de la cotización   
* Hacer evidente la siguiente acción   
* Dar un camino claro para pasar a booking   
* Aclarar que el precio puede evolucionar cuando se agregue información más detallada del envío 

**D. Flujo de booking – información detallada después de cotizar** 

Una vez que el usuario decide reservar, el flujo debe recolectar el detalle operativo que no es necesario en la primera etapa de cotización. 

* Direcciones completas   
* Detalles del shipper   
* Detalles del consignee   
* Contactos   
* Horarios del envío   
* Campos operativos adicionales requeridos 

**E. Página de tracking / experiencia de rastreo** 

El tracking es un diferenciador visible importante y debe representarse como una experiencia basada en mapa, pero no como movimiento en vivo estilo Uber. 

* La visibilidad de ubicación general es suficiente   
* Usar íconos, marcadores e historial de estado para mostrar progreso   
* Diseñar para tracking por API y también para estados de fallback 

El mockup de tracking debe contemplar tres escenarios: 

1. Carrier con tracking por API: mostrar progreso en mapa con ubicación general del envío y estado.   
2. Carrier sin API pero con link externo de tracking: mostrar una interacción clara de “tracking link available”.   
3. Carrier sin API y sin link: mostrar un estado de fallback elegante para que la interfaz no se perciba rota. 

**F. Modelo de navegación liviano** 

Probar una navegación reducida, centrada en acciones relevantes para el cliente. Las áreas solo internas deben ocultarse o eliminarse. 

* Home / Overview   
* Quotes   
* Bookings o Shipments   
* Tracking   
* Invoices o Documents   
* Help / Support 

**6\. Notas de diseño para el UX designer** 

* La interfaz debe sentirse simple, clara, moderna y de baja fricción   
* Debe sentirse operativa, pero no excesivamente técnica   
* El patrón principal de interacción debe ser: primero cotizar, luego reservar y después rastrear   
* El usuario no debe sentirse intimidado por demasiados campos obligatorios   
* El diseño debe incluir elementos livianos de soporte como tooltips, helper text y explicaciones contextuales 

**7\. Fuera de alcance para este primer mockup** 

* Una app completa para carriers   
* Workflows complejos del lado del carrier   
* Dashboards completos de KPIs   
* Analítica o reporting avanzado   
* Tracking real de camión en movimiento   
* Tecnología de tracking personalizada para todos los carriers   
* Páginas completas de sitio web de marketing 

Estos son posibles desarrollos futuros, no prioridades del primer mockup preliminar. 

**8\. Supuestos de producto vigentes** 

* El producto de cara al cliente es una versión simplificada de la plataforma actual   
* Cotizar debe requerir información mínima   
* Booking es un segundo paso después de la cotización   
* Tracking es un diferenciador visible importante   
* El tracking en mapa es aproximado y orientado a estado, no movimiento real en tiempo real   
* Los tracking links de fallback son aceptables y deben diseñarse de forma intencional   
* Tabs innecesarias y herramientas internas deben ocultarse   
* Vale la pena explorar un punto de entrada público de instant quote como concepto de lead generation 

**9\. Preguntas abiertas que deben seguir visibles** 

* ¿La experiencia pública de instant quote debe ser parte del primer mockup o solo el portal con login?   
* ¿Invoices debe formar parte de la primera navegación?   
* ¿El tracking debe vivir dentro del detalle del shipment o tener una página propia?   
* ¿La home del portal debe ser una pantalla simple de overview o debe llevar directo a las acciones?   
* ¿Qué debe pasar cuando no exista tracking por API ni tracking link externo? 

Estas preguntas deben permanecer visibles, pero no deben bloquear la primera ronda de mockups. 

