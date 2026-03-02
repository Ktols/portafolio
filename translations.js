// ===== Traducciones ES/EN =====
const translations = {
    es: {
        // Navbar
        nav: {
            home: 'Inicio',
            about: 'Sobre mí',
            experience: 'Experiencia',
            skills: 'Habilidades',
            projects: 'Proyectos',
            contact: 'Contacto'
        },
        // Hero Section
        hero: {
            greeting: 'Hola, soy',
            cta: 'Hablemos',
            downloadCV: 'Descargar CV',
            scroll: 'Scroll'
        },
        // About Section  
        about: {
            title: 'Sobre mí',
            lead: 'Ingeniero de Sistemas Titulado con más de 9 años de experiencia liderando estrategias de calidad de software (QA) y operaciones (DevOps).',
            paragraph1: 'Experto en la transformación de procesos de testing manual a arquitecturas de automatización escalables bajo marcos DevSecOps e ISTQB. Especialista en Fintech (Pasarelas de Pago y Blockchain) e Inteligencia Artificial, con capacidad comprobada para dirigir equipos multidisciplinarios.',
            paragraph2: 'Optimizo el Time-to-Market y garantizo la seguridad transaccional en entornos de alta demanda. Actualmente liderando la implementación DevSecOps en Encora/Alicorp con GitHub Advanced Security, CI/CD automatizado y gobernanza de código a nivel enterprise.',
            yearsExp: 'Años de Experiencia',
            certifications: 'Certificaciones',
            languages: 'Idiomas'
        },
        // Experience Section
        experience: {
            title: 'Experiencia',
            present: 'Presente',
            // Encora
            encora: {
                title: 'DevOps Engineer & Gestor QA',
                company: 'Encora Inc. (Asignado a Alicorp)',
                date: 'Mayo 2025 - Presente',
                desc1: '<strong>Liderazgo Operativo:</strong> Definición y despliegue del mindset de Aseguramiento de Calidad basado en ISTQB.',
                desc2: '<strong>Arquitectura DevSecOps:</strong> Migración GitHub Enterprise EMU + diseño e implementación DevSecOps.',
                desc3: '<strong>Modernización:</strong> Automatización de reportes con suite GitHub Advanced Security.',
                desc4: '<strong>Automatización:</strong> Pipelines CI/CD optimizados para validación continua.'
            },
            // Dynamic Devs
            dynamic: {
                title: 'QA Lead | Test & Automation Engineer',
                company: 'Dynamic Devs (Fintech & Blockchain)',
                date: 'Agosto 2021 - Mayo 2025',
                desc1: '<strong>Liderazgo QA:</strong> Testing de pasarela de pagos cripto YumitPay (SOLANA, ETH, BTC, USDC, USDT).',
                desc2: '<strong>Blockchain Testing:</strong> Validación de Smart Contracts, webhooks de pago y procesos KYC/KYB.',
                desc3: '<strong>AI Testing:</strong> Estrategias de pruebas para soluciones de IA (Gepeto) mejorando fiabilidad.',
                desc4: '<strong>Performance:</strong> Testing con JMeter y Blazemeter evaluando estabilidad en alto tráfico.',
                desc5: '<strong>Automatización:</strong> Frameworks de automatización con Playwright, Cypress y Newman (Postman).'
            },
            // NTT DATA
            ntt: {
                title: 'Test Engineer | QA Automation Engineer',
                company: 'NTT DATA',
                date: 'Abril 2017 - Agosto 2021',
                desc1: '<strong>Testing Funcional:</strong> Validación exhaustiva de lógica de negocio en proyectos corporativos.',
                desc2: '<strong>Automatización con Karate Framework:</strong> Scripts robustos para APIs RESTful.',
                desc3: '<strong>Monitoreo continuo:</strong> Implementación de alertas con Grafana y observabilidad del sistema.',
                desc4: '<strong>Cliente destacado:</strong> Repsol - Testing de aplicaciones críticas de negocio.'
            },
            // EMDEIN
            emdein: {
                title: 'Analista de Calidad (QA)',
                company: 'EMDEIN',
                date: 'Marzo 2014 - Abril 2016',
                desc1: 'Testing manual de sistemas web y desktop.',
                desc2: 'Diseño de casos de prueba y reportes de defectos.',
                desc3: 'Validación funcional y regresión en proyectos de software empresarial.'
            }
        },
        // Skills Section
        skills: {
            title: 'Habilidades',
            qaAutomation: 'QA & Automatización',
            fintech: 'Fintech & Especialización',
            devops: 'DevOps & Cloud',
            management: 'Gestión & Metodologías'
        },
        // Projects Section
        projects: {
            title: 'Proyectos',
            confidential: 'Confidencial',
            // DevSecOps
            devSecOps: {
                category: 'DevSecOps - Encora/Alicorp',
                title: 'Implementación DevSecOps Enterprise',
                description: 'Migración a GitHub Enterprise EMU, implementación de marco DevSecOps y CI/CD. Suite GitHub Advanced Security automatizada y reportes custom con NodeJS y GitHub Actions.'
            },
            // YumitPay
            yumit: {
                category: 'Fintech & Blockchain - Dynamic Devs',
                title: 'YumitPay - Pasarela Cripto',
                description: 'Liderazgo QA para pasarela de pagos con criptomonedas. Validación crítica de integraciones SOLANA, Ethereum, BTC, USDC y USDT. Testing de webhooks de pago y procesos KYC/KYB.'
            },
            // Gepeto
            gepeto: {
                category: 'AI & Performance Testing',
                title: 'Testing de AI (Gepeto) & Performance',
                description: 'Estrategias de pruebas para IA mejorando fiabilidad de soluciones innovadoras. Performance testing con JMeter y Blazemeter para evaluar estabilidad en alto tráfico.'
            },
            // Mobile
            mobile: {
                category: 'Mobile Testing',
                title: 'Automatización Mobile Testing',
                description: 'Pruebas y automatización mobile con Maestro E2E Testing y Appium en BrowserStack. Garantizando calidad en dispositivos reales y emuladores para aplicaciones bancarias.'
            },
            // RESTful
            restful: {
                category: 'Open Source - API Testing',
                title: 'Automatización API RESTful Booker',
                description: 'Automatización completa de pruebas de servicios web REST con Newman/Postman. Pipeline CI/CD en GitHub Actions con Quality Gates, umbrales configurables y reportes automáticos en PRs. 54 casos de prueba con 85%+ de éxito.'
            }
        },
        // Contact Section
        contact: {
            title: 'Contacto',
            subtitle: 'Trabajemos juntos',
            text: '¿Buscas fortalecer la calidad y seguridad de tu software? ¿Necesitas implementar CI/CD robusto? ¿O quieres mejorar tus procesos de testing? Mi bandeja de entrada siempre está abierta. Estaré encantado de discutir cómo puedo ayudarte a alcanzar tus objetivos de calidad y seguridad.',
            email: 'Email',
            linkedin: 'LinkedIn',
            location: 'Ubicación',
            locationValue: 'Lima, Peru',
            ctaText: '¿Listo para iniciar un proyecto de QA o DevSecOps?',
            whatsappBtn: 'Contactar por WhatsApp',
            responseTime: 'Respondo en menos de 24 horas'
        },
        // Footer
        footer: {
            designedBy: 'Diseñado y construido por',
            rights: 'Todos los derechos reservados.'
        }
    },
    en: {
        // Navbar
        nav: {
            home: 'Home',
            about: 'About',
            experience: 'Experience',
            skills: 'Skills',
            projects: 'Projects',
            contact: 'Contact'
        },
        // Hero Section
        hero: {
            greeting: 'Hi, I\'m',
            cta: 'Let\'s Talk',
            downloadCV: 'Download CV',
            scroll: 'Scroll'
        },
        // About Section
        about: {
            title: 'About Me',
            lead: 'Certified Systems Engineer with over 9 years of experience leading software quality (QA) strategies and operations (DevOps).',
            paragraph1: 'Expert in transforming manual testing processes into scalable automation architectures under DevSecOps and ISTQB frameworks. Specialist in Fintech (Payment Gateways & Blockchain) and Artificial Intelligence, with proven ability to lead multidisciplinary teams.',
            paragraph2: 'I optimize Time-to-Market and ensure transactional security in high-demand environments. Currently leading DevSecOps implementation at Encora/Alicorp with GitHub Advanced Security, automated CI/CD, and enterprise-level code governance.',
            yearsExp: 'Years of Experience',
            certifications: 'Certifications',
            languages: 'Languages'
        },
        // Experience Section
        experience: {
            title: 'Experience',
            present: 'Present',
            // Encora
            encora: {
                title: 'DevOps Engineer & QA Manager',
                company: 'Encora Inc. (Assigned to Alicorp)',
                date: 'May 2025 - Present',
                desc1: '<strong>Operational Leadership:</strong> Definition and deployment of Quality Assurance mindset based on ISTQB.',
                desc2: '<strong>DevSecOps Architecture:</strong> GitHub Enterprise EMU migration + DevSecOps design and implementation.',
                desc3: '<strong>Modernization:</strong> Report automation with GitHub Advanced Security suite.',
                desc4: '<strong>Automation:</strong> Optimized CI/CD pipelines for continuous validation.'
            },
            // Dynamic Devs
            dynamic: {
                title: 'QA Lead | Test & Automation Engineer',
                company: 'Dynamic Devs (Fintech & Blockchain)',
                date: 'August 2021 - May 2025',
                desc1: '<strong>QA Leadership:</strong> Testing of YumitPay crypto payment gateway (SOLANA, ETH, BTC, USDC, USDT).',
                desc2: '<strong>Blockchain Testing:</strong> Smart Contracts validation, payment webhooks and KYC/KYB processes.',
                desc3: '<strong>AI Testing:</strong> Test strategies for AI solutions (Gepeto) improving reliability.',
                desc4: '<strong>Performance:</strong> Testing with JMeter and Blazemeter evaluating stability under high traffic.',
                desc5: '<strong>Automation:</strong> Automation frameworks with Playwright, Cypress and Newman (Postman).'
            },
            // NTT DATA
            ntt: {
                title: 'Test Engineer | QA Automation Engineer',
                company: 'NTT DATA',
                date: 'April 2017 - August 2021',
                desc1: '<strong>Functional Testing:</strong> Comprehensive business logic validation in corporate projects.',
                desc2: '<strong>Automation with Karate Framework:</strong> Robust scripts for RESTful APIs.',
                desc3: '<strong>Continuous Monitoring:</strong> Alert implementation with Grafana and system observability.',
                desc4: '<strong>Featured Client:</strong> Repsol - Testing of critical business applications.'
            },
            // EMDEIN
            emdein: {
                title: 'Quality Analyst (QA)',
                company: 'EMDEIN',
                date: 'March 2014 - April 2016',
                desc1: 'Manual testing of web and desktop systems.',
                desc2: 'Test case design and defect reporting.',
                desc3: 'Functional validation and regression in enterprise software projects.'
            }
        },
        // Skills Section
        skills: {
            title: 'Skills',
            qaAutomation: 'QA & Automation',
            fintech: 'Fintech & Specialization',
            devops: 'DevOps & Cloud',
            management: 'Management & Methodologies'
        },
        // Projects Section
        projects: {
            title: 'Projects',
            confidential: 'Confidential',
            // DevSecOps
            devSecOps: {
                category: 'DevSecOps - Encora/Alicorp',
                title: 'DevSecOps Enterprise Implementation',
                description: 'Migration to GitHub Enterprise EMU, DevSecOps and CI/CD framework implementation. Automated GitHub Advanced Security suite and custom reports with NodeJS and GitHub Actions.'
            },
            // YumitPay
            yumit: {
                category: 'Fintech & Blockchain - Dynamic Devs',
                title: 'YumitPay - Crypto Payment Gateway',
                description: 'QA leadership for cryptocurrency payment gateway. Critical validation of SOLANA, Ethereum, BTC, USDC and USDT integrations. Testing of payment webhooks and KYC/KYB processes.'
            },
            // Gepeto
            gepeto: {
                category: 'AI & Performance Testing',
                title: 'AI Testing (Gepeto) & Performance',
                description: 'Test strategies for AI improving reliability of innovative solutions. Performance testing with JMeter and Blazemeter to evaluate stability under high traffic.'
            },
            // Mobile
            mobile: {
                category: 'Mobile Testing',
                title: 'Mobile Testing Automation',
                description: 'Mobile testing and automation with Maestro E2E Testing and Appium on BrowserStack. Ensuring quality on real devices and emulators for banking applications.'
            },
            // RESTful
            restful: {
                category: 'Open Source - API Testing',
                title: 'RESTful Booker API Automation',
                description: 'Complete automation of REST web services testing with Newman/Postman. CI/CD Pipeline in GitHub Actions with Quality Gates, configurable thresholds and automated PR reports. 54 test cases with 85%+ success.'
            }
        },
        // Contact Section
        contact: {
            title: 'Contact',
            subtitle: 'Let\'s Work Together',
            text: 'Looking to strengthen your software quality and security? Need to implement robust CI/CD? Or want to improve your testing processes? My inbox is always open. I\'ll be happy to discuss how I can help you achieve your quality and security goals.',
            email: 'Email',
            linkedin: 'LinkedIn',
            location: 'Location',
            locationValue: 'Lima, Peru',
            ctaText: 'Ready to start a QA or DevSecOps project?',
            whatsappBtn: 'Contact via WhatsApp',
            responseTime: 'I respond in less than 24 hours'
        },
        // Footer
        footer: {
            designedBy: 'Designed and built by',
            rights: 'All rights reserved.'
        }
    }
};
