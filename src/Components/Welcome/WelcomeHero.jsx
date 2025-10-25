import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './WelcomeHero.css';
import banner from '../../images/banner2.jpg';
import graduacion from '../../images/graduacion1.jpg';
import logo from '../../images/logo.png';

export default function WelcomeHero({ onClose }) {
    const [dontShow, setDontShow] = useState(false);
    const images = [
        banner,
        graduacion
    ];
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const id = setInterval(() => {
            setCurrent(c => (c + 1) % images.length);
        }, 2500);
        return () => clearInterval(id);
    }, []);

    const handleClose = () => {
        if (dontShow) localStorage.setItem('seenWelcome', 'true');
        if (onClose) onClose();
    };

    const handleGoToStore = () => {
        // marcar como visto al ir a la tienda
        localStorage.setItem('seenWelcome', 'true');
        if (onClose) onClose();
    };

    return (
        <div className="welcome-hero" role="dialog" aria-modal="true">
            <div className="welcome-card">
                <button className="welcome-close" onClick={handleClose} aria-label="Cerrar portada">×</button>
                <div className="welcome-left">
                    <img src={logo} alt="logo" className="welcome-logo" />
                    <h1 className="welcome-title">Bienvenido a nuestra plataforma</h1>
                    <p className="welcome-sub">Solo cuéntanos tu sueño y te lo hacemos realidad.</p>
                    <div className="catalog-list">
                        <h4>Catálogos que podemos crear</h4>
                        <ul>
                            <li>🛍️ Tiendas</li>
                            <li>🍽️ Restaurantes</li>
                            <li>🎬 Streaming</li>
                            <li>🏋️‍♂️ Gimnasios</li>
                            <li>💈 Barberías</li>
                            <li>🧁 Reposterías</li>
                            <li>💊 Farmacias</li>
                            <li>🚗 Lava car</li>
                        </ul>
                    </div>
                    <div className="welcome-cta">
                        <Link to="/productos" className="btn-primary" onClick={handleGoToStore}>Ir a la tienda</Link>
                        
                    </div>

                    <label className="dont-show">
                        <input type="checkbox" checked={dontShow} onChange={(e) => setDontShow(e.target.checked)} />
                        No mostrar de nuevo
                    </label>
                </div>
                <div className="welcome-right" aria-hidden="true">
                    <div className="catalog-card">
                        <div className="catalog-image">
                            <img src={images[current]} alt={`catalog-${current}`} />
                        </div>
                        <div className="catalog-caption">Ejemplos de catálogos</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
