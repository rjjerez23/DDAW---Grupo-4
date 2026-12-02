// Persona 5 - Galería dinámica de cursos de UniCore.
(() => {
    'use strict';

    function iniciarGaleria() {
        const galeria = document.getElementById('galeria-cursos');
        if (!galeria || galeria.dataset.iniciada === 'true') return;

        const cursos = [...galeria.querySelectorAll('.unicore-curso')];
        const anterior = galeria.querySelector('#curso-anterior');
        const siguiente = galeria.querySelector('#curso-siguiente');
        const contador = galeria.querySelector('#contador-cursos');

        if (!cursos.length || !anterior || !siguiente || !contador) return;

        galeria.dataset.iniciada = 'true';

        const temas = [
            'Temas: programación, tecnología y desarrollo web.',
            'Temas: gestión empresarial, planificación y organización.',
            'Temas: razonamiento lógico y resolución de problemas.'
        ];

        let actual = 0;

        const detalles = cursos.map((curso, indice) => {
            const boton = curso.querySelector('button');
            const panel = document.createElement('p');

            panel.id = `detalle-curso-${indice + 1}`;
            panel.textContent = temas[indice] || curso.querySelector('p')?.textContent.trim() || '';
            panel.hidden = true;

            curso.append(panel);

            if (boton) {
                boton.setAttribute('aria-controls', panel.id);
                boton.setAttribute('aria-expanded', 'false');

                boton.addEventListener('click', () => {
                    panel.hidden = !panel.hidden;
                    boton.setAttribute('aria-expanded', String(!panel.hidden));

                    boton.textContent = panel.hidden
                        ? 'Explorar curso'
                        : 'Ocultar información';
                });
            }

            return { boton, panel };
        });

        function mostrarCurso(indice) {
            actual = ((indice % cursos.length) + cursos.length) % cursos.length;

            cursos.forEach((curso, i) => {
                curso.hidden = i !== actual;
                curso.style.display = i === actual ? '' : 'none';

                const { boton, panel } = detalles[i];
                panel.hidden = true;

                if (boton) {
                    boton.setAttribute('aria-expanded', 'false');
                    boton.textContent = 'Explorar curso';
                }
            });

            contador.textContent = `Curso ${actual + 1} de ${cursos.length}`;
        }

        anterior.disabled = siguiente.disabled = cursos.length < 2;

        anterior.addEventListener('click', () => mostrarCurso(actual - 1));
        siguiente.addEventListener('click', () => mostrarCurso(actual + 1));

        mostrarCurso(0);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciarGaleria, { once: true });
    } else {
        iniciarGaleria();
    }
})();