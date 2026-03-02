# 📘 Guía Rápida de Despliegue en GitHub Pages

## 🚀 Pasos para Publicar tu Portafolio

### 1️⃣ Preparar tu Repositorio en GitHub

1. **Crear un nuevo repositorio en GitHub**
   - Ve a [github.com/new](https://github.com/new)
   - Nombre sugerido: `portafolio` o `tu-nombre-portfolio`
   - Selecciona "Public"
   - NO inicialices con README (ya tienes uno)
   - Click en "Create repository"

### 2️⃣ Subir tus archivos

**Opción A: Usando Git desde la terminal**

```bash
# 1. Inicializar repositorio local (si no lo has hecho)
git init

# 2. Agregar todos los archivos
git add .

# 3. Hacer el primer commit
git commit -m "Initial commit: Portfolio website"

# 4. Conectar con GitHub (reemplaza con tu URL)
git remote add origin https://github.com/TU-USUARIO/portafolio.git

# 5. Cambiar a rama main (si estás en master)
git branch -M main

# 6. Subir a GitHub
git push -u origin main
```

**Opción B: Subir archivos directamente desde GitHub**

1. Ve a tu repositorio en GitHub
2. Click en "Add file" > "Upload files"
3. Arrastra todos los archivos del portafolio
4. Escribe un mensaje de commit
5. Click en "Commit changes"

### 3️⃣ Activar GitHub Pages

1. En tu repositorio, ve a **Settings** (⚙️)
2. En el menú lateral, busca **Pages**
3. En la sección **Source**:
   - Branch: Selecciona `main`
   - Folder: Selecciona `/ (root)`
4. Click en **Save**
5. **¡Listo!** Tu sitio estará disponible en unos minutos

Tu URL será: `https://TU-USUARIO.github.io/portafolio`

### 4️⃣ Verificar que Funciona

1. Espera 2-5 minutos después de guardar
2. Recarga la página de Settings > Pages
3. Verás un mensaje: "Your site is published at..."
4. Haz click en el enlace para ver tu portafolio

---

## 🔧 Solución de Problemas Comunes

### ❌ El sitio no carga (Error 404)

**Solución:**
- Asegúrate de que el archivo se llame exactamente `index.html`
- Verifica que esté en la raíz del repositorio (no en una carpeta)
- Espera unos minutos más (puede tardar hasta 10 minutos la primera vez)
- Prueba haciendo "hard refresh" (Ctrl + Shift + R o Cmd + Shift + R)

### ❌ Los estilos no se cargan

**Solución:**
- Verifica que `styles.css` esté en la misma carpeta que `index.html`
- Revisa que el nombre del archivo sea exactamente `styles.css` (sin mayúsculas)
- Limpia la caché del navegador

### ❌ Las imágenes no aparecen

**Solución:**
- Asegúrate de que la foto de perfil esté en la raíz del proyecto
- Verifica que el nombre en el HTML coincida exactamente con el nombre del archivo
- Los nombres de archivo son case-sensitive en GitHub Pages

### ❌ El JavaScript no funciona

**Solución:**
- Abre la consola del navegador (F12) y busca errores
- Verifica que `script.js` esté en la raíz del repositorio
- Asegúrate de que no haya errores de sintaxis

---

## 🎨 Personalización Después de Publicar

### Actualizar Contenido

```bash
# 1. Haz cambios en tus archivos locales
# 2. Guarda los cambios

# 3. Agregar cambios a Git
git add .

# 4. Hacer commit
git commit -m "Update: descripción de cambios"

# 5. Subir a GitHub
git push origin main

# Tu sitio se actualizará automáticamente en 1-2 minutos
```

### Cambios Rápidos desde GitHub

1. Ve a tu repositorio
2. Click en el archivo que quieres editar
3. Click en el ícono del lápiz (✏️)
4. Haz tus cambios
5. Scroll abajo y click en "Commit changes"

---

## 🌐 Dominio Personalizado (Opcional)

Si quieres usar tu propio dominio (ejemplo: `www.tuportafolio.com`):

### Paso 1: Comprar un Dominio
- Proveedores: Namecheap, Google Domains, GoDaddy, etc.

### Paso 2: Configurar GitHub
1. Settings > Pages
2. Custom domain: Escribe tu dominio
3. Save

### Paso 3: Configurar DNS
En tu proveedor de dominio, agrega estos registros:

**Para www.tudominio.com:**
```
Type: CNAME
Name: www
Value: TU-USUARIO.github.io
```

**Para tudominio.com (sin www):**
```
Type: A
Name: @
Value: 185.199.108.153

Type: A
Name: @
Value: 185.199.109.153

Type: A
Name: @
Value: 185.199.110.153

Type: A
Name: @
Value: 185.199.111.153
```

Espera 24-48 horas para que los cambios DNS se propaguen.

---

## 📊 Analíticas (Opcional)

Para rastrear visitantes, agrega Google Analytics:

1. Crea una cuenta en [analytics.google.com](https://analytics.google.com)
2. Obtén tu código de seguimiento
3. Agrégalo antes del `</head>` en `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=TU-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'TU-ID');
</script>
```

---

## ✅ Checklist Final

Antes de compartir tu portafolio, verifica:

- [ ] Toda la información personal está actualizada
- [ ] Las imágenes cargan correctamente
- [ ] Los enlaces de redes sociales son correctos
- [ ] El CV descargable está actualizado
- [ ] El formulario de contacto tiene tu email real
- [ ] El sitio se ve bien en móvil
- [ ] No hay errores en la consola del navegador
- [ ] Los enlaces a proyectos funcionan
- [ ] Has personalizado los colores a tu gusto
- [ ] Has probado el tema oscuro/claro

---

## 🎯 Próximos Pasos

Después de publicar:

1. **Comparte tu portafolio** en redes sociales
2. **Agrégalo a tu CV** y perfiles de LinkedIn
3. **Actualízalo regularmente** con nuevos proyectos
4. **Obtén feedback** de amigos y colegas
5. **Monitorea** el rendimiento con Google Analytics

---

## 🆘 ¿Necesitas Ayuda?

- **GitHub Pages Docs**: [docs.github.com/pages](https://docs.github.com/pages)
- **Stack Overflow**: Busca tus problemas
- **GitHub Community**: [github.community](https://github.community)

---

**¡Felicidades por tu nuevo portafolio! 🎉**

Ahora tienes una presencia profesional en línea. ¡Compártelo con el mundo!
