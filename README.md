# Actividad 13 - Agregando Google Maps + Mashup Multimedia  
**Proyecto de Implementación de Sitios Web Dinámicos – 7° Año 2° Grupo B**  
**EEST N.º 1 “Eduardo Ader” – Cerrito 3966, Villa Adelina**  

---

##  Descripción del Proyecto

Este proyecto corresponde a la **Actividad 13** y consiste en una **aplicación web interactiva** que integra un mapa dinámico junto con elementos multimedia.  
Permite visualizar ubicaciones en tiempo real, reproducir sonidos mediante la API de audio del navegador y mostrar información proveniente de **APIs externas**, como **NASA API** y **The Dog API**.

---

##  Estructura del Proyecto

- **index.html** → Estructura principal del sitio y lógica JavaScript integrada.  
- **Leaflet.js** → Librería utilizada para la visualización del mapa (alternativa libre a Google Maps).  
- **APIs utilizadas:**
  - **NASA API** → Muestra imagen e información del día.  
  - **The Dog API** → Presenta imágenes aleatorias de perros.  
- **Web Audio API** → Genera efectos de sonido al interactuar con el mapa.

---

##  Objetivos

- Integrar un mapa interactivo que simule ubicaciones en tiempo real.  
- Incorporar sonido y elementos multimedia mediante APIs del navegador.  
- Implementar datos dinámicos obtenidos desde fuentes externas.  
- Mejorar el diseño y la interacción del usuario con una interfaz moderna y responsiva.

---

##  Funcionamiento

1. **Inicialización del mapa:**  
   El mapa se centra en la EEST N.º 1 “Eduardo Ader” (Villa Adelina) y muestra un marcador con información de la escuela.  

2. **Controles principales:**  
   - **Reproducir sonido:** activa una melodía generada con la Web Audio API.  
   - **Ubicación aleatoria:** cambia las coordenadas del marcador dentro de un rango definido.  
   - **Volver a escuela:** regresa el marcador a la ubicación original.  
   - **Nuevo perrito:** obtiene una imagen aleatoria desde *The Dog API*.  

3. **Panel informativo:**  
   Muestra datos en tiempo real, coordenadas actualizadas y contenido multimedia obtenido desde *NASA API* y *Dog API*.  

---

##  Tecnologías Utilizadas

- **HTML5**  
- **CSS3**  
- **JavaScript (ES6)**  
- **Leaflet.js**  
- **NASA API**  
- **The Dog API**  
- **Web Audio API**

---

##  Instalación y Uso

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/nahiarasasso/act-13.git
