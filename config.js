const SUPABASE_URL = 'https://wxewlffahoezdehequkp.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Nxc1x3CriPIXpeEU335jJw_kouT_eoD';

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
        persistSession: false
    }
});

window.db = db;

const BancaUI = {
    esc(valor) {
        if (valor === null || valor === undefined) return '';
        return String(valor)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    },

    formatoMoneda(monto, moneda = 'BOB') {
        const numero = Number(monto || 0);
        const formateado = numero.toLocaleString('es-BO', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
        if (moneda === 'USD') return `USD ${formateado}`;
        return `Bs. ${formateado}`;
    },

    formatoFecha(valor) {
        if (!valor) return '—';
        const soloFecha = String(valor).slice(0, 10);
        const partes = soloFecha.split('-');
        if (partes.length === 3) {
            return `${partes[2]}/${partes[1]}/${partes[0]}`;
        }
        return soloFecha;
    },

    formatoFechaHora(valor) {
        if (!valor) return '—';
        const fecha = new Date(valor);
        if (Number.isNaN(fecha.getTime())) return String(valor);
        return fecha.toLocaleString('es-BO', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },

    badgeEstado(estado) {
        const texto = this.esc(estado || '—');
        const e = String(estado || '').toLowerCase();
        if (['activa', 'activo', 'completada', 'pagado', 'aplicado', 'commit'].includes(e)) {
            return `<span class="badge badge-success">${texto}</span>`;
        }
        if (['bloqueada', 'suspendido', 'inactiva', 'inactivo', 'fallida', 'revertida', 'en mora', 'anulado', 'vencida', 'rollback'].includes(e)) {
            return `<span class="badge badge-danger">${texto}</span>`;
        }
        if (['vigente', 'pendiente', 'cerrada'].includes(e)) {
            return `<span class="badge badge-warning">${texto}</span>`;
        }
        return `<span class="badge badge-neutral">${texto}</span>`;
    },

    traducirErrorSQL(error) {
        if (!error) return 'Ocurrió un error inesperado.';
        const msg = error.message || String(error);
        const code = error.code || '';

        if (code === '23505') {
            return 'Ya existe un registro con ese dato único (código, usuario, correo, CI/NIT o número).';
        }
        if (code === '23503') {
            return 'No se puede completar la acción porque el registro está vinculado a otras tablas (integridad referencial).';
        }
        if (code === '23514') {
            return 'Uno de los valores ingresados incumple las reglas de validación de la base de datos.';
        }
        if (msg.includes('Failed to fetch')) {
            return 'No se pudo conectar con Supabase. Verifica SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY en config.js.';
        }
        return msg;
    },

    mostrarToast(mensaje, tipo = 'info') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = `toast ${tipo}`;
        toast.textContent = mensaje;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.25s ease';
            setTimeout(() => toast.remove(), 260);
        }, 4000);
    }
};

window.BancaUI = BancaUI;