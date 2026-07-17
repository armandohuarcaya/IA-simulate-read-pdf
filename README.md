# 🤖 IA-simulate-read-pdf

**Simulador de análisis de documentos PDF contra los 17 Objetivos de Desarrollo Sostenible (ODS).**

> 🎯 **Versión 100% estática** — Todo el procesamiento ocurre en tu navegador. No necesita servidor, no envía datos a ningún lado. Perfecto para GitHub Pages.

---

## 🚀 Deploy en GitHub Pages (gratis)

### Opción 1: Desde la interfaz web (la más fácil) ⚡

1. Ve a [https://github.com/new](https://github.com/new)
2. Crea un repositorio llamado `ia-simulate-read-pdf`
3. En la página del repo, haz clic en **"Add file" → "Upload files"**
4. Arrastra estos archivos:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
5. Haz clic en **"Commit changes"**
6. Ve a **Settings → Pages**
7. En **"Branch"**, selecciona `main` y carpeta `/ (root)`
8. Haz clic en **"Save"**
9. Espera **~2 minutos** y tu página estará en:

```
https://TU_USUARIO.github.io/ia-simulate-read-pdf
```

### Opción 2: Desde la terminal

```bash
cd IA-simulate-read-pdf
git init
git add .
git commit -m "IA-simulate-read-pdf"
# Crea un repo en https://github.com/new llamado "ia-simulate-read-pdf"
git remote add origin https://github.com/TU_USUARIO/ia-simulate-read-pdf.git
git push -u origin main
```

Luego ve a **Settings → Pages** del repositorio y activa GitHub Pages desde `main`.

---

## 🧠 ¿Cómo funciona?

Esta es una **simulación visual** de la app real `IA-read-pdf`:

| Característica | App Real (IA-read-pdf) | Esta simulación |
|---------------|----------------------|-----------------|
| **Backend** | Python + PyTorch + NLP | ❌ No necesita |
| **Análisis** | Embeddings semánticos reales | ✅ Resultados simulados realistas |
| **Velocidad** | Depende del modelo | ✅ Instantáneo |
| **Subida de PDFs** | Sí, procesa el texto real | ✅ Simula el proceso completo |
| **Resultados** | Scores reales calculados | ✅ Distribución realista |
| **Deploy** | Necesita servidor | ✅ GitHub Pages (gratis) |

---

## 📋 Los 17 ODS incluidos

1. 🏠 Fin de la Pobreza
2. 🍽️ Hambre Cero
3. ❤️ Salud y Bienestar
4. 📚 Educación de Calidad
5. ♀️ Igualdad de Género
6. 💧 Agua Limpia y Saneamiento
7. ⚡ Energía Asequible y No Contaminante
8. 💼 Trabajo Decente y Crecimiento Económico
9. 🏭 Industria, Innovación e Infraestructura
10. ⚖️ Reducción de las Desigualdades
11. 🏙️ Ciudades y Comunidades Sostenibles
12. ♻️ Producción y Consumo Responsables
13. 🌍 Acción por el Clima
14. 🌊 Vida Submarina
15. 🌿 Vida de Ecosistemas Terrestres
16. 🕊️ Paz, Justicia e Instituciones Sólidas
17. 🤝 Alianzas para Lograr los Objetivos

---

## 📁 Estructura del proyecto

```
IA-simulate-read-pdf/
├── index.html       # Página principal
├── styles.css       # Estilos visuales
├── script.js        # Lógica de simulación
└── README.md        # Este archivo
```

---

## 🎨 Diseño

IDÉNTICO a la app real `IA-read-pdf` construida con Streamlit:
- Header con degradado azul y efectos de animación
- Área de upload drag & drop
- Barra de progreso animada durante el "análisis"
- Tarjetas de resumen con estadísticas
- Grid de 3 columnas con los 17 ODS
- Barras de progreso con colores por umbral (25%-100%)
- Diseño responsive para móviles

---

## 📄 Licencia

MIT — Libre para usar, modificar y compartir.
