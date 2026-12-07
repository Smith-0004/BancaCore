// ============================================================================
// CONTROL DE AUTENTICACIÓN Y PROTECCIÓN DE RUTAS - BANCACORE
// ============================================================================
const SESSION_KEY = 'bancacore_empleado_sesion';

const BancaAuth = {
    async iniciarSesion(identificador, clave) {
        const valor = (identificador || '').trim();
        const pass = (clave || '').trim();

        if (!valor || !pass) {
            throw new Error('Ingrese su usuario o correo institucional y contraseña.');
        }

        const { data, error } = await window.db
            .from('empleados')
            .select(`
                id_empleado,
                id_sucursal,
                nombre_completo,
                usuario,
                correo,
                clave,
                rol,
                estado,
                sucursales ( nombre, codigo_sucursal, ciudad )
            `)
            .or(`usuario.eq.${valor},correo.eq.${valor}`)
            .limit(1);

        if (error) {
            throw new Error(window.BancaUI.traducirErrorSQL(error));
        }

        if (!data || data.length === 0) {
            throw new Error('Credenciales incorrectas. Usuario o correo no registrado.');
        }

        const emp = data[0];

        if (emp.estado !== 'Activo') {
            throw new Error('La cuenta de empleado se encuentra inactiva. Contacte al Administrador.');
        }

        if (emp.clave !== pass) {
            throw new Error('Contraseña incorrecta. Verifique sus datos e intente nuevamente.');
        }

        const sesion = {
            id_empleado: emp.id_empleado,
            id_sucursal: emp.id_sucursal,
            nombre_completo: emp.nombre_completo,
            usuario: emp.usuario,
            correo: emp.correo,
            rol: emp.rol,
            sucursal_nombre: emp.sucursales ? emp.sucursales.nombre : 'Casa Matriz',
            sucursal_ciudad: emp.sucursales ? emp.sucursales.ciudad : ''
        };

        sessionStorage.setItem(SESSION_KEY, JSON.stringify(sesion));
        return sesion;
    },

    obtenerSesion() {
        try {
            const raw = sessionStorage.getItem(SESSION_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            sessionStorage.removeItem(SESSION_KEY);
            return null;
        }
    },

    requerirSesion() {
        const sesion = this.obtenerSesion();
        if (!sesion || !sesion.id_empleado) {
            window.location.replace('index.html');
            return null;
        }
        return sesion;
    },

    cerrarSesion() {
        sessionStorage.removeItem(SESSION_KEY);
        window.location.replace('index.html');
    }
};

window.BancaAuth = BancaAuth;