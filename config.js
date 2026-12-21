// ============================================================
//  config.js — Configuración del dueño del repositorio
//  Los empleados NO pueden cambiar estos valores desde la app.
// ============================================================
window.APP_CONFIG = {
  // Horas de trabajo a la semana. Lo que pase de aquí cuenta como tiempo extra.
  weeklyHours: 46,

  // Código de administrador (desbloquea nombre e ID y restablece Face ID / huella).
  // Aquí NO va el código: va una huella PBKDF2 (lenta de descifrar a propósito).
  // Para cambiarlo abre hash.html en el sitio, genera o escribe un código nuevo
  // y pega aquí el bloque que te da.
  adminCode: { salt: "2ca1cc8abdfb449cee2851faae8843c6", iterations: 310000, hash: "101c753ab8799ff66e7a643dd9472500310ad24cd86a3d563b1d5b2858ecc0db" },

  // true = Face ID / huella obligatorio para registrar en dispositivos que lo tengan.
  requireBiometric: true
};
