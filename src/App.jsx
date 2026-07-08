import React, { useState } from 'react';

// ========================
// 1️⃣ FUNCIONES AUXILIARES
// ========================

const hoy = () => new Date().toISOString().split('T')[0];
const nextId = () => Date.now() + Math.random();
const formatMonto = (n) => `$${n.toLocaleString('es-CL')}`;

// ========================
// 2️⃣ TEMA OSCURO/CLARO
// ========================

const makeTheme = (dark) => {
  if (dark) {
    return {
      bg: '#0F172A',      // fondo principal oscuro
      bg2: '#1E293B',     // fondo tarjetas
      bg3: '#334155',     // fondo secundario
      text: '#F1F5F9',    // texto principal
      text2: '#CBD5E1',   // texto secundario
      text3: '#94A3B8',   // texto terciario
      border: '#334155',  // bordes
      accent: '#3B82F6',  // azul
    };
  } else {
    return {
      bg: '#F1F5F9',      // fondo principal claro
      bg2: '#FFFFFF',     // fondo tarjetas
      bg3: '#E2E8F0',     // fondo secundario
      text: '#0F172A',    // texto principal
      text2: '#475569',   // texto secundario
      text3: '#64748B',   // texto terciario
      border: '#CBD5E1',  // bordes
      accent: '#3B82F6',  // azul
    };
  }
};

// ========================
// 3️⃣ DATOS INICIALES
// ========================

const USUARIOS_INICIALES = [
  { id: 1, nombre: 'Admin General', email: 'admin@stockbar.cl', password: '1234', rol: 'admin', restauranteId: null, avatar: '👑' },
  { id: 2, nombre: 'Pedro Soto', email: 'pedro@elrincon.cl', password: '1234', rol: 'encargado', restauranteId: 1, avatar: '🍺' },
  { id: 3, nombre: 'Ana Muñoz', email: 'ana@cafecentral.cl', password: '1234', rol: 'encargado', restauranteId: 2, avatar: '☕' },
  { id: 4, nombre: 'Carlos López', email: 'carlos@elrincon.cl', password: '1234', rol: 'operario', restauranteId: 1, avatar: '📦' },
  { id: 5, nombre: 'María Vega', email: 'maria@elrincon.cl', password: '1234', rol: 'operario', restauranteId: 1, avatar: '🍳' },
  { id: 6, nombre: 'Dist. Norte', email: 'ventas@distnorte.cl', password: '1234', rol: 'proveedor', restauranteId: null, avatar: '🚚' },
];

const RESTAURANTES_INICIALES = [
  { id: 1, nombre: 'Bar El Rincón', tipo: 'bar', ciudad: 'Santiago', color: '#F59E0B' },
  { id: 2, nombre: 'Café Central', tipo: 'cafetería', ciudad: 'Providencia', color: '#06B6D4' },
  { id: 3, nombre: 'Marisquería Don Lucho', tipo: 'restorán', ciudad: 'Las Condes', color: '#10B981' },
];

const AREAS_INICIALES = [
  // Restaurante 1
  { id: 1, nombre: 'Cocina', emoji: '🍳', restauranteId: 1 },
  { id: 2, nombre: 'Barra', emoji: '🍹', restauranteId: 1 },
  { id: 3, nombre: 'Bodega', emoji: '📦', restauranteId: 1 },
  { id: 4, nombre: 'Sala', emoji: '🪑', restauranteId: 1 },
  // Restaurante 2
  { id: 5, nombre: 'Cocina', emoji: '🍳', restauranteId: 2 },
  { id: 6, nombre: 'Bodega', emoji: '📦', restauranteId: 2 },
  // Restaurante 3
  { id: 7, nombre: 'Cocina', emoji: '🍳', restauranteId: 3 },
  { id: 8, nombre: 'Bodega', emoji: '📦', restauranteId: 3 },
];

const PROVEEDORES_INICIALES = [
  { id: 1, nombre: 'Distribuidora Norte', contacto: 'Juan García', telefono: '+56912345678', rubro: 'bebidas' },
  { id: 2, nombre: 'Frigorífico Central', contacto: 'Maria López', telefono: '+56987654321', rubro: 'proteínas' },
  { id: 3, nombre: 'Mar Austral', contacto: 'Carlos Ruiz', telefono: '+56911223344', rubro: 'mariscos' },
  { id: 4, nombre: 'Hielo Express', contacto: 'Ana Flores', telefono: '+56922334455', rubro: 'hielo' },
];

const CATEGORIAS = [
  { id: 'alcoholes', nombre: 'Alcoholes', emoji: '🍺' },
  { id: 'aseo', nombre: 'Aseo', emoji: '🧹' },
  { id: 'proteinas', nombre: 'Proteínas', emoji: '🥩' },
  { id: 'pasteleria', nombre: 'Pastelería', emoji: '🥐' },
  { id: 'pulpas', nombre: 'Pulpas', emoji: '🍓' },
  { id: 'mariscos', nombre: 'Mariscos', emoji: '🦐' },
  { id: 'producciones', nombre: 'Producciones', emoji: '🍳' },
  { id: 'hielo', nombre: 'Hielo', emoji: '🧊' },
  { id: 'abarrotes', nombre: 'Abarrotes', emoji: '🛒' },
];

// ========================
// 4️⃣ COMPONENTE PRINCIPAL
// ========================

export default function WMS() {
  // Estado global
  const [dark, setDark] = useState(true);
  const [usuarioActual, setUsuarioActual] = useState(null);
  const [pantalla, setPantalla] = useState('login');

  // Datos en memoria
  const [usuarios] = useState(USUARIOS_INICIALES);
  const [restaurantes] = useState(RESTAURANTES_INICIALES);
  const [areas] = useState(AREAS_INICIALES);
  const [proveedores] = useState(PROVEEDORES_INICIALES);

  const T = makeTheme(dark);

  // ========================
  // 5️⃣ FUNCIONES DE LOGIN
  // ========================

  const handleLogin = (email, password) => {
    const usuario = usuarios.find(u => u.email === email && u.password === password);
    if (usuario) {
      setUsuarioActual(usuario);
      setPantalla(usuario.rol === 'proveedor' ? 'proveedor' : 'inicio');
    } else {
      alert('❌ Email o contraseña incorrectos');
    }
  };

  const handleLogout = () => {
    setUsuarioActual(null);
    setPantalla('login');
  };

  // ========================
  // 6️⃣ RENDERIZADO PRINCIPAL
  // ========================

  if (!usuarioActual) {
    return <LoginScreen usuarios={usuarios} onLogin={handleLogin} dark={dark} setDark={setDark} T={T} />;
  }

  // Usuarios normales van a Inicio
  if (pantalla === 'inicio') {
    return (
      <InicioScreen
        usuarioActual={usuarioActual}
        T={T}
        setPantalla={setPantalla}
        dark={dark}
        setDark={setDark}
        handleLogout={handleLogout}
        restaurantes={restaurantes}
      />
    );
  }

  // Proveedores van a su portal
  if (pantalla === 'proveedor') {
    return (
      <ProveedorScreen
        usuarioActual={usuarioActual}
        T={T}
        setPantalla={setPantalla}
        dark={dark}
        setDark={setDark}
        handleLogout={handleLogout}
      />
    );
  }

  // Otras pantallas por construir
  return (
    <div style={{ background: T.bg, color: T.text, minHeight: '100vh', padding: '20px' }}>
      <p>Pantalla en construcción: {pantalla}</p>
      <button onClick={() => setPantalla('inicio')} style={{ padding: '10px 20px', marginTop: '20px', cursor: 'pointer' }}>
        ← Volver a Inicio
      </button>
    </div>
  );
}

// ========================
// 7️⃣ COMPONENTES
// ========================

// ✅ LOGIN
function LoginScreen({ usuarios, onLogin, dark, setDark, T }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleQuickLogin = (user) => {
    setEmail(user.email);
    setPassword(user.password);
  };

  return (
    <div style={{
      background: T.bg,
      color: T.text,
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        maxWidth: '430px',
        width: '100%',
        background: T.bg2,
        borderRadius: '14px',
        padding: '30px',
        border: `1px solid ${T.border}`,
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '24px', margin: 0 }}>📦 WMS GASTRO</h1>
          <button
            onClick={() => setDark(!dark)}
            style={{
              background: T.bg3,
              border: `1px solid ${T.border}`,
              color: T.text,
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: '20px',
            }}
          >
            {dark ? '☀️' : '🌙'}
          </button>
        </div>

        {/* Formulario */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && onLogin(email, password)}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '10px',
              border: `1px solid ${T.border}`,
              background: T.bg,
              color: T.text,
              boxSizing: 'border-box',
              fontSize: '14px',
            }}
            placeholder="tu@email.cl"
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && onLogin(email, password)}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '10px',
              border: `1px solid ${T.border}`,
              background: T.bg,
              color: T.text,
              boxSizing: 'border-box',
              fontSize: '14px',
            }}
            placeholder="••••••"
          />
        </div>

        <button
          onClick={() => onLogin(email, password)}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '10px',
            background: '#3B82F6',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '16px',
            marginBottom: '20px',
          }}
        >
          Entrar
        </button>

        {/* Usuarios demo */}
        <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: '20px' }}>
          <p style={{ fontSize: '12px', color: T.text2, marginBottom: '10px' }}>📋 Usuarios de prueba (click para llenar):</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {usuarios.map((user) => (
              <button
                key={user.id}
                onClick={() => handleQuickLogin(user)}
                style={{
                  padding: '10px',
                  borderRadius: '8px',
                  background: T.bg3,
                  border: `1px solid ${T.border}`,
                  color: T.text,
                  cursor: 'pointer',
                  fontSize: '12px',
                  textAlign: 'center',
                }}
              >
                <div>{user.avatar}</div>
                <div style={{ fontSize: '11px' }}>{user.nombre}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ✅ INICIO
function InicioScreen({ usuarioActual, T, setPantalla, dark, setDark, handleLogout, restaurantes }) {
  const restaurante = restaurantes.find(r => r.id === usuarioActual.restauranteId);

  return (
    <div style={{ background: T.bg, color: T.text, minHeight: '100vh', paddingBottom: '100px' }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, ${T.accent}, #1e40af)`,
        padding: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: `1px solid ${T.border}`,
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '20px' }}>Hola, {usuarioActual.nombre} {usuarioActual.avatar}</h1>
          <p style={{ margin: '5px 0 0 0', fontSize: '14px', opacity: 0.9 }}>
            {usuarioActual.rol === 'admin' ? 'Administrador' : usuarioActual.rol} {restaurante && `• ${restaurante.nombre}`}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setDark(!dark)}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: '#fff',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: '20px',
            }}
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <button
            onClick={handleLogout}
            style={{
              background: 'rgba(255,0,0,0.3)',
              border: 'none',
              color: '#fff',
              padding: '8px 12px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            Salir
          </button>
        </div>
      </div>

      {/* Contenido */}
      <div style={{ maxWidth: '430px', margin: '0 auto', padding: '20px', boxSizing: 'border-box' }}>
        <h2>📊 Dashboard</h2>
        <p>Bienvenido al WMS Gastro. Sistema de gestión de bodega para restaurantes.</p>
        
        <p style={{ fontSize: '12px', color: T.text2, marginTop: '30px' }}>Navega usando los botones de abajo:</p>
      </div>

      {/* Bottom Navigation */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        maxWidth: '430px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '5px',
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        padding: '10px 5px',
        boxSizing: 'border-box',
      }}>
        {[
          { icon: '🏠', label: 'Inicio', screen: 'inicio' },
          { icon: '📦', label: 'Bodega', screen: 'bodega' },
          { icon: '📊', label: 'Stock', screen: 'stock' },
          { icon: '📋', label: 'Facturas', screen: 'facturas' },
          { icon: '⚙️', label: 'Config', screen: 'config' },
        ].map((item, i) => (
          <button
            key={i}
            onClick={() => setPantalla(item.screen)}
            style={{
              background: 'transparent',
              border: 'none',
              color: T.text,
              cursor: 'pointer',
              fontSize: '12px',
              padding: '10px 5px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '20px' }}>{item.icon}</div>
            <div style={{ fontSize: '10px' }}>{item.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ✅ PORTAL PROVEEDOR
function ProveedorScreen({ usuarioActual, T, setPantalla, dark, setDark, handleLogout }) {
  return (
    <div style={{ background: T.bg, color: T.text, minHeight: '100vh', paddingBottom: '60px' }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, #10B981, #059669)`,
        padding: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: `1px solid ${T.border}`,
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '20px' }}>🚚 Portal Proveedor</h1>
          <p style={{ margin: '5px 0 0 0', fontSize: '14px', opacity: 0.9 }}>
            {usuarioActual.nombre} {usuarioActual.avatar}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setDark(!dark)}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: '#fff',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: '20px',
            }}
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <button
            onClick={handleLogout}
            style={{
              background: 'rgba(255,0,0,0.3)',
              border: 'none',
              color: '#fff',
              padding: '8px 12px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            Salir
          </button>
        </div>
      </div>

      {/* Contenido */}
      <div style={{ maxWidth: '430px', margin: '0 auto', padding: '20px', boxSizing: 'border-box' }}>
        <h2>Portal de Proveedores</h2>
        <p>Aquí podrás crear órdenes de venta a restaurantes.</p>
        
        <button style={{
          width: '100%',
          padding: '15px',
          borderRadius: '10px',
          background: '#10B981',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
          fontWeight: 'bold',
          fontSize: '16px',
          marginTop: '20px',
        }}>
          ➕ Nueva Orden de Venta
        </button>
      </div>
    </div>
  );
}
