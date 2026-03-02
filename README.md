# 🚀 Portafolio Personal - Emmanuel Salazar Revoredo
## Ingeniero de Sistemas Titulado | QA Lead | DevOps & DevSecOps | ISTQB® CTFL
## +9 Años de Experiencia Liderando Estrategias de Calidad

[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-blue?logo=github)](https://github.com)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)

## 📋 Descripción

Portafolio web profesional de Ingeniero de Sistemas con +9 años liderando estrategias de QA y DevOps. Experto en transformación de testing manual a arquitecturas de automatización escalables. Especialista en Fintech (Pasarelas de Pago y Blockchain), Inteligencia Artificial, con certificaciones ISTQB®, ASTFC™, Tricentis, Scrum Developer y OKR Professional.

## ✨ Características

- 🎨 **Diseño Moderno**: Interfaz limpia con gradientes y animaciones suaves
- 🌓 **Tema Oscuro/Claro**: Cambio dinámico de tema con persistencia local
- 📱 **Totalmente Responsive**: Adaptado para todos los dispositivos
- ⚡ **Animaciones**: Efectos de scroll, partículas animadas y transiciones elegantes
- 💼 **Secciones Completas**: Sobre mí, Experiencia, Habilidades, Proyectos, Contacto
- 🎯 **Efectos Interactivos**: Barras de progreso animadas, contadores, efecto typing
- 🚀 **Optimizado**: Carga rápida y rendimiento optimizado
- � **Contacto por WhatsApp**: Botón directo de contacto vía WhatsApp

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Estilos modernos con variables CSS, Grid, Flexbox
- **JavaScript Vanilla**: Interactividad sin dependencias
- **Font Awesome**: Iconos vectoriales
- **GitHub Pages**: Hosting gratuito

## 📁 Estructura del Proyecto

```
Portafolio/
│
├── index.html              # Página principal
├── styles.css              # Estilos CSS
├── script.js               # JavaScript interactivo
├── emmanuel foto profile.png    # Foto de perfil
├── CV Emmanuel Salazar.pdf # CV descargable
└── README.md               # Este archivo
```

## 🚀 Cómo Usar

### Opción 1: Usar directamente en GitHub Pages

1. **Fork este repositorio** o **crea un nuevo repositorio**
2. Sube todos los archivos a tu repositorio
3. Ve a **Settings** > **Pages**
4. En **Source**, selecciona la rama `main` (o `master`)
5. Guarda los cambios
6. Tu sitio estará disponible en: `https://tu-usuario.github.io/nombre-repositorio`

### Opción 2: Desarrollo Local

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/portafolio.git
cd portafolio
```

2. Abre `index.html` en tu navegador o usa un servidor local:
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
npx http-server

# Con PHP
php -S localhost:8000
```

3. Abre tu navegador en `http://localhost:8000`

## 🎨 Personalización

### 1. Información Personal

Edita `index.html` y actualiza:

- **Nombre y título** en la sección hero
- **Textos del efecto typing** en `script.js` (array `texts`)
- **Enlaces de redes sociales** (GitHub, LinkedIn, Twitter, Email)
- **Información de contacto** (email, teléfono, ubicación)

### 2. Experiencia Laboral

En la sección `#experience`, actualiza:
- Fechas de trabajo
- Títulos de posiciones
- Nombres de empresas
- Descripción de responsabilidades
- Tecnologías utilizadas (tags)

### 3. Habilidades

En la sección `#skills`, modifica:
- Nombres de habilidades
- Porcentajes de dominio (atributo `data-progress`)
- Categorías de habilidades

### 4. Proyectos

En la sección `#projects`, actualiza:
- Imágenes de proyectos
- Títulos y descripciones
- Enlaces a proyectos y repositorios
- Tecnologías utilizadas

### 5. Colores y Tema

En `styles.css`, modifica las variables CSS:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
    /* ... más variables ... */
}
```

### 6. Foto de Perfil

Reemplaza `emmanuel foto profile.png` con tu propia imagen (formato PNG o JPG recomendado).

## 🎯 Características Especiales

### Efecto Typing
El texto en el hero cambia automáticamente. Personaliza los textos en `script.js`:

```javascript
const texts = [
    'Tu profesión 1',
    'Tu profesión 2',
    'Tu descripción 3',
    '...'
];
```

### Partículas Animadas
El fondo del hero incluye partículas animadas que se generan automáticamente.

### Tema Oscuro/Claro
El usuario puede cambiar entre tema claro y oscuro. La preferencia se guarda en localStorage.

### Animaciones al Scroll
Los elementos se animan cuando aparecen en la pantalla usando Intersection Observer.

### Easter Egg 🥚
Prueba presionar el código Konami: ⬆️ ⬆️ ⬇️ ⬇️ ⬅️ ➡️ ⬅️ ➡️ B A

## 📱 Responsive Breakpoints

- **Desktop**: > 968px
- **Tablet**: 768px - 968px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

## ⚡ Optimización

- CSS y JS modulares y bien organizados
- Uso de variables CSS para fácil mantenimiento
- Lazy loading para imágenes
- Animaciones con GPU acceleration (transform, opacity)
- Código limpio y comentado

## 🔧 Configuración de GitHub Pages

### Paso a paso:

1. **Crea un repositorio** en GitHub
2. **Sube todos los archivos** del portafolio
3. Ve a **Settings** del repositorio
4. Scroll hasta **Pages** en el menú lateral
5. En **Source**, selecciona:
   - Branch: `main` (o `master`)
   - Folder: `/ (root)`
6. Click en **Save**
7. Espera unos minutos
8. Tu sitio estará en: `https://tu-usuario.github.io/nombre-repo`

### Dominio Personalizado (Opcional)

1. Compra un dominio
2. En **GitHub Pages Settings**, agrega tu dominio personalizado
3. En tu proveedor de dominio, configura los DNS:
   - CNAME record: `www` → `tu-usuario.github.io`
   - A records para el apex domain

## 📧 Formulario de Contacto

El formulario actualmente solo muestra los datos en consola. Para hacerlo funcional:

### Opciones:

1. **FormSpree**: Servicio gratuito para formularios estáticos
2. **EmailJS**: Envío de emails desde JavaScript
3. **Netlify Forms**: Si usas Netlify en lugar de GitHub Pages
4. **Backend propio**: Node.js + Express + Nodemailer

## 🎓 Recursos de Aprendizaje

- [MDN Web Docs](https://developer.mozilla.org/es/)
- [CSS Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)
- [GitHub Pages Documentation](https://docs.github.com/es/pages)

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usarlo libremente para crear tu propio portafolio.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si encuentras algún bug o tienes sugerencias:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 👨‍💻 Autor

**Emmanuel Salazar Revoredo**

Ingeniero de Sistemas Titulado (UPC)  
QA Lead | DevOps & DevSecOps | ISTQB® CTFL  
Fintech & Blockchain Testing Specialist  
AI Testing Expert  
+9 Años de Experiencia

### 🎯 Certificaciones
- ISTQB® Certified Tester Foundation Level (CTFL 4.0) - GASQ
- ASTFC™ (Accredited Software Testing Fundamentals) - AICS
- Tricentis Testim Fundamentals - Creating Automated Tests
- Scrum Developer Certified (SDC) - Vabro/VMEdu
- OKR Certified Professional - CertiProf
- AI Tools for Developers & Prompt Engineering (Platzi)
- Machine Learning (Google Cloud): TensorFlow, Feature Engineering
- Learn SQL Basics for Data Science - UC Davis & Coursera
- Blockchain & Web3: Ethereum, Bitcoin & Lightning Network (Platzi)

### 🌐 Contacto
- GitHub: [@esalazre](https://github.com/esalazre)
- LinkedIn: [linkedin.com/in/esalazre](https://www.linkedin.com/in/esalazre)
- Email: esalazre@gmail.com
- Personal: [myurls.co/emmanuelsr](https://myurls.co/emmanuelsr)
- Ubicación: Lima, Peru

### 🇪🇸 Idiomas
- Español: Nativo
- Italiano: Nativo (Bilingüe)
- Inglés: Avanzado (Professional Working)

### 🏆 Reconocimientos
- Investigador Proyecto Innovación Tecnológica

## ⭐ Agradecimientos

Si este portafolio te fue útil, considera darle una estrella ⭐

---

**Hecho con ❤️ y ☕**

¿Preguntas? ¿Sugerencias? ¡No dudes en contactarme!
