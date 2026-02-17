# 📝 Code Review: Traffic Light - José Angel Rodríguez Montilla

## ⚠️ Estado del Proyecto: NO COMPLETADO

Hola José Angel 👋

He revisado tu repositorio del proyecto **Traffic Light** y he detectado que **no has implementado el proyecto**. Solo se encuentra el template inicial de 4Geeks Academy.

---

## 📊 Evaluación Detallada

### Criterios de Evaluación (Total: 0/100)

| Criterio | Puntos | Obtenido | Comentario |
|----------|--------|----------|------------|
| **Funcionalidad Básica** | 30 | 0 | No implementado |
| **Gestión del Estado (useState)** | 20 | 0 | No implementado |
| **Código Limpio y Estructura** | 15 | 0 | Solo template inicial |
| **Clases CSS Condicionales** | 15 | 0 | No implementado |
| **Event Handlers** | 10 | 0 | No implementado |
| **CSS y Estilos** | 10 | 0 | No implementado |
| **TOTAL** | **100** | **0** | **❌ NO APROBADO** |

**Nota mínima para aprobar:** 85/100 puntos

### Desglose de Puntos Perdidos (-100 puntos)

1. **-30 puntos** - No hay funcionalidad de semáforo (luces, clicks, activación)
2. **-20 puntos** - No se utiliza useState para manejar el estado
3. **-15 puntos** - No hay estructura de componente TrafficLight
4. **-15 puntos** - No hay clases CSS condicionales implementadas
5. **-10 puntos** - No hay event handlers (onClick)
6. **-10 puntos** - No hay estilos personalizados para el semáforo

**Total descuento:** -100 puntos (proyecto no implementado)

---

## 🚨 Estado Actual de Tu Repositorio

Tu repositorio solo contiene:
- ✅ El template inicial (commit: "Initial commit")
- ❌ **NO hay código del semáforo**
- ❌ **NO hay componente TrafficLight**
- ❌ **NO hay implementación de la funcionalidad**

**Archivo actual (`Home.jsx`):**
```jsx
const Home = () => {
    return (
        <div className="text-center">
            <h1 className="text-center mt-5">Hello Rigo!</h1>
            <p><img src={rigoImage} /></p>
            // ... template por defecto
        </div>
    );
};
```

Esto es solo el template inicial de 4Geeks - **no es el ejercicio del semáforo**.

---

## 📋 Lo Que Debías Implementar

### Requisitos del Proyecto Traffic Light

1. **Componente TrafficLight** con:
   - 3 luces (roja, amarilla, verde)
   - Al hacer clic en una luz, debe "encenderse" (brillar)
   - Solo una luz puede estar encendida a la vez
   
2. **Estado con useState:**
   ```jsx
   const [activeLight, setActiveLight] = useState(null);
   ```

3. **Clases CSS condicionales:**
   ```jsx
   <div 
       className={`light red ${activeLight === 'red' ? 'glow' : ''}`}
       onClick={() => setActiveLight('red')}
   />
   ```

4. **Bonus (opcional):**
   - Botón para ciclar entre luces automáticamente
   - Botón para resetear (apagar todas)

---

## 💡 Implementación de Referencia

He creado una implementación completa del proyecto en este PR para que veas cómo debería ser:

### Estructura de archivos:
```
src/
├── js/
│   ├── components/
│   │   ├── TrafficLight.jsx  ← Componente principal
│   │   └── Home.jsx           ← Wrapper
│   └── main.jsx
└── styles/
    ├── index.css
    └── trafficLight.css       ← Estilos del semáforo
```

### Código Clave:

**TrafficLight.jsx:**
```jsx
import React, { useState } from "react";

const TrafficLight = () => {
    // Estado: guarda qué luz está activa
    const [activeLight, setActiveLight] = useState(null);
    
    // Función para seleccionar una luz
    const selectLight = (color) => {
        if (activeLight === color) {
            setActiveLight(null);  // Si ya está activa, apagar
        } else {
            setActiveLight(color);  // Si no, activarla
        }
    };
    
    return (
        <div className="traffic-light">
            {/* Luz Roja */}
            <div 
                className={`light red ${activeLight === 'red' ? 'glow' : ''}`}
                onClick={() => selectLight('red')}
            />
            
            {/* Luz Amarilla */}
            <div 
                className={`light yellow ${activeLight === 'yellow' ? 'glow' : ''}`}
                onClick={() => selectLight('yellow')}
            />
            
            {/* Luz Verde */}
            <div 
                className={`light green ${activeLight === 'green' ? 'glow' : ''}`}
                onClick={() => selectLight('green')}
            />
        </div>
    );
};

export default TrafficLight;
```

**CSS para el brillo:**
```css
.light {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    margin: 10px auto;
    cursor: pointer;
}

.light.red {
    background-color: #8B0000;
}

.light.yellow {
    background-color: #B8860B;
}

.light.green {
    background-color: #006400;
}

/* Efecto de brillo cuando está activa */
.light.glow {
    box-shadow: 0 0 50px currentColor;
    opacity: 1;
}

.light.red.glow {
    background-color: red;
}

.light.yellow.glow {
    background-color: yellow;
}

.light.green.glow {
    background-color: lime;
}
```

---

## 🎯 Conceptos Que Debes Aprender

Este ejercicio enseña:

1. **useState** - Manejo de estado en React
   ```jsx
   const [activeLight, setActiveLight] = useState(null);
   ```

2. **Clases CSS condicionales** - Cambiar estilos según estado
   ```jsx
   className={`light red ${activeLight === 'red' ? 'glow' : ''}`}
   ```

3. **Event handlers** - Responder a clics
   ```jsx
   onClick={() => selectLight('red')}
   ```

4. **Lógica condicional** - Encender/apagar luces
   ```jsx
   if (activeLight === color) {
       setActiveLight(null);  // Toggle off
   } else {
       setActiveLight(color);  // Toggle on
   }
   ```

---

## 📊 Evaluación

**Puntuación: 0/100**

**Razón:** Proyecto no implementado - solo contiene el template inicial.

---

## 🎯 Cómo Llegar a 100/100

Para obtener la nota máxima, debes implementar:

### Requisitos Básicos (100 puntos)

1. **✅ Funcionalidad Básica (+30 puntos)**
   - Tres luces visibles (roja, amarilla, verde)
   - Click en cada luz para activarla/desactivarla
   - Solo una luz activa a la vez

2. **✅ useState correctamente (+20 puntos)**
   - Implementar `const [activeLight, setActiveLight] = useState(null);`
   - Usar el setter para cambiar el estado
   - No modificar estado directamente

3. **✅ Código limpio (+15 puntos)**
   - Eliminar archivo `Home.jsx` del template original
   - Variables con nombres descriptivos
   - Código bien indentado

4. **✅ Clases CSS condicionales (+15 puntos)**
   - Usar template literals: `` className={`light red ${activeLight === 'red' ? 'glow' : ''}`} ``
   - Añadir clase `glow` solo cuando la luz está activa

5. **✅ Event handlers (+10 puntos)**
   - onClick con arrow function: `onClick={() => selectLight('red')}`
   - Función que maneja toggle (encender/apagar)

6. **✅ CSS con efecto glow (+10 puntos)**
   - Diseño de semáforo (luces circulares, contenedor)
   - Efecto visual cuando luz está activa (box-shadow, brillo)

### Funcionalidades Bonus (Opcional, hasta +20 puntos)

- **✅ Botón "Next Light" (+10 puntos)** - Ciclar automáticamente entre luces
- **✅ Botón "Reset" (+5 puntos)** - Apagar todas las luces
- **✅ Animaciones CSS (+5 puntos)** - Pulso con @keyframes
- **✅ Indicador de luz activa (+5 puntos)** - Mostrar qué luz está encendida

**= 100/100** (o más con bonus) 🎉

---

## 📖 Guía de Implementación Paso a Paso

### Paso 1: Crear el componente TrafficLight.jsx

```jsx
import React, { useState } from "react";
import "../../styles/trafficLight.css";

const TrafficLight = () => {
    // Tu código aquí
};

export default TrafficLight;
```

### Paso 2: Agregar el estado

```jsx
const [activeLight, setActiveLight] = useState(null);
// null = ninguna luz activa
// 'red', 'yellow', 'green' = luz activa
```

### Paso 3: Crear la función para seleccionar luz

```jsx
const selectLight = (color) => {
    if (activeLight === color) {
        setActiveLight(null);  // Si ya está activa, apagar
    } else {
        setActiveLight(color);  // Si no, activar
    }
};
```

### Paso 4: Renderizar las luces con clases condicionales

```jsx
<div className="traffic-light">
    <div 
        className={`light red ${activeLight === 'red' ? 'glow' : ''}`}
        onClick={() => selectLight('red')}
    ></div>
    
    <div 
        className={`light yellow ${activeLight === 'yellow' ? 'glow' : ''}`}
        onClick={() => selectLight('yellow')}
    ></div>
    
    <div 
        className={`light green ${activeLight === 'green' ? 'glow' : ''}`}
        onClick={() => selectLight('green')}
    ></div>
</div>
```

### Paso 5: Crear los estilos CSS

```css
/* trafficLight.css */
.light {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.3s ease;
}

.light.red {
    background-color: #5a1a1a; /* Apagada */
}

.light.red.glow {
    background-color: #ff0000; /* Encendida */
    box-shadow: 0 0 30px red;
}

/* Repetir para yellow y green */
```

---

## ✅ Próximos Pasos

1. **📚 Estudia el código de referencia** incluido en este PR
2. **🧠 Entiende useState** - Es el concepto más importante de React
3. **💻 Implementa el proyecto desde cero** siguiendo la guía paso a paso
4. **🎨 Practica clases condicionales** - Las usarás en TODOS los proyectos React
5. **📤 Haz commit y push** de tu implementación
6. **✅ Verifica que funcione** - Prueba cada luz, asegúrate de que brilla

### 📚 Recursos Recomendados:
- [React Docs - useState](https://react.dev/reference/react/useState)
- [React Docs - Conditional Rendering](https://react.dev/learn/conditional-rendering)
- [MDN - Template Literals](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Template_literals)
- [MDN - Arrow Functions](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/Arrow_functions)

---

## ⚠️ ¿Por Qué Es Importante Este Proyecto?

Este proyecto es **FUNDAMENTAL** para tu aprendizaje de React porque enseña:

### Conceptos Clave:
1. **useState** - Base de React, sin esto no puedes hacer aplicaciones interactivas
2. **Event handlers** - Cómo responder a acciones del usuario
3. **Renderizado condicional** - Cambiar UI según el estado
4. **Clases dinámicas** - Cambiar estilos según el estado

### 🚨 Sin dominar esto, NO podrás:
- ❌ Hacer el proyecto TodoList
- ❌ Crear formularios interactivos
- ❌ Construir aplicaciones con React
- ❌ Aprobar los siguientes ejercicios

**Por favor, completa este ejercicio antes de continuar.** No es opcional - es la base de todo lo que viene después.

---

## 💬 Nota Final

José Angel, entiendo que a veces los proyectos pueden parecer desafiantes, pero este ejercicio es más simple de lo que parece. He incluido una implementación completa de referencia en este PR para que veas exactamente cómo debe funcionar.

**No se trata de copiar el código**, sino de:
1. Entender cómo funciona cada parte
2. Escribirlo tú mismo desde cero
3. Experimentar cambiando cosas
4. Hacer que funcione por tu cuenta

Estoy aquí para ayudarte si tienes preguntas. ¡Tú puedes hacerlo! 💪

---

**Co-Authored-By:** Warp <agent@warp.dev>
