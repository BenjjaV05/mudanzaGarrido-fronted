import { useEffect, useRef, useState } from "react";
import {
  fallbackEmpresa,
  fallbackServicios,
  fallbackTrabajos,
} from "./data.js";

// Si despliegas el backend en otro dominio, define VITE_API_URL en un archivo .env
const API = import.meta.env.VITE_API_URL ?? "";

async function cargar(ruta, respaldo) {
  try {
    const r = await fetch(`${API}/api/${ruta}`);
    if (!r.ok) throw new Error(r.statusText);
    return await r.json();
  } catch {
    return respaldo;
  }
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" fill="currentColor">
      <path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.3.6 4.4 1.7 6.3L3 29l7.4-2c1.8 1 3.800 1.500 5.600 1.500 7 0 12.600-5.600 12.600-12.500S23 3 16 3zm0 22.800c-1.800 0-3.500-.5-5-1.400l-.4-.2-4.400 1.200 1.200-4.300-.3-.4a10.300 10.300 0 0 1-1.600-5.500C5.500 9.700 10.200 5.100 16 5.100s10.500 4.600 10.500 10.400S21.800 25.800 16 25.800zm5.800-7.700c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.200-.2.300-.8 1-1 1.200-.2.200-.4.200-.7.100-.3-.2-1.400-.5-2.600-1.600-1-.9-1.600-1.900-1.800-2.300-.2-.3 0-.5.100-.7l.5-.5c.1-.2.200-.3.300-.5.100-.2 0-.4 0-.5l-1-2.300c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1 1-1 2.500s1.100 2.900 1.200 3.100c.2.200 2.100 3.300 5.200 4.500 3.100 1.200 3.100.8 3.600.8.600-.1 1.900-.8 2.100-1.500.3-.7.300-1.400.2-1.500l-.6-.3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg viewBox="0 0 48 32" width="44" height="30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinejoin="round">
      <path d="M2 4h26v20H2zM28 10h9l7 8v6H28z" />
      <circle cx="12" cy="26" r="4" fill="#0b0b0f" />
      <circle cx="37" cy="26" r="4" fill="#0b0b0f" />
    </svg>
  );
}

export default function App() {
  const [empresa, setEmpresa] = useState(fallbackEmpresa);
  const [servicios, setServicios] = useState(fallbackServicios);
  const [trabajos, setTrabajos] = useState(fallbackTrabajos);
  const [menu, setMenu] = useState(false);
  const [videoActivo, setVideoActivo] = useState(null);
  const cerrarVideoRef = useRef(null);

  useEffect(() => {
    cargar("empresa", fallbackEmpresa).then(setEmpresa);
    cargar("servicios", fallbackServicios).then(setServicios);
    cargar("trabajos", fallbackTrabajos).then(setTrabajos);
  }, []);

  useEffect(() => {
    if (!videoActivo) return undefined;

    const focoAnterior = document.activeElement;
    const cerrarConEscape = (event) => {
      if (event.key === "Escape") setVideoActivo(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", cerrarConEscape);
    cerrarVideoRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", cerrarConEscape);
      if (focoAnterior instanceof HTMLElement) focoAnterior.focus();
    };
  }, [videoActivo]);

  const cerrar = () => setMenu(false);

  return (
    <>
      <header className="nav">
        <a href="#inicio" className="marca" onClick={cerrar}>
          <TruckIcon />
          <span>Mudanzas Garrido</span>
        </a>
        <button
          className="burger"
          aria-label="Abrir menú"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <span /><span /><span />
        </button>
        <nav className={menu ? "links abierto" : "links"}>
          <a href="#servicios" onClick={cerrar}>Servicios</a>
          <a href="#trabajos" onClick={cerrar}>Nuestro trabajo</a>
          <a href="#nosotros" onClick={cerrar}>Nosotros</a>
          <a className="btn-wa chico" href={empresa.whatsappUrl} target="_blank" rel="noopener noreferrer">
            Cotizar
          </a>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="hero-texto">
            <h1>Fletes y Mudanzas Garrido</h1>
            <p className="eslogan">{empresa.eslogan}</p>
          </div>
          <p className="lead hero-descripcion">
            ¿Estás pensando en cambiarte de casa o departamento? ¡Nosotros te ayudamos! {empresa.descripcion}
          </p>
          <ul className="beneficios">
            {empresa.beneficios.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        <section id="servicios" className="seccion">
          <h2>Qué mudamos</h2>
          <div className="grid-servicios">
            {servicios.map((s) => (
              <article key={s.id} className="servicio">
                <h3>{s.titulo}</h3>
                <p>{s.descripcion}</p>
                <ul>
                  {s.puntos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="trabajos" className="seccion oscura">
          <h2>Ve nuestro trabajo</h2>
          <p className="sub">Así se hicieron algunas de nuestras mudanzas.</p>
          <div className="grid-trabajos">
            {trabajos.map((t) => (
              <article key={t.id} className="trabajo">
                <div className="video-caja">
                  <button
                    className="video-abrir"
                    type="button"
                    onClick={() => setVideoActivo(t)}
                    aria-label={`Ampliar video: ${t.titulo}`}
                  >
                    <video src={t.video} autoPlay loop muted playsInline preload="metadata" aria-hidden="true" />
                    <span className="video-ayuda">Ver video ampliado</span>
                  </button>
                </div>
                <div className="trabajo-info">
                  <h3>{t.titulo}</h3>
                  <p>{t.detalle}</p>
                  <dl>
                    <div><dt>Tipo</dt><dd>{t.tipo}</dd></div>
                    <div><dt>Sector</dt><dd>{t.sector}</dd></div>
                    <div><dt>Camión</dt><dd>{t.camion}</dd></div>
                    <div><dt>Duración</dt><dd>{t.duracion}</dd></div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
          <a
            className="btn-instagram"
            href={`https://instagram.com/${empresa.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
            <span>Visita nuestro Instagram</span>
          </a>
        </section>

        <section id="nosotros" className="seccion">
          <div className="nosotros">
            <div>
              <h2>Nosotros</h2>
              <p>{empresa.nosotros}</p>
            </div>
            <aside className="ficha">
              <p><strong>Zona de servicio</strong><br />{empresa.zona}</p>
              <p><strong>WhatsApp</strong><br />
                <a className="telefono-wa" href={empresa.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {empresa.whatsappNumero}
                </a>
              </p>
              <p>
                <strong>Instagram</strong><br />
                <a href={`https://instagram.com/${empresa.instagram}`} target="_blank" rel="noopener noreferrer">
                  @{empresa.instagram}
                </a>
              </p>
              <a className="btn-wa" href={empresa.whatsappUrl} target="_blank" rel="noopener noreferrer">
                Escríbenos por WhatsApp
              </a>
            </aside>
          </div>
        </section>
      </main>

      <footer className="pie">
        <p>© {new Date().getFullYear()} {empresa.nombre} · {empresa.zona}</p>
      </footer>

      <a
        className="flotante"
        href={empresa.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir chat de WhatsApp"
      >
        <WhatsAppIcon />
      </a>

      {videoActivo && (
        <div
          className="video-modal"
          onClick={(event) => {
            if (event.target === event.currentTarget) setVideoActivo(null);
          }}
        >
          <section
            className="video-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-titulo"
          >
            <header className="video-modal-header">
              <h2 id="video-modal-titulo">{videoActivo.titulo}</h2>
              <button
                ref={cerrarVideoRef}
                className="video-modal-cerrar"
                type="button"
                onClick={() => setVideoActivo(null)}
                aria-label="Cerrar video"
              >
                ×
              </button>
            </header>
            <video
              className="video-modal-reproductor"
              key={videoActivo.id}
              src={videoActivo.video}
              controls
              autoPlay
              playsInline
            />
          </section>
        </div>
      )}
    </>
  );
}
