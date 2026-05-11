## 1. Objetivo de la plataforma

Reusable Identity Platform.

## 2. Arquitectura por capas

- routes: Sólo enrutan las peticiones.
- middlewares: Serán los encargados de validaciones y análisis ANTES de llegar a controladores y negocio real. Dentro de los middlewares que utilizaremos estarán:
    - Auth Middleware: Se encargará de verificar JWT, sesiones y permisos.
    - Rate Limiter: Se encargará de proteger contra fuerza bruta, spam y abusos.
    - Validation Middleware: Se encargará de analizar datos de la petición, como body, params y query.
- controllers: La capa de controllers será responsable de recibir requests HTTP, extraer información relevante de la petición, delegar la lógica de negocio a los services correspondientes y retornar una response adecuada al cliente.
- services: Serán los encargados del CEREBRO del negocio, como por ejemplo lógica auth, reglas de negocio, seguridad, JWT, refresh tokens y validaciones complejas.
- repositories: Serán los encargados del acceso a los datos, de manera desacoplada, de tal forma de poder modificarlos. Esto permitirá modificar tecnologías de infraestructura (ORM, motor de base de datos, proveedores externos, etc.) sin afectar la lógica de negocio ni las capas superiores.

## 3. Arquitectura modular

- auth: Será el responsable de inicios de sesión, registros, JWT y refresh.
- sessions: Será responsable de gestionar sesiones activas, refresh tokens, revocaciones, invalidaciones y el ciclo de vida completo de autenticación persistente.
- security: Será responsable de mecanismos de protección defensiva como rate limiting, prevención de abuso, detección de comportamientos sospechosos y fortalecimiento general de la seguridad de la plataforma.
- audit: Será responsable de registros (logs), eventos y trazabilidad.

## 4. Flujo conceptual login

    1.- Usuario realiza login
    2.- Sistema busca usuario por email
    3.- Sistema valida existencia de la cuenta
    4.- Sistema compara password
    5.- Sistema crea sesión
    6.- Sistema genera JWT
    7.- Sistema genera Refresh Token

## 5. Filosofía de separación de responsabilidades

Cada capa y módulo tendrá una responsabilidad bien definida, de manera tal que podamos determinar funciones, reducción de errores, así como mejorar el testing, mantenimiento y seguridad.

Dentro de nuestro proyecto, encontraremos las siguientes capas y responsabilidades asociadas:
- Authentication: ¿Quién es?
- Authorization: ¿Qué puede hacer?
- Security: ¿Es seguro permitirle esta acción?
- Audit: ¿Qué ocurrió y cuándo?
- Session Management: ¿Esta sesión sigue siendo válida?

## 6. Beneficios arquitectura desacoplada

Los beneficios de una arquitectura desacoplada permitirán evolucionar módulos y capas de manera independiente, facilitando el mantenimiento, testing, depuración, escalabilidad y reemplazo de componentes tecnológicos sin comprometer la estabilidad general del sistema.

## 7. Filosofía Zero Trust

La plataforma seguirá un enfoque Zero Trust, donde ninguna entrada externa será considerada confiable por defecto.

Toda petición deberá ser:
- validada
- autenticada
- autorizada
- registrada
- limitada

El cliente nunca será considerado una fuente confiable de verdad.

## 8. Estrategia JWT y Refresh Tokens

- Los JWT tendrán una vida corta para reducir impacto ante robo de tokens.
- Los Refresh Tokens tendrán una vida más extensa y serán almacenados de forma segura.
- Los refresh tokens serán rotativos y revocables.
- El sistema utilizará sesiones persistentes almacenadas en base de datos.

## 9. Threat Modeling

La plataforma deberá considerar y mitigar múltiples superficies de ataque asociadas a sistemas de autenticación y gestión de sesiones.

Entre las amenazas consideradas se encuentran:

- brute force: El sistema deberá protegerse contra múltiples intentos automatizados de autenticación y creación abusiva de cuentas mediante mecanismos como rate limiting, bloqueos temporales, monitoreo y registros de eventos sospechosos.

- credential stuffing: El sistema deberá mitigar ataques basados en credenciales filtradas o reutilizadas mediante mecanismos de autenticación adicional, detección de comportamientos sospechosos, monitoreo de sesiones y auditoría de eventos.

- JWT theft: El robo de JWT deberá mitigarse utilizando tokens de corta duración, reduciendo así el impacto potencial ante compromiso de credenciales de acceso temporales.

- refresh token theft: El compromiso de refresh tokens deberá mitigarse mediante mecanismos de rotación, revocación y validación persistente de sesiones.

- session hijacking: El secuestro de sesiones deberá mitigarse mediante persistencia de sesiones en base de datos, invalidación de sesiones comprometidas y seguimiento contextual de dispositivos y conexiones.

- SQL injection: Los ataques de inyección SQL deberán prevenirse utilizando consultas parametrizadas y mecanismos seguros de acceso a datos, evitando concatenación manual de consultas.

- XSS: Los ataques Cross-Site Scripting deberán mitigarse mediante sanitización de datos, validación de entradas, políticas seguras de manejo de contenido y protección adecuada de tokens y cookies.

## 10. Filosofía Defense in Depth

La plataforma implementará una estrategia de seguridad basada en Defense in Depth, donde múltiples capas defensivas trabajarán de manera complementaria para reducir riesgos y limitar el impacto ante posibles vulnerabilidades o compromisos de seguridad.

Ningún mecanismo de protección individual será considerado suficiente por sí solo. Por ello, la seguridad de la plataforma se apoyará en múltiples controles defensivos distribuidos a lo largo de toda la arquitectura.

Entre las principales capas defensivas se contemplan:

- Rate Limiting
- Validation
- Authentication
- Authorization
- Session Validation
- Audit Logging

La combinación de estos mecanismos permitirá fortalecer la seguridad general del sistema, mejorar la trazabilidad de eventos y reducir superficies de ataque.

## 11. Estrategia de Sesiones

La plataforma implementará un sistema de sesiones persistentes con el objetivo de mantener control, validación y trazabilidad sobre los procesos de autenticación.

Entre las principales estrategias de gestión de sesiones se contemplan:

- tabla sessions: La plataforma utilizará una tabla de sesiones persistentes para almacenar y validar información asociada a autenticaciones activas, permitiendo seguimiento y control de sesiones.

- revocación: El sistema permitirá invalidar sesiones y tokens comprometidos o finalizados, evitando reutilización no autorizada.

- refresh rotation: Cada refresh token emitido invalidará el token anterior, reduciendo riesgos asociados a reutilización o compromiso de credenciales persistentes.

- lifecycle de sesiones: La plataforma mantendrá control del ciclo de vida completo de autenticación persistente, incluyendo creación, validación, renovación, expiración y revocación de sesiones.

## 12. Principio Zero Trust

La plataforma seguirá un enfoque de seguridad basado en Zero Trust, donde ninguna entrada externa será considerada confiable por defecto.

El cliente nunca será tratado como una fuente confiable de verdad, debido a que los entornos cliente pueden ser modificados, automatizados o manipulados maliciosamente.

Entre las amenazas consideradas se contemplan:

- modificación de requests
- alteración del frontend
- automatización de ataques
- falsificación de datos
- manipulación de tokens
- intentos de bypass de validaciones

Por esta razón, toda petición deberá ser validada, autenticada, autorizada y registrada desde el backend antes de permitir acceso a recursos protegidos o ejecución de operaciones sensibles.

## 13. Estrategia de autenticación

La plataforma implementará una estrategia de autenticación basada en tokens de acceso temporales, sesiones persistentes y mecanismos de renovación controlada de credenciales.

Entre las principales estrategias contempladas se encuentran:

- JWT corto: Los access tokens JWT tendrán una duración reducida con el objetivo de mitigar el impacto ante posibles compromisos o robos de credenciales temporales.

- refresh tokens persistentes: Se utilizarán refresh tokens de mayor duración para permitir renovación controlada de access tokens sin requerir autenticación constante del usuario. Los refresh tokens estarán asociados a sesiones persistentes y almacenados de forma segura.

- sesiones persistentes: La plataforma implementará sesiones persistentes para validar autenticaciones activas, controlar revocaciones, realizar seguimiento contextual y mantener trazabilidad sobre procesos de autenticación y renovación de credenciales.

## 14. Lifecycle de autenticación

La plataforma mantendrá control sobre el ciclo de vida completo de autenticación, contemplando todas las etapas asociadas a acceso, persistencia, renovación y finalización de sesiones autenticadas.

Entre las principales etapas del lifecycle de autenticación se contemplan:

- registro de usuario
- autenticación inicial (login)
- generación de sesión persistente
- emisión de access tokens JWT
- emisión y validación de refresh tokens
- renovación de credenciales mediante refresh rotation
- validación continua de sesiones activas
- revocación de sesiones comprometidas
- cierre de sesión (logout)
- expiración de tokens y sesiones

El control del lifecycle permitirá fortalecer la seguridad, trazabilidad y administración de autenticaciones persistentes dentro de la plataforma.

## 15. Stateful Hybrid Authentication

Debido a la naturaleza stateless de los JWT, la plataforma implementará un modelo híbrido de autenticación basado en access tokens temporales y sesiones persistentes almacenadas en base de datos.

Este enfoque permitirá complementar las ventajas de autenticación stateless de JWT con mecanismos stateful de control y validación de sesiones.

Entre los principales beneficios de esta estrategia se contemplan:

- control de sesiones activas
- revocación de autenticaciones comprometidas
- validación persistente de sesiones
- seguimiento contextual de autenticaciones
- trazabilidad de accesos
- fortalecimiento general de la seguridad de autenticación

## 16. Refresh Token Rotation

La plataforma implementará mecanismos de rotación de refresh tokens con el objetivo de reducir riesgos asociados a reutilización o compromiso de credenciales persistentes.

Cada proceso de renovación de autenticación generará un nuevo refresh token, invalidando automáticamente el token previamente emitido.

Esta estrategia permitirá detectar posibles reutilizaciones indebidas de credenciales persistentes y fortalecer la seguridad general del sistema de autenticación.

## 17. Diseño conceptual de base de datos

- users: La plataforma almacenará de manera persistente las identidades de usuarios autenticados que interactúen con el sistema, incluyendo información esencial de autenticación y control de acceso.

- sessions: La plataforma utilizará una tabla de sesiones persistentes para controlar, validar, auditar, trazar y revocar procesos de autenticación. Las sesiones constituirán el núcleo del sistema de autenticación persistente y estarán asociadas al lifecycle completo de autenticación.

- roles: La plataforma utilizará una tabla de roles para agrupar permisos y controlar accesos de usuarios autenticados dentro del sistema.

- permissions: La tabla de permisos almacenará de manera persistente los accesos granulares disponibles dentro de la plataforma.

- audit_logs: La plataforma almacenará eventos de seguridad, autenticación y trazabilidad en una tabla persistente de auditoría, permitiendo responder preguntas asociadas a eventos críticos del sistema como "¿Qué ocurrió?", "¿Cuándo ocurrió?" y "¿Quién realizó la acción?".

## 18. Estrategia de sesiones persistentes

La plataforma implementará un sistema de sesiones persistentes con el objetivo de mantener control, validación y trazabilidad sobre procesos de autenticación activos.

Las sesiones serán almacenadas de manera persistente en base de datos, permitiendo administrar autenticaciones activas, revocaciones, renovaciones de credenciales y seguimiento contextual de accesos.

La tabla sessions almacenará hashes de refresh tokens por motivos de seguridad, evitando exposición de credenciales persistentes originales ante posibles compromisos de la base de datos.

Además, las sesiones comprometidas, expiradas o invalidadas podrán ser revocadas desde la base de datos, impidiendo reutilización de credenciales asociadas.

## 19. Estrategia RBAC

La plataforma implementará un modelo RBAC (Role-Based Access Control) para gestionar autorización y control de acceso dentro del sistema.

Los permisos representarán capacidades o accesos granulares disponibles dentro de la plataforma, mientras que los roles actuarán como agrupaciones lógicas de permisos reutilizables.

La relación entre roles y permisos será de tipo muchos a muchos, implementándose mediante la tabla role_permissions.

De igual forma, los usuarios podrán asociarse a múltiples roles dependiendo de sus responsabilidades dentro del sistema.

## 20. Estrategia de auditoría

La plataforma implementará mecanismos de auditoría persistente con el objetivo de registrar eventos críticos relacionados con autenticación, autorización, seguridad y operaciones sensibles del sistema.

La auditoría permitirá mantener trazabilidad sobre acciones realizadas dentro de la plataforma, facilitando monitoreo, investigaciones, debugging, análisis de incidentes y fortalecimiento general de seguridad.

Entre los principales eventos auditables se contemplan:

- inicios de sesión exitosos
- intentos fallidos de autenticación
- revocaciones de sesiones
- cambios de credenciales
- asignaciones de roles y permisos
- accesos a recursos protegidos
- eventos relacionados con seguridad

La información auditada permitirá responder preguntas críticas como:

- ¿Qué ocurrió?
- ¿Quién realizó la acción?
- ¿Cuándo ocurrió?
- ¿Desde qué contexto se ejecutó la operación?

## 21. Integridad y constraints

La plataforma implementará restricciones e integridad a nivel de base de datos con el objetivo de fortalecer consistencia, seguridad y confiabilidad de la información persistida.

Entre las principales estrategias se contemplan:

- UNIQUE: Los correos electrónicos asociados a usuarios deberán ser únicos e irrepetibles dentro del sistema.

- FOREIGN KEYS: Se implementarán claves foráneas para garantizar integridad referencial entre entidades relacionadas.

- índices: Se utilizarán índices en campos críticos como correos electrónicos y referencias de sesiones con el objetivo de optimizar búsquedas y consultas frecuentes.

- NOT NULL: Se implementarán restricciones NOT NULL en campos obligatorios para evitar registros inconsistentes o incompletos.

## 22. Trust Boundaries

La plataforma asumirá que ninguna entrada externa será confiable por defecto, incluyendo clientes, dispositivos, peticiones, tokens o datos provenientes de sistemas externos.

El backend actuará como única fuente confiable de validación y decisión, siendo responsable de autenticar, autorizar, validar, registrar, limitar y revocar operaciones cuando corresponda.

Toda interacción crítica dentro del sistema deberá atravesar mecanismos de validación y control antes de permitir acceso a recursos protegidos o ejecución de operaciones sensibles.

La plataforma implementará trust boundaries claramente definidos entre entornos externos no confiables y componentes internos protegidos del sistema.

## 23. Backend as Source of Truth

La plataforma implementará una arquitectura donde el backend actuará como única fuente confiable de verdad para procesos de autenticación, autorización y validación de acceso.

Todas las decisiones relacionadas con permisos, privilegios, acceso a recursos protegidos y ejecución de operaciones sensibles deberán validarse explícitamente desde el servidor.

Debido a la naturaleza no confiable de entornos cliente, el frontend nunca será considerado una fuente segura de validación o autorización.

Entre las amenazas consideradas se contemplan:

- modificación maliciosa del cuerpo de peticiones
- alteración de cabeceras HTTP
- manipulación de tokens JWT
- adulteración de datos enviados desde formularios
- automatización de peticiones
- intentos de bypass de validaciones

Por esta razón, toda información proveniente del cliente deberá ser validada, sanitizada y autorizada desde el backend antes de ser utilizada dentro del sistema.

## 24. Least Privilege

La plataforma implementará el principio de mínimo privilegio (Least Privilege), otorgando únicamente los permisos estrictamente necesarios para la ejecución de acciones autorizadas dentro del sistema.

Los usuarios autenticados sólo podrán acceder a recursos, operaciones y capacidades explícitamente habilitadas según sus roles y permisos asociados.

La filosofía de mínimo privilegio permitirá reducir superficies de ataque, limitar impacto ante posibles compromisos de seguridad y fortalecer el control de acceso general de la plataforma.

## 25. Secure by Default

La plataforma seguirá una estrategia Secure by Default, donde todo acceso a recursos protegidos y operaciones sensibles será denegado por defecto hasta que exista una autorización explícita válida.

Ningún usuario, rol o proceso obtendrá privilegios implícitos automáticamente.

Los permisos y capacidades del sistema deberán ser concedidos explícitamente mediante mecanismos formales de autenticación y autorización.

Este enfoque permitirá reducir riesgos asociados a configuraciones inseguras, privilegios excesivos y accesos no autorizados.

## 26. Contextual Security

La plataforma implementará mecanismos de seguridad contextual con el objetivo de fortalecer monitoreo, auditoría y detección de comportamientos potencialmente sospechosos.

El sistema podrá considerar contexto asociado a procesos de autenticación y acceso, incluyendo información como:

- direcciones IP
- dispositivos utilizados
- user agents
- patrones de comportamiento
- ubicaciones geográficas futuras

La seguridad contextual permitirá detectar eventos anómalos o accesos inusuales, fortaleciendo mecanismos defensivos y trazabilidad de autenticación dentro de la plataforma.

## 27. Fail Securely

La plataforma implementará una estrategia Fail Securely, donde cualquier error, validación fallida, inconsistencia o excepción de seguridad provocará denegación de acceso por defecto.

El sistema nunca deberá conceder permisos, privilegios o acceso a recursos protegidos ante estados ambiguos, validaciones incompletas o fallos internos de seguridad.

Además, los eventos relacionados con errores críticos, validaciones fallidas o incidentes de seguridad deberán ser registrados para fines de auditoría, monitoreo e investigación.

## 28. Conclusiones del Día 1

Durante el Día 1 se definieron las bases arquitectónicas, defensivas y conceptuales de la plataforma RPCSoft Identity Platform.

La plataforma será construida bajo principios de seguridad, desacoplamiento, trazabilidad y reutilización, utilizando una arquitectura modular orientada a autenticación persistente, control de sesiones y defensa en profundidad.

Las decisiones arquitectónicas tomadas durante esta etapa permitirán construir una plataforma reusable, escalable y preparada para integrarse posteriormente en distintos sistemas y aplicaciones.