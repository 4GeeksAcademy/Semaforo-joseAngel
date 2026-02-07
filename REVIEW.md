# ⚠️ Proyecto No Completado - Traffic Light

Hola José Angel 👋

He revisado tu repositorio del proyecto **Traffic Light** y he detectado que **no has implementado el proyecto**.

## 🚨 Estado Actual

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

Esto es solo el template inicial de 4Geeks - no es el ejercicio del semáforo.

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

## ✅ Próximos Pasos

1. **Estudia el código de referencia** que he incluido en este PR
2. **Entiende useState** - Es fundamental para React
3. **Implementa el proyecto desde cero** siguiendo la referencia
4. **Practica clases condicionales** - Las usarás en todos los proyectos
5. **Haz commit y push** de tu implementación

### Recursos:
- [React Docs - useState](https://react.dev/reference/react/useState)
- [React Docs - Conditional Rendering](https://react.dev/learn/conditional-rendering)

---

## ⚠️ Importante

Este proyecto es **fundamental** para entender:
- Cómo funciona el estado en React
- Cómo cambiar estilos dinámicamente
- Cómo manejar eventos de usuario

**No puedes avanzar** sin dominar estos conceptos. Por favor, completa este ejercicio antes de continuar con los siguientes.

---

**Co-Authored-By:** Warp <agent@warp.dev>
