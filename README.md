# 🧮 Calculadora Web con Lit, Vite y Bootstrap 5

Proyecto desarrollado como parte de la **Tarea: Desarrollo de una Calculadora Web**, usando tecnologías modernas de desarrollo frontend:

- **Lit** → para crear el Web Component `<basic-calculator>`  
- **Vite** → como entorno de desarrollo y bundler  
- **Bootstrap 5** → para todo el diseño visual usando su grid y componentes  
- **JavaScript moderno (ES Modules)**  

---

## 📌 Objetivo General

Implementar una calculadora web completamente funcional, encapsulada en un **Web Component**, capaz de realizar operaciones aritméticas básicas y operaciones encadenadas, siguiendo las buenas prácticas de diseño, reactividad y modularización.

---

## ✔️ Requerimientos cumplidos

### 🔹 1. Uso exclusivo de Lit  
El componente `<basic-calculator>` está construido completamente con **LitElement**, usando reactividad, propiedades y renderización declarativa.

### 🔹 2. Bootstrap 5 para el diseño  
Toda la interfaz utiliza únicamente clases de **Bootstrap 5**, incluyendo:
- Grid (`row`, `col-*`)
- Botones (`btn`, `btn-warning`, `btn-light`, `btn-success`)
- Card (`card`, `card-header`, `card-body`)
- Utilidades (`w-100`, `fs-3`, `g-2`, etc.)

No se empleó CSS personalizado.

### 🔹 3. Aislamiento del componente  
La calculadora funciona como un Web Component autónomo:

```html
<basic-calculator></basic-calculator>
