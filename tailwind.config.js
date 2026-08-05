/** Config de Tailwind para PRE-COMPILAR los estilos a tailwind.css
 *  Solo se usa si querés regenerar los estilos (ver README).
 *  Para desplegar NO hace falta build: tailwind.css ya viene generado.
 */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        naranja: '#E72A00',
        ceniza:  '#111111',
        azul:    '#4416B5',
        gris:    '#CCCCCC',
        blanco:  '#FFFFFF',
      },
      fontFamily: {
        // Los .woff2 de Regesto que nos pasaron son subsets sin acentos ni ñ.
        // Archivo va de respaldo: el navegador la usa solo para los caracteres
        // que a Regesto le faltan (á é í ó ú ñ ü ¿ ¡) y son casi iguales.
        // Cuando lleguen los archivos completos de Regesto, se puede sacar.
        sans: ['Regesto Grotesk', 'Archivo', 'sans-serif'],
        mono: ['Geist Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
