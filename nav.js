// ============================================================================
// SIDEBAR Y TOPBAR INYECTABLES - BANCACORE
// ============================================================================
const BancaNav = {
    grupos: [
        {
            titulo: 'General',
            items: [
                { href: 'dashboard.html', label: 'Panel Principal', icon: 'layout-dashboard' }
            ]
        },
        {
            titulo: 'Operación Financiera',
            items: [
                { href: 'transacciones.html', label: 'Transacciones', icon: 'arrow-left-right' },
                { href: 'pagos_prestamos.html', label: 'Pagos de Préstamos', icon: 'receipt' }
            ]
        },
        {
            titulo: 'Gestión y Registros',
            items: [
                { href: 'sucursales.html', label: 'Sucursales', icon: 'building-2' },
                { href: 'empleados.html', label: 'Empleados', icon: 'user-cog' },
                { href: 'clientes.html', label: 'Clientes', icon: 'users' },
                { href: 'tipos_cuenta.html', label: 'Tipos de Cuenta', icon: 'layers' },
                { href: 'cuentas.html', label: 'Cuentas Bancarias', icon: 'wallet' },
                { href: 'tarjetas.html', label: 'Tarjetas', icon: 'credit-card' },
                { href: 'beneficiarios.html', label: 'Beneficiarios', icon: 'book-user' },
                { href: 'prestamos.html', label: 'Préstamos', icon: 'landmark' }
            ]
        },
        {
            titulo: 'Reportes Analíticos',
            items: [
                { href: 'reporte_sucursales.html', label: 'Reporte por Sucursal', icon: 'bar-chart-3' },
                { href: 'reporte_clientes.html', label: 'Patrimonio Clientes', icon: 'pie-chart' },
                { href: 'reporte_prestamos.html', label: 'Cartera Préstamos', icon: 'file-spreadsheet' }
            ]
        }
    ],

    inicializar(tituloVista, subtituloVista = '') {
        const sesion = window.BancaAuth.requerirSesion();
        if (!sesion) return null;

        const archivoActual = (window.location.pathname.split('/').pop() || 'dashboard.html').toLowerCase();
        const sidebarEl = document.getElementById('sidebar-root');
        const topbarEl = document.getElementById('topbar-root');

        if (sidebarEl) {
            const navHtml = this.grupos.map(grupo => {
                const links = grupo.items.map(item => {
                    const activo = archivoActual === item.href.toLowerCase() ? 'active' : '';
                    return `
                        <a href="${item.href}" class="nav-link ${activo}">
                            <i data-lucide="${item.icon}"></i>
                            <span>${item.label}</span>
                        </a>
                    `;
                }).join('');
                return `
                    <div class="nav-group">
                        <div class="nav-group-label">${grupo.titulo}</div>
                        ${links}
                    </div>
                `;
            }).join('');

            sidebarEl.innerHTML = `
                <div class="sidebar-brand">
                    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                        <rect width="36" height="36" rx="8" fill="#1D4ED8"/>
                        <path d="M18 7L29 13V15H7V13L18 7Z" fill="#FFFFFF"/>
                        <rect x="10" y="17" width="3" height="9" rx="1" fill="#E2E8F0"/>
                        <rect x="16.5" y="17" width="3" height="9" rx="1" fill="#E2E8F0"/>
                        <rect x="23" y="17" width="3" height="9" rx="1" fill="#E2E8F0"/>
                        <rect x="7" y="27" width="22" height="2.5" rx="1" fill="#FFFFFF"/>
                    </svg>
                    <div class="brand-title">
                        <strong>BancaCore</strong>
                        <span>Gestión Bancaria</span>
                    </div>
                </div>
                <nav class="sidebar-nav" aria-label="Menú principal">
                    ${navHtml}
                </nav>
            `;
        }

        if (!document.getElementById('sidebar-overlay')) {
            const overlay = document.createElement('div');
            overlay.id = 'sidebar-overlay';
            overlay.className = 'sidebar-overlay';
            overlay.addEventListener('click', () => this.toggleSidebar(false));
            document.body.appendChild(overlay);
        }

        if (topbarEl) {
            const iniciales = sesion.nombre_completo
                .split(' ')
                .slice(0, 2)
                .map(p => p[0] || '')
                .join('')
                .toUpperCase();

            topbarEl.innerHTML = `
                <div class="topbar-left">
                    <button type="button" class="menu-toggle" id="btn-menu-toggle" aria-label="Abrir menú">
                        <i data-lucide="menu"></i>
                    </button>
                    <div class="page-heading">
                        <h1>${window.BancaUI.esc(tituloVista)}</h1>
                        ${subtituloVista ? `<p>${window.BancaUI.esc(subtituloVista)}</p>` : ''}
                    </div>
                </div>
                <div class="topbar-right">
                    <div class="user-chip">
                        <div class="user-avatar">${window.BancaUI.esc(iniciales)}</div>
                        <div class="user-meta">
                            <strong>${window.BancaUI.esc(sesion.nombre_completo)}</strong>
                            <span>${window.BancaUI.esc(sesion.rol)} · ${window.BancaUI.esc(sesion.sucursal_nombre)}</span>
                        </div>
                    </div>
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-logout">
                        <i data-lucide="log-out"></i>
                        <span>Cerrar Sesión</span>
                    </button>
                </div>
            `;

            document.getElementById('btn-menu-toggle')?.addEventListener('click', () => this.toggleSidebar());
            document.getElementById('btn-logout')?.addEventListener('click', () => window.BancaAuth.cerrarSesion());
        }

        if (window.lucide) {
            window.lucide.createIcons();
        }

        return sesion;
    },

    toggleSidebar(forzar) {
        const sidebar = document.getElementById('sidebar-root');
        const overlay = document.getElementById('sidebar-overlay');
        if (!sidebar || !overlay) return;
        const abrir = typeof forzar === 'boolean' ? forzar : !sidebar.classList.contains('open');
        sidebar.classList.toggle('open', abrir);
        overlay.classList.toggle('open', abrir);
    }
};

window.BancaNav = BancaNav;