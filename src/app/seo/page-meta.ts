/**
 * Metadatos SEO por ruta (título, descripción, prioridad del sitemap y JSON-LD).
 * Fuente única: la usan el servicio SEO, la prueba de unicidad y el script de build (sitemap).
 */
export interface PageMeta {
  readonly title: string;
  readonly description: string;
  readonly ogAlt: string;
  /** Prioridad en el sitemap. */
  readonly priority: string;
  /** Color de la barra del navegador (por defecto el del sitio). */
  readonly themeColor?: string;
  /** Datos estructurados (JSON-LD) completos con `@context` y `@graph`. */
  readonly jsonLd: Record<string, unknown> | null;
}

export const PAGE_META: Readonly<Record<string, PageMeta>> = {
  "/": {
    "title": "Eficiencia operativa y software a medida en Colombia | Elevator Labs",
    "description": "Impulsamos la eficiencia operativa con tecnología: mejora y automatización de procesos, software a medida, integraciones e IA para empresas de Colombia y LATAM.",
    "ogAlt": "Elevator Labs: eficiencia operativa impulsada por tecnología",
    "priority": "1.0",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://elevatorlabs.io/#organization",
          "name": "Elevator Labs",
          "url": "https://elevatorlabs.io/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://elevatorlabs.io/assets/images/logos/elevator-labs-512.png",
            "width": 512,
            "height": 512
          },
          "image": "https://elevatorlabs.io/assets/images/og/elevator-labs.png",
          "description": "Empresa de tecnología en Medellín, Colombia, que impulsa la eficiencia operativa de las empresas: mejora y automatización de procesos, software a medida, aplicaciones web y móviles, plataformas SaaS, integraciones e inteligencia artificial para Colombia y Latinoamérica.",
          "email": "info@elevatorlabs.io",
          "telephone": "+573017175823",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Medellín",
            "addressRegion": "Antioquia",
            "addressCountry": "CO"
          },
          "areaServed": [
            {
              "@type": "Country",
              "name": "Colombia"
            },
            {
              "@type": "Place",
              "name": "Latinoamérica"
            }
          ],
          "knowsLanguage": [
            "es",
            "en"
          ],
          "sameAs": [
            "https://www.linkedin.com/company/elevator-labs-io"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "sales",
            "telephone": "+573017175823",
            "email": "info@elevatorlabs.io",
            "areaServed": [
              "CO",
              "MX",
              "PE",
              "CL",
              "EC",
              "AR",
              "PA",
              "CR",
              "US",
              "ES"
            ],
            "availableLanguage": [
              "Spanish",
              "English"
            ]
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://elevatorlabs.io/#website",
          "url": "https://elevatorlabs.io/",
          "name": "Elevator Labs",
          "inLanguage": "es",
          "publisher": {
            "@id": "https://elevatorlabs.io/#organization"
          }
        },
        {
          "@type": "WebPage",
          "@id": "https://elevatorlabs.io/#webpage",
          "url": "https://elevatorlabs.io/",
          "name": "Eficiencia operativa y software a medida en Colombia | Elevator Labs",
          "isPartOf": {
            "@id": "https://elevatorlabs.io/#website"
          },
          "about": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "inLanguage": "es"
        },
        {
          "@type": "Service",
          "name": "Mejora de procesos",
          "serviceType": "Mejora de procesos",
          "description": "Mapeamos tu operación, medimos dónde se pierde tiempo y rediseñamos el proceso.",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "url": "https://elevatorlabs.io/servicios/mejora-de-procesos"
        },
        {
          "@type": "Service",
          "name": "Automatización e IA",
          "serviceType": "Automatización e IA",
          "description": "Integraciones y flujos con inteligencia artificial que eliminan la doble digitación.",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "url": "https://elevatorlabs.io/servicios/integraciones-e-inteligencia-artificial"
        },
        {
          "@type": "Service",
          "name": "Software a medida",
          "serviceType": "Software a medida",
          "description": "Sistemas web, ERP y CRM hechos para cómo trabaja tu empresa.",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "url": "https://elevatorlabs.io/servicios/desarrollo-de-software-a-medida"
        },
        {
          "@type": "Service",
          "name": "Aplicaciones móviles",
          "serviceType": "Aplicaciones móviles",
          "description": "Apps para iOS y Android que llevan tus procesos a campo y a tus clientes.",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "url": "https://elevatorlabs.io/servicios/desarrollo-de-aplicaciones-moviles"
        },
        {
          "@type": "Service",
          "name": "Plataformas SaaS",
          "serviceType": "Plataformas SaaS",
          "description": "Convierte lo que tu empresa sabe hacer en un producto digital con suscripciones.",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "url": "https://elevatorlabs.io/servicios/desarrollo-saas"
        },
        {
          "@type": "Service",
          "name": "Cloud, DevOps y auditoría",
          "serviceType": "Cloud, DevOps y auditoría",
          "description": "Infraestructura segura, despliegue continuo, monitoreo y auditoría de tu software.",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "url": "https://elevatorlabs.io/servicios/cloud-devops-y-auditoria"
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "¿Cómo mejora la tecnología la eficiencia operativa?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Reduce el trabajo manual, evita errores de digitación, conecta tus sistemas para que la información fluya sola y te da indicadores en tiempo real. Así tu equipo hace más, en menos tiempo y con menos costo."
              }
            },
            {
              "@type": "Question",
              "name": "¿Solo desarrollan software?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Empezamos por el proceso: a veces basta con ordenar un flujo o aplicar una metodología; otras conviene automatizar, integrar sistemas o desarrollar software a medida."
              }
            },
            {
              "@type": "Question",
              "name": "¿Cuánto cuesta?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Depende del alcance. Tras un diagnóstico inicial sin costo te enviamos en 48 horas una propuesta con alcance, indicadores, tiempos y precio. Puedes empezar por el proceso de mayor impacto."
              }
            },
            {
              "@type": "Question",
              "name": "¿Cuánto tiempo tarda?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Un diagnóstico toma de 1 a 3 semanas; una primera automatización, de 3 a 6; un software a medida, de 6 a 12. Desde el primer sprint ves avances cada semana."
              }
            },
            {
              "@type": "Question",
              "name": "¿Trabajan con empresas fuera de Colombia?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sí. Desde Medellín trabajamos de forma remota con empresas de Latinoamérica, Estados Unidos y España, en español o inglés."
              }
            }
          ]
        }
      ]
    }
  },
  "/servicios/mejora-de-procesos": {
    "title": "Mejora de procesos y eficiencia operativa | Elevator Labs",
    "description": "Mejora de procesos con tecnología en Colombia: diagnóstico de la operación, rediseño, automatización e indicadores para reducir tiempos, costos y errores.",
    "ogAlt": "Mejora de procesos y eficiencia operativa — Elevator Labs",
    "priority": "0.9",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://elevatorlabs.io/#organization",
          "name": "Elevator Labs",
          "url": "https://elevatorlabs.io/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://elevatorlabs.io/assets/images/logos/elevator-labs-512.png",
            "width": 512,
            "height": 512
          },
          "image": "https://elevatorlabs.io/assets/images/og/elevator-labs.png",
          "description": "Empresa de tecnología en Medellín, Colombia, que impulsa la eficiencia operativa de las empresas: mejora y automatización de procesos, software a medida, aplicaciones web y móviles, plataformas SaaS, integraciones e inteligencia artificial para Colombia y Latinoamérica.",
          "email": "info@elevatorlabs.io",
          "telephone": "+573017175823",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Medellín",
            "addressRegion": "Antioquia",
            "addressCountry": "CO"
          },
          "areaServed": [
            {
              "@type": "Country",
              "name": "Colombia"
            },
            {
              "@type": "Place",
              "name": "Latinoamérica"
            }
          ],
          "knowsLanguage": [
            "es",
            "en"
          ],
          "sameAs": [
            "https://www.linkedin.com/company/elevator-labs-io"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "sales",
            "telephone": "+573017175823",
            "email": "info@elevatorlabs.io",
            "areaServed": [
              "CO",
              "MX",
              "PE",
              "CL",
              "EC",
              "AR",
              "PA",
              "CR",
              "US",
              "ES"
            ],
            "availableLanguage": [
              "Spanish",
              "English"
            ]
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://elevatorlabs.io/#website",
          "url": "https://elevatorlabs.io/",
          "name": "Elevator Labs",
          "inLanguage": "es",
          "publisher": {
            "@id": "https://elevatorlabs.io/#organization"
          }
        },
        {
          "@type": "WebPage",
          "@id": "https://elevatorlabs.io/servicios/mejora-de-procesos#webpage",
          "url": "https://elevatorlabs.io/servicios/mejora-de-procesos",
          "name": "Mejora de procesos y eficiencia operativa | Elevator Labs",
          "description": "Mejora de procesos con tecnología en Colombia: diagnóstico de la operación, rediseño, automatización e indicadores para reducir tiempos, costos y errores.",
          "isPartOf": {
            "@id": "https://elevatorlabs.io/#website"
          },
          "breadcrumb": {
            "@id": "https://elevatorlabs.io/servicios/mejora-de-procesos#breadcrumb"
          },
          "inLanguage": "es"
        },
        {
          "@type": "Service",
          "@id": "https://elevatorlabs.io/servicios/mejora-de-procesos#service",
          "name": "Mejora de procesos y eficiencia operativa",
          "serviceType": "Mejora de procesos y eficiencia operativa",
          "description": "Mejora de procesos con tecnología en Colombia: diagnóstico de la operación, rediseño, automatización e indicadores para reducir tiempos, costos y errores.",
          "url": "https://elevatorlabs.io/servicios/mejora-de-procesos",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Cómo mejoramos tus procesos",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Diagnóstico de la operación",
                  "description": "Entrevistas, observación y datos para mapear el proceso real, sus tiempos, costos y cuellos de botella."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Indicadores de partida",
                  "description": "Definimos qué medir (tiempo de ciclo, costo por transacción, errores, capacidad) y tomamos la línea base."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Rediseño del proceso",
                  "description": "Eliminamos pasos sin valor, aclaramos responsables y elegimos qué automatizar y qué no."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Implementación con tecnología",
                  "description": "Metodologías de trabajo, automatizaciones, integraciones o software a medida, según lo que cada mejora necesite."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Adopción y mejora continua",
                  "description": "Capacitamos a tu equipo, medimos el resultado contra la línea base y seguimos optimizando."
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://elevatorlabs.io/servicios/mejora-de-procesos#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Inicio",
              "item": "https://elevatorlabs.io/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Servicios",
              "item": "https://elevatorlabs.io/#servicios"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Mejora de procesos y eficiencia operativa",
              "item": "https://elevatorlabs.io/servicios/mejora-de-procesos"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "¿Qué es la eficiencia operativa?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Es la capacidad de una empresa de entregar sus productos o servicios con el menor uso posible de tiempo, dinero y esfuerzo sin perder calidad. Se mejora simplificando procesos, eliminando tareas manuales y midiendo resultados."
              }
            },
            {
              "@type": "Question",
              "name": "¿Cuánto tarda un diagnóstico de procesos?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Entre 1 y 3 semanas según el número de áreas y procesos. Al final recibes el mapa del proceso actual, los indicadores de partida y un plan de mejora priorizado por impacto y esfuerzo."
              }
            },
            {
              "@type": "Question",
              "name": "¿Siempre terminan desarrollando software?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Si la mejora se logra ordenando el flujo, con una metodología de trabajo o configurando herramientas que ya usas, eso es lo que recomendamos. Desarrollamos a la medida solo cuando aporta más valor."
              }
            },
            {
              "@type": "Question",
              "name": "¿Cómo miden los resultados?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Con los indicadores definidos en el diagnóstico, por ejemplo horas por proceso, costo por transacción, errores o tiempo de respuesta, comparados antes y después de cada mejora."
              }
            }
          ]
        }
      ]
    }
  },
  "/servicios/desarrollo-de-software-a-medida": {
    "title": "Desarrollo de software a medida en Colombia | Elevator Labs",
    "description": "Desarrollo de software a medida en Medellín: aplicaciones web, sistemas internos, ERP y CRM hechos para tu operación. Propuesta con alcance y precio en 48 h.",
    "ogAlt": "Desarrollo de software a medida — Elevator Labs",
    "priority": "0.9",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://elevatorlabs.io/#organization",
          "name": "Elevator Labs",
          "url": "https://elevatorlabs.io/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://elevatorlabs.io/assets/images/logos/elevator-labs-512.png",
            "width": 512,
            "height": 512
          },
          "image": "https://elevatorlabs.io/assets/images/og/elevator-labs.png",
          "description": "Empresa de tecnología en Medellín, Colombia, que impulsa la eficiencia operativa de las empresas: mejora y automatización de procesos, software a medida, aplicaciones web y móviles, plataformas SaaS, integraciones e inteligencia artificial para Colombia y Latinoamérica.",
          "email": "info@elevatorlabs.io",
          "telephone": "+573017175823",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Medellín",
            "addressRegion": "Antioquia",
            "addressCountry": "CO"
          },
          "areaServed": [
            {
              "@type": "Country",
              "name": "Colombia"
            },
            {
              "@type": "Place",
              "name": "Latinoamérica"
            }
          ],
          "knowsLanguage": [
            "es",
            "en"
          ],
          "sameAs": [
            "https://www.linkedin.com/company/elevator-labs-io"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "sales",
            "telephone": "+573017175823",
            "email": "info@elevatorlabs.io",
            "areaServed": [
              "CO",
              "MX",
              "PE",
              "CL",
              "EC",
              "AR",
              "PA",
              "CR",
              "US",
              "ES"
            ],
            "availableLanguage": [
              "Spanish",
              "English"
            ]
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://elevatorlabs.io/#website",
          "url": "https://elevatorlabs.io/",
          "name": "Elevator Labs",
          "inLanguage": "es",
          "publisher": {
            "@id": "https://elevatorlabs.io/#organization"
          }
        },
        {
          "@type": "WebPage",
          "@id": "https://elevatorlabs.io/servicios/desarrollo-de-software-a-medida#webpage",
          "url": "https://elevatorlabs.io/servicios/desarrollo-de-software-a-medida",
          "name": "Desarrollo de software a medida en Colombia | Elevator Labs",
          "description": "Desarrollo de software a medida en Medellín: aplicaciones web, sistemas internos, ERP y CRM hechos para tu operación. Propuesta con alcance y precio en 48 h.",
          "isPartOf": {
            "@id": "https://elevatorlabs.io/#website"
          },
          "breadcrumb": {
            "@id": "https://elevatorlabs.io/servicios/desarrollo-de-software-a-medida#breadcrumb"
          },
          "inLanguage": "es"
        },
        {
          "@type": "Service",
          "@id": "https://elevatorlabs.io/servicios/desarrollo-de-software-a-medida#service",
          "name": "Desarrollo de software a medida",
          "serviceType": "Desarrollo de software a medida",
          "description": "Desarrollo de software a medida en Medellín: aplicaciones web, sistemas internos, ERP y CRM hechos para tu operación. Propuesta con alcance y precio en 48 h.",
          "url": "https://elevatorlabs.io/servicios/desarrollo-de-software-a-medida",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Qué software a medida desarrollamos",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Aplicaciones web empresariales",
                  "description": "Portales, plataformas y herramientas internas con roles, permisos, reportes y auditoría."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "ERP, CRM e inventarios a la medida",
                  "description": "Sistemas que modelan tus procesos reales en lugar de obligarte a cambiar la operación."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Portales de clientes y proveedores",
                  "description": "Autogestión de pedidos, documentos, pagos y soporte para reducir trabajo manual."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Modernización de sistemas heredados",
                  "description": "Migramos software antiguo a una arquitectura moderna sin detener tu operación."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "APIs y backends escalables",
                  "description": "Servicios seguros, documentados y listos para integrarse con apps, socios y terceros."
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://elevatorlabs.io/servicios/desarrollo-de-software-a-medida#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Inicio",
              "item": "https://elevatorlabs.io/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Servicios",
              "item": "https://elevatorlabs.io/#servicios"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Desarrollo de software a medida",
              "item": "https://elevatorlabs.io/servicios/desarrollo-de-software-a-medida"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "¿Cuánto cuesta un software a medida en Colombia?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Depende del número de módulos, usuarios, integraciones y plataformas. Tras una llamada de diagnóstico sin costo te enviamos en 48 horas una propuesta con alcance, tiempos y precio, y te sugerimos cómo dividir el proyecto en fases para invertir de forma gradual."
              }
            },
            {
              "@type": "Question",
              "name": "¿Cuánto tarda el desarrollo de un software a medida?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Un MVP suele estar listo entre 6 y 12 semanas. Sistemas más grandes se entregan por fases, con una versión funcionando cada semana desde el primer sprint."
              }
            },
            {
              "@type": "Question",
              "name": "¿Pueden mejorar un sistema que ya tenemos?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sí. Auditamos el código y la arquitectura actuales, proponemos un plan priorizado y lo modernizamos por partes, sin detener la operación."
              }
            },
            {
              "@type": "Question",
              "name": "¿Qué recibimos al terminar?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "El código fuente, la documentación técnica y de usuario, los accesos a la infraestructura y una sesión de transferencia de conocimiento con tu equipo."
              }
            }
          ]
        }
      ]
    }
  },
  "/servicios/desarrollo-de-aplicaciones-moviles": {
    "title": "Desarrollo de aplicaciones móviles iOS y Android | Elevator Labs",
    "description": "Desarrollo de apps móviles para iOS y Android en Colombia: diseño UX, Flutter o React Native, backend y publicación en tiendas. Cotiza tu app en 48 h.",
    "ogAlt": "Desarrollo de aplicaciones móviles — Elevator Labs",
    "priority": "0.9",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://elevatorlabs.io/#organization",
          "name": "Elevator Labs",
          "url": "https://elevatorlabs.io/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://elevatorlabs.io/assets/images/logos/elevator-labs-512.png",
            "width": 512,
            "height": 512
          },
          "image": "https://elevatorlabs.io/assets/images/og/elevator-labs.png",
          "description": "Empresa de tecnología en Medellín, Colombia, que impulsa la eficiencia operativa de las empresas: mejora y automatización de procesos, software a medida, aplicaciones web y móviles, plataformas SaaS, integraciones e inteligencia artificial para Colombia y Latinoamérica.",
          "email": "info@elevatorlabs.io",
          "telephone": "+573017175823",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Medellín",
            "addressRegion": "Antioquia",
            "addressCountry": "CO"
          },
          "areaServed": [
            {
              "@type": "Country",
              "name": "Colombia"
            },
            {
              "@type": "Place",
              "name": "Latinoamérica"
            }
          ],
          "knowsLanguage": [
            "es",
            "en"
          ],
          "sameAs": [
            "https://www.linkedin.com/company/elevator-labs-io"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "sales",
            "telephone": "+573017175823",
            "email": "info@elevatorlabs.io",
            "areaServed": [
              "CO",
              "MX",
              "PE",
              "CL",
              "EC",
              "AR",
              "PA",
              "CR",
              "US",
              "ES"
            ],
            "availableLanguage": [
              "Spanish",
              "English"
            ]
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://elevatorlabs.io/#website",
          "url": "https://elevatorlabs.io/",
          "name": "Elevator Labs",
          "inLanguage": "es",
          "publisher": {
            "@id": "https://elevatorlabs.io/#organization"
          }
        },
        {
          "@type": "WebPage",
          "@id": "https://elevatorlabs.io/servicios/desarrollo-de-aplicaciones-moviles#webpage",
          "url": "https://elevatorlabs.io/servicios/desarrollo-de-aplicaciones-moviles",
          "name": "Desarrollo de aplicaciones móviles iOS y Android | Elevator Labs",
          "description": "Desarrollo de apps móviles para iOS y Android en Colombia: diseño UX, Flutter o React Native, backend y publicación en tiendas. Cotiza tu app en 48 h.",
          "isPartOf": {
            "@id": "https://elevatorlabs.io/#website"
          },
          "breadcrumb": {
            "@id": "https://elevatorlabs.io/servicios/desarrollo-de-aplicaciones-moviles#breadcrumb"
          },
          "inLanguage": "es"
        },
        {
          "@type": "Service",
          "@id": "https://elevatorlabs.io/servicios/desarrollo-de-aplicaciones-moviles#service",
          "name": "Desarrollo de aplicaciones móviles",
          "serviceType": "Desarrollo de aplicaciones móviles",
          "description": "Desarrollo de apps móviles para iOS y Android en Colombia: diseño UX, Flutter o React Native, backend y publicación en tiendas. Cotiza tu app en 48 h.",
          "url": "https://elevatorlabs.io/servicios/desarrollo-de-aplicaciones-moviles",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Qué incluye el desarrollo de tu app",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Diseño UX/UI en Figma",
                  "description": "Prototipo navegable para validar la experiencia con usuarios antes de programar."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "App multiplataforma",
                  "description": "Flutter o React Native para iOS y Android con rendimiento cercano al nativo y menor costo."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Backend, API y panel de administración",
                  "description": "Usuarios, pagos, notificaciones push y gestión de contenido desde la web."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Publicación en App Store y Google Play",
                  "description": "Nos encargamos de la configuración, las capturas y la revisión de las tiendas."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Analítica, soporte y nuevas versiones",
                  "description": "Medimos el uso real y evolucionamos la app con actualizaciones continuas."
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://elevatorlabs.io/servicios/desarrollo-de-aplicaciones-moviles#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Inicio",
              "item": "https://elevatorlabs.io/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Servicios",
              "item": "https://elevatorlabs.io/#servicios"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Desarrollo de aplicaciones móviles",
              "item": "https://elevatorlabs.io/servicios/desarrollo-de-aplicaciones-moviles"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "¿Cuánto cuesta desarrollar una app móvil?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Depende de las funcionalidades, las integraciones y si necesitas panel de administración. Con una llamada de diagnóstico sin costo te enviamos en 48 horas una propuesta con alcance, tiempos y precio, empezando por un MVP."
              }
            },
            {
              "@type": "Question",
              "name": "¿Desarrollan apps nativas o multiplataforma?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Recomendamos multiplataforma (Flutter o React Native) para la mayoría de proyectos porque reduce costo y tiempo con una sola base de código. Si tu caso exige nativo, lo hacemos nativo."
              }
            },
            {
              "@type": "Question",
              "name": "¿Se encargan de publicar la app en las tiendas?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sí. Configuramos las cuentas de desarrollador a nombre de tu empresa, preparamos la ficha de la app y acompañamos la revisión de App Store y Google Play."
              }
            },
            {
              "@type": "Question",
              "name": "¿Cuánto tarda desarrollar una aplicación?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Un MVP móvil suele tomar entre 8 y 12 semanas, con versiones de prueba en tu celular desde las primeras semanas."
              }
            }
          ]
        }
      ]
    }
  },
  "/servicios/desarrollo-saas": {
    "title": "Desarrollo de plataformas SaaS a medida | Elevator Labs",
    "description": "Desarrollamos tu SaaS de punta a punta: arquitectura multiempresa, suscripciones y pagos, roles, panel de administración e infraestructura escalable.",
    "ogAlt": "Desarrollo de plataformas SaaS — Elevator Labs",
    "priority": "0.9",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://elevatorlabs.io/#organization",
          "name": "Elevator Labs",
          "url": "https://elevatorlabs.io/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://elevatorlabs.io/assets/images/logos/elevator-labs-512.png",
            "width": 512,
            "height": 512
          },
          "image": "https://elevatorlabs.io/assets/images/og/elevator-labs.png",
          "description": "Empresa de tecnología en Medellín, Colombia, que impulsa la eficiencia operativa de las empresas: mejora y automatización de procesos, software a medida, aplicaciones web y móviles, plataformas SaaS, integraciones e inteligencia artificial para Colombia y Latinoamérica.",
          "email": "info@elevatorlabs.io",
          "telephone": "+573017175823",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Medellín",
            "addressRegion": "Antioquia",
            "addressCountry": "CO"
          },
          "areaServed": [
            {
              "@type": "Country",
              "name": "Colombia"
            },
            {
              "@type": "Place",
              "name": "Latinoamérica"
            }
          ],
          "knowsLanguage": [
            "es",
            "en"
          ],
          "sameAs": [
            "https://www.linkedin.com/company/elevator-labs-io"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "sales",
            "telephone": "+573017175823",
            "email": "info@elevatorlabs.io",
            "areaServed": [
              "CO",
              "MX",
              "PE",
              "CL",
              "EC",
              "AR",
              "PA",
              "CR",
              "US",
              "ES"
            ],
            "availableLanguage": [
              "Spanish",
              "English"
            ]
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://elevatorlabs.io/#website",
          "url": "https://elevatorlabs.io/",
          "name": "Elevator Labs",
          "inLanguage": "es",
          "publisher": {
            "@id": "https://elevatorlabs.io/#organization"
          }
        },
        {
          "@type": "WebPage",
          "@id": "https://elevatorlabs.io/servicios/desarrollo-saas#webpage",
          "url": "https://elevatorlabs.io/servicios/desarrollo-saas",
          "name": "Desarrollo de plataformas SaaS a medida | Elevator Labs",
          "description": "Desarrollamos tu SaaS de punta a punta: arquitectura multiempresa, suscripciones y pagos, roles, panel de administración e infraestructura escalable.",
          "isPartOf": {
            "@id": "https://elevatorlabs.io/#website"
          },
          "breadcrumb": {
            "@id": "https://elevatorlabs.io/servicios/desarrollo-saas#breadcrumb"
          },
          "inLanguage": "es"
        },
        {
          "@type": "Service",
          "@id": "https://elevatorlabs.io/servicios/desarrollo-saas#service",
          "name": "Desarrollo de plataformas SaaS",
          "serviceType": "Desarrollo de plataformas SaaS",
          "description": "Desarrollamos tu SaaS de punta a punta: arquitectura multiempresa, suscripciones y pagos, roles, panel de administración e infraestructura escalable.",
          "url": "https://elevatorlabs.io/servicios/desarrollo-saas",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Lo que construimos para tu SaaS",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Arquitectura multiempresa (multi-tenant)",
                  "description": "Datos aislados por cliente, planes y límites por cuenta, listos para escalar."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Suscripciones y pagos recurrentes",
                  "description": "Planes, pruebas gratuitas, facturación y pasarelas de pago para Colombia y Latinoamérica."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Cuentas, roles e inicio de sesión único",
                  "description": "Registro, equipos, permisos, invitaciones e inicio de sesión con Google o Microsoft."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Panel de administración y métricas",
                  "description": "Gestión de clientes, planes y uso, con indicadores como MRR, activación y retención."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Infraestructura, monitoreo y seguridad",
                  "description": "Despliegue continuo, copias de seguridad, registros y alertas desde el primer día."
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://elevatorlabs.io/servicios/desarrollo-saas#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Inicio",
              "item": "https://elevatorlabs.io/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Servicios",
              "item": "https://elevatorlabs.io/#servicios"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Desarrollo de plataformas SaaS",
              "item": "https://elevatorlabs.io/servicios/desarrollo-saas"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "¿Cuánto tarda lanzar un MVP de SaaS?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Entre 8 y 14 semanas para un MVP con registro, planes, cobros y las funcionalidades clave de tu producto. Después iteramos con tus primeros clientes."
              }
            },
            {
              "@type": "Question",
              "name": "¿Qué pasarelas de pago integran?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Las que mejor funcionen para tu mercado, como Wompi, Mercado Pago, PayU, Stripe o PayPal, con cobros recurrentes y facturación."
              }
            },
            {
              "@type": "Question",
              "name": "¿Pueden operar la plataforma después del lanzamiento?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sí. Ofrecemos planes de operación con monitoreo, copias de seguridad, actualizaciones de seguridad y un equipo dedicado para nuevas funcionalidades."
              }
            },
            {
              "@type": "Question",
              "name": "¿De quién es la plataforma?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "De tu empresa. El código, la infraestructura y los datos quedan a tu nombre, y lo dejamos por escrito en el contrato."
              }
            }
          ]
        }
      ]
    }
  },
  "/servicios/integraciones-e-inteligencia-artificial": {
    "title": "Integraciones e inteligencia artificial para empresas | Elevator Labs",
    "description": "Integramos tu software con ERP, pagos, facturación electrónica, CRM y WhatsApp, y aplicamos IA para automatizar los procesos de tu empresa.",
    "ogAlt": "Integraciones, automatización e inteligencia artificial — Elevator Labs",
    "priority": "0.9",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://elevatorlabs.io/#organization",
          "name": "Elevator Labs",
          "url": "https://elevatorlabs.io/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://elevatorlabs.io/assets/images/logos/elevator-labs-512.png",
            "width": 512,
            "height": 512
          },
          "image": "https://elevatorlabs.io/assets/images/og/elevator-labs.png",
          "description": "Empresa de tecnología en Medellín, Colombia, que impulsa la eficiencia operativa de las empresas: mejora y automatización de procesos, software a medida, aplicaciones web y móviles, plataformas SaaS, integraciones e inteligencia artificial para Colombia y Latinoamérica.",
          "email": "info@elevatorlabs.io",
          "telephone": "+573017175823",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Medellín",
            "addressRegion": "Antioquia",
            "addressCountry": "CO"
          },
          "areaServed": [
            {
              "@type": "Country",
              "name": "Colombia"
            },
            {
              "@type": "Place",
              "name": "Latinoamérica"
            }
          ],
          "knowsLanguage": [
            "es",
            "en"
          ],
          "sameAs": [
            "https://www.linkedin.com/company/elevator-labs-io"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "sales",
            "telephone": "+573017175823",
            "email": "info@elevatorlabs.io",
            "areaServed": [
              "CO",
              "MX",
              "PE",
              "CL",
              "EC",
              "AR",
              "PA",
              "CR",
              "US",
              "ES"
            ],
            "availableLanguage": [
              "Spanish",
              "English"
            ]
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://elevatorlabs.io/#website",
          "url": "https://elevatorlabs.io/",
          "name": "Elevator Labs",
          "inLanguage": "es",
          "publisher": {
            "@id": "https://elevatorlabs.io/#organization"
          }
        },
        {
          "@type": "WebPage",
          "@id": "https://elevatorlabs.io/servicios/integraciones-e-inteligencia-artificial#webpage",
          "url": "https://elevatorlabs.io/servicios/integraciones-e-inteligencia-artificial",
          "name": "Integraciones e inteligencia artificial para empresas | Elevator Labs",
          "description": "Integramos tu software con ERP, pagos, facturación electrónica, CRM y WhatsApp, y aplicamos IA para automatizar los procesos de tu empresa.",
          "isPartOf": {
            "@id": "https://elevatorlabs.io/#website"
          },
          "breadcrumb": {
            "@id": "https://elevatorlabs.io/servicios/integraciones-e-inteligencia-artificial#breadcrumb"
          },
          "inLanguage": "es"
        },
        {
          "@type": "Service",
          "@id": "https://elevatorlabs.io/servicios/integraciones-e-inteligencia-artificial#service",
          "name": "Integraciones, automatización e inteligencia artificial",
          "serviceType": "Integraciones, automatización e inteligencia artificial",
          "description": "Integramos tu software con ERP, pagos, facturación electrónica, CRM y WhatsApp, y aplicamos IA para automatizar los procesos de tu empresa.",
          "url": "https://elevatorlabs.io/servicios/integraciones-e-inteligencia-artificial",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Integraciones y soluciones de IA que desarrollamos",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Integración de sistemas y APIs",
                  "description": "ERP, CRM, e-commerce, inventarios y bancos conectados en tiempo real con APIs y webhooks."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Facturación electrónica y pagos",
                  "description": "Conexión con proveedores de facturación electrónica y pasarelas de pago para automatizar cobros."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "WhatsApp y canales de atención",
                  "description": "Notificaciones, bots y flujos de atención conectados a tus sistemas."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Asistentes y chatbots con IA",
                  "description": "Modelos de lenguaje conectados a tus documentos y datos (RAG), con respuestas verificables."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Automatización de procesos",
                  "description": "Flujos con n8n o código a la medida que leen correos, documentos y formularios y actúan solos."
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://elevatorlabs.io/servicios/integraciones-e-inteligencia-artificial#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Inicio",
              "item": "https://elevatorlabs.io/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Servicios",
              "item": "https://elevatorlabs.io/#servicios"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Integraciones, automatización e inteligencia artificial",
              "item": "https://elevatorlabs.io/servicios/integraciones-e-inteligencia-artificial"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "¿Con qué sistemas pueden integrarse?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Con cualquier sistema que tenga API, base de datos o archivos de intercambio: ERP, CRM, tiendas en línea, bancos, pasarelas de pago, facturación electrónica y WhatsApp, entre otros."
              }
            },
            {
              "@type": "Question",
              "name": "¿Cómo protegen los datos al usar inteligencia artificial?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Usamos proveedores con acuerdos de no entrenamiento sobre tus datos, anonimizamos la información sensible cuando es posible y cumplimos la Ley 1581 de 2012 de protección de datos personales."
              }
            },
            {
              "@type": "Question",
              "name": "¿Cuánto tarda una automatización con IA?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Una primera automatización suele estar en producción entre 3 y 6 semanas, incluyendo pruebas con casos reales y métricas de ahorro."
              }
            },
            {
              "@type": "Question",
              "name": "¿Necesitamos cambiar nuestros sistemas actuales?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. La idea es conectar lo que ya usas. Solo recomendamos reemplazar algo si el diagnóstico muestra que es más barato que mantenerlo."
              }
            }
          ]
        }
      ]
    }
  },
  "/servicios/cloud-devops-y-auditoria": {
    "title": "Cloud, DevOps y auditoría de software | Elevator Labs",
    "description": "Infraestructura en AWS, Azure o servidores propios con Docker y CI/CD, monitoreo y auditorías de código y arquitectura para operar seguro y con menos costo.",
    "ogAlt": "Cloud, DevOps y auditoría de software — Elevator Labs",
    "priority": "0.9",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://elevatorlabs.io/#organization",
          "name": "Elevator Labs",
          "url": "https://elevatorlabs.io/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://elevatorlabs.io/assets/images/logos/elevator-labs-512.png",
            "width": 512,
            "height": 512
          },
          "image": "https://elevatorlabs.io/assets/images/og/elevator-labs.png",
          "description": "Empresa de tecnología en Medellín, Colombia, que impulsa la eficiencia operativa de las empresas: mejora y automatización de procesos, software a medida, aplicaciones web y móviles, plataformas SaaS, integraciones e inteligencia artificial para Colombia y Latinoamérica.",
          "email": "info@elevatorlabs.io",
          "telephone": "+573017175823",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Medellín",
            "addressRegion": "Antioquia",
            "addressCountry": "CO"
          },
          "areaServed": [
            {
              "@type": "Country",
              "name": "Colombia"
            },
            {
              "@type": "Place",
              "name": "Latinoamérica"
            }
          ],
          "knowsLanguage": [
            "es",
            "en"
          ],
          "sameAs": [
            "https://www.linkedin.com/company/elevator-labs-io"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "sales",
            "telephone": "+573017175823",
            "email": "info@elevatorlabs.io",
            "areaServed": [
              "CO",
              "MX",
              "PE",
              "CL",
              "EC",
              "AR",
              "PA",
              "CR",
              "US",
              "ES"
            ],
            "availableLanguage": [
              "Spanish",
              "English"
            ]
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://elevatorlabs.io/#website",
          "url": "https://elevatorlabs.io/",
          "name": "Elevator Labs",
          "inLanguage": "es",
          "publisher": {
            "@id": "https://elevatorlabs.io/#organization"
          }
        },
        {
          "@type": "WebPage",
          "@id": "https://elevatorlabs.io/servicios/cloud-devops-y-auditoria#webpage",
          "url": "https://elevatorlabs.io/servicios/cloud-devops-y-auditoria",
          "name": "Cloud, DevOps y auditoría de software | Elevator Labs",
          "description": "Infraestructura en AWS, Azure o servidores propios con Docker y CI/CD, monitoreo y auditorías de código y arquitectura para operar seguro y con menos costo.",
          "isPartOf": {
            "@id": "https://elevatorlabs.io/#website"
          },
          "breadcrumb": {
            "@id": "https://elevatorlabs.io/servicios/cloud-devops-y-auditoria#breadcrumb"
          },
          "inLanguage": "es"
        },
        {
          "@type": "Service",
          "@id": "https://elevatorlabs.io/servicios/cloud-devops-y-auditoria#service",
          "name": "Cloud, DevOps y auditoría de software",
          "serviceType": "Cloud, DevOps y auditoría de software",
          "description": "Infraestructura en AWS, Azure o servidores propios con Docker y CI/CD, monitoreo y auditorías de código y arquitectura para operar seguro y con menos costo.",
          "url": "https://elevatorlabs.io/servicios/cloud-devops-y-auditoria",
          "provider": {
            "@id": "https://elevatorlabs.io/#organization"
          },
          "areaServed": [
            "Colombia",
            "Latinoamérica"
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Qué hacemos en cloud, DevOps y auditoría",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Arquitectura y migración a la nube",
                  "description": "AWS, Azure o servidores propios, elegidos por costo, rendimiento y cumplimiento."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "CI/CD y contenedores",
                  "description": "Docker y GitHub Actions: cada cambio probado y desplegado en minutos."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Monitoreo y alertas",
                  "description": "Registros, métricas y alertas para saber que algo falla antes que tus clientes."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Copias de seguridad y recuperación",
                  "description": "Respaldos automáticos y planes de recuperación probados."
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Auditoría de código y arquitectura",
                  "description": "Seguridad, rendimiento y deuda técnica, con un plan priorizado de mejora."
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://elevatorlabs.io/servicios/cloud-devops-y-auditoria#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Inicio",
              "item": "https://elevatorlabs.io/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Servicios",
              "item": "https://elevatorlabs.io/#servicios"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Cloud, DevOps y auditoría de software",
              "item": "https://elevatorlabs.io/servicios/cloud-devops-y-auditoria"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "¿Pueden reducir lo que pagamos en la nube?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sí. Revisamos el uso real, ajustamos el tamaño de los servicios, eliminamos recursos sin uso y proponemos alternativas más económicas cuando conviene."
              }
            },
            {
              "@type": "Question",
              "name": "¿Qué incluye una auditoría de software?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Revisión del código, la arquitectura, la seguridad, el rendimiento y las prácticas de despliegue, con un informe de hallazgos priorizados y recomendaciones concretas. Suele tomar de 1 a 3 semanas."
              }
            },
            {
              "@type": "Question",
              "name": "¿Trabajan con nuestra infraestructura actual?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sí. Podemos operar sobre tu proveedor actual o migrarte por fases sin detener el servicio."
              }
            },
            {
              "@type": "Question",
              "name": "¿Ofrecen soporte continuo?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sí, con planes de operación que incluyen monitoreo, actualizaciones de seguridad, copias de seguridad y atención de incidentes."
              }
            }
          ]
        }
      ]
    }
  },
  "/terms-of-service": {
    "title": "Términos y Condiciones Generales · Elevator Labs",
    "description": "Condiciones que regulan el acceso y el uso de todos los productos y servicios de Elevator Labs.",
    "ogAlt": "Términos y Condiciones Generales · Elevator Labs",
    "priority": "0.3",
    "themeColor": "#080f1e",
    "jsonLd": null
  },
  "/pulso/privacy-policy": {
    "title": "Política de tratamiento de datos personales de Pulso · Elevator Labs",
    "description": "Qué datos personales trata Pulso, para qué, con quién los comparte, cuánto tiempo los conserva y cómo puedes ejercer tus derechos.",
    "ogAlt": "Política de tratamiento de datos personales de Pulso · Elevator Labs",
    "priority": "0.2",
    "themeColor": "#080f1e",
    "jsonLd": null
  },
  "/pulso/terms-of-service": {
    "title": "Términos de servicio de Pulso · Elevator Labs",
    "description": "Condiciones particulares que regulan el uso de Pulso, la plataforma de presentaciones interactivas de Elevator Labs.",
    "ogAlt": "Términos de servicio de Pulso · Elevator Labs",
    "priority": "0.2",
    "themeColor": "#080f1e",
    "jsonLd": null
  },
  "/talai/privacy-policy": {
    "title": "Política de tratamiento de datos personales de Talai · Elevator Labs",
    "description": "Cómo Elevator Labs trata los datos personales en Talai: qué datos, para qué, con quién y cómo ejercer tus derechos.",
    "ogAlt": "Política de tratamiento de datos personales de Talai · Elevator Labs",
    "priority": "0.2",
    "themeColor": "#080f1e",
    "jsonLd": null
  },
  "/talai/terms-of-service": {
    "title": "Términos de servicio de Talai · Elevator Labs",
    "description": "Condiciones particulares que regulan el uso de Talai, el closet virtual gratuito de Elevator Labs.",
    "ogAlt": "Términos de servicio de Talai · Elevator Labs",
    "priority": "0.2",
    "themeColor": "#080f1e",
    "jsonLd": null
  },
  "/enjambre/privacy-policy": {
    "title": "Política de tratamiento de datos de Enjambre · Elevator Labs",
    "description": "Cómo trata Elevator Labs los datos personales en Enjambre, su app de escritorio para coordinar agentes de programación.",
    "ogAlt": "Política de tratamiento de datos de Enjambre · Elevator Labs",
    "priority": "0.2",
    "themeColor": "#080f1e",
    "jsonLd": null
  },
  "/enjambre/terms-of-service": {
    "title": "Términos de servicio de Enjambre · Elevator Labs",
    "description": "Condiciones particulares que regulan la licencia y el uso de Enjambre, la app de escritorio gratuita en beta de Elevator Labs.",
    "ogAlt": "Términos de servicio de Enjambre · Elevator Labs",
    "priority": "0.2",
    "themeColor": "#080f1e",
    "jsonLd": null
  }
};
