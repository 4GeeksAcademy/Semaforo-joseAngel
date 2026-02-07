import React, { useState } from "react";
import "../../styles/trafficLight.css";

/**
 * Componente TrafficLight - Semáforo interactivo
 * 
 * Demuestra:
 * - useState para manejar qué luz está activa
 * - Clases CSS condicionales
 * - Event handlers
 * - Lógica de componente más compleja
 */
const TrafficLight = () => {
    /**
     * Estado que guarda qué luz está activa
     * Valores posibles: 'red', 'yellow', 'green', null
     */
    const [activeLight, setActiveLight] = useState(null);

    /**
     * Función para seleccionar una luz
     * Si haces clic en la luz activa, se apaga (null)
     * Si haces clic en otra luz, se activa
     */
    const selectLight = (color) => {
        // Si la luz ya está activa, la apagamos
        if (activeLight === color) {
            setActiveLight(null);
        } else {
            // Si no, activamos la nueva luz
            setActiveLight(color);
        }
    };

    /**
     * Función para ciclar automáticamente entre luces
     * Orden: red → yellow → green → red...
     */
    const cycleLight = () => {
        if (activeLight === 'red') {
            setActiveLight('yellow');
        } else if (activeLight === 'yellow') {
            setActiveLight('green');
        } else {
            // Si está en green o null, vuelve a red
            setActiveLight('red');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-12 col-md-6 col-lg-4">
                    <div className="text-center">
                        <h1 className="mb-4">🚦 Traffic Light</h1>
                        
                        {/* Poste del semáforo */}
                        <div className="traffic-light-pole"></div>
                        
                        {/* Contenedor del semáforo */}
                        <div className="traffic-light">
                            {/* 
                                Luz Roja
                                - onClick cambia el estado cuando se hace clic
                                - className es condicional: si activeLight === 'red', añade 'glow'
                            */}
                            <div 
                                className={`light red ${activeLight === 'red' ? 'glow' : ''}`}
                                onClick={() => selectLight('red')}
                            ></div>
                            
                            {/* Luz Amarilla */}
                            <div 
                                className={`light yellow ${activeLight === 'yellow' ? 'glow' : ''}`}
                                onClick={() => selectLight('yellow')}
                            ></div>
                            
                            {/* Luz Verde */}
                            <div 
                                className={`light green ${activeLight === 'green' ? 'glow' : ''}`}
                                onClick={() => selectLight('green')}
                            ></div>
                        </div>
                        
                        {/* Botones de control */}
                        <div className="mt-4 d-flex gap-2 justify-content-center">
                            <button 
                                className="btn btn-primary"
                                onClick={cycleLight}
                            >
                                Next Light
                            </button>
                            
                            <button 
                                className="btn btn-secondary"
                                onClick={() => setActiveLight(null)}
                            >
                                Reset
                            </button>
                        </div>
                        
                        {/* Información de la luz activa */}
                        <div className="mt-3">
                            <p className="text-muted">
                                {activeLight ? (
                                    <>Active: <strong style={{color: activeLight}}>{activeLight.toUpperCase()}</strong></>
                                ) : (
                                    <em>No light selected</em>
                                )}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrafficLight;
