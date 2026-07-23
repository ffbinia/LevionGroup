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
        // Cambiar 'Archivo' por 'Regesto Grotesk' si cargás la fuente original
        sans: ['Archivo', 'sans-serif'],
        mono: ['Geist Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
