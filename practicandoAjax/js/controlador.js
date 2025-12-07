'use strict';
import { elementsDom, printDom, sortedList } from './vista.js';
import { datosJson, manipulatingData, handlingInput } from './modelo.js';
//Se declara la variable para usar los datos del json dentro
let user;

export const controlador = [
  function init() {
    let getElementsDom = elementsDom();
    let i = 0;

    /**
     * Seleccion de nodos del DOM y usa la informacion del JSON
     * dataParse es el array donde se encuentran los objetos del JSON
     * getElementsDom[0] es ul
     * getElementsDom[1] es li
     * getElementsDom[2] es el li con id
     * getElementsDom[3] es el li con el nombre
     * getElementsDom[4] es el li con el apellido
     * getElementsDom[5] es el li con el correo
     * getElementsDom[6] es el li con la imagen
     * getElementsDom[7] es donde se encuentra la imagen
     * getElementsDom[8] es el boton
     * getElementsDom[9] es el article que contiene la informacion del JSON
     * getElementsDom[10] es el bloque que contiene el boton
     * getElementsDom[11] es el boton de retroceder la informacion
     * getElementsDom[12] es el boton de avanzar la informacion
     * getElementsDom[13] es el boton de filtrar por nombre
     * getElementsDom[14] es el boton de filtrar por id
     * getElementsDom[15] es el boton de filtrar por apellido
     * getElementsDom[16] es la seccion del frgamento nombre
     * getElementsDom[17] es las seccion del frgamento id
     * getElementsDom[18] es la seccion del fragmento apellido
     * getElementsDom[19] es el input
     * getElementsDom[20] es la seccion del fragmento filtro
     * getElementsDom[21] es el boton de reset
     */

    //Boton de reset para volver al estado inicial
    getElementsDom[21].addEventListener('click', function () {
      location.reload();
    });

    //Aparece la informacion del JSON al clickar y se muestra en pantalla

    getElementsDom[8].addEventListener('click', function () {
      try {
        printDom(i, user);
        getElementsDom[9].classList.add('visible');
        getElementsDom[9].classList.remove('hide');
        getElementsDom[10].classList.remove('hide');
        getElementsDom[10].classList.add('visible');

        // Ocultar otras secciones
        getElementsDom[16].classList.add('hide');
        getElementsDom[16].classList.remove('visible');
        getElementsDom[17].classList.add('hide');
        getElementsDom[17].classList.remove('visible');
        getElementsDom[18].classList.add('hide');
        getElementsDom[18].classList.remove('visible');
        getElementsDom[20].classList.add('hide');
        getElementsDom[20].classList.remove('visible');
      } catch (e) {
        console.error('There was an error:', e);
      }
    });

    //Cambiar la informacion que aparece en pantalla
    getElementsDom[11].addEventListener('click', function () {
      try {
        //El indice disminuye al clickar, se guarda en una variable y se pinta
        i = manipulatingData[1](user, i);
        printDom(i, user);
      } catch (e) {
        console.error('There was an error:', e);
      }
    });
    getElementsDom[12].addEventListener('click', function () {
      try {
        //El indice aumenta al clickar, se guarda en una variable y se pinta
        i = manipulatingData[0](user, i);
        printDom(i, user);
      } catch (e) {
        console.error('There was an error:', e);
      }
    });
    //Ordenar por nombre
    getElementsDom[13].addEventListener('click', function () {
      try {
        getElementsDom[9].classList.remove('visible');
        getElementsDom[9].classList.add('hide');
        getElementsDom[10].classList.add('hide');
        getElementsDom[20].classList.add('hide');
        getElementsDom[20].innerHTML = '';

        getElementsDom[14].classList.remove('hide');
        getElementsDom[14].classList.add('visible');
        getElementsDom[15].classList.remove('hide');
        getElementsDom[15].classList.add('visible');
        getElementsDom[17].classList.add('hide');
        getElementsDom[17].innerHTML = '';
        getElementsDom[18].classList.add('hide');
        getElementsDom[18].innerHTML = '';

        //Selecciona el elemento donde se va a incrustar el fragmento
        const sectionFragment = getElementsDom[16];
        //Evita duplicaciones de impresion
        sectionFragment.innerHTML = '';
        //Se crea los fragmentos con distintos datos
        const fragment1 = sortedList[0](user, 3);
        const fragment2 = sortedList[0](user, 0);
        const fragment3 = sortedList[0](user, 2);
        const fragment4 = sortedList[0](user, 1);
        //Se introducen al elemento donde va los fragmentos
        sectionFragment.append(`Sorted by name`);
        sectionFragment.append(fragment1, fragment2, fragment3, fragment4);
        sectionFragment.classList.remove('hide');
        sectionFragment.classList.add('visible');
      } catch (e) {
        console.error('There was an error:', e);
      }
    });
    //Ordenar por ID
    getElementsDom[14].addEventListener('click', function () {
      try {
        getElementsDom[9].classList.remove('visible');
        getElementsDom[9].classList.add('hide');
        getElementsDom[10].classList.add('hide');
        getElementsDom[20].classList.add('hide');
        getElementsDom[20].innerHTML = '';

        getElementsDom[13].classList.remove('hide');
        getElementsDom[13].classList.add('visible');
        getElementsDom[15].classList.remove('hide');
        getElementsDom[15].classList.add('visible');
        getElementsDom[16].classList.add('hide');
        getElementsDom[16].innerHTML = '';
        getElementsDom[18].classList.add('hide');
        getElementsDom[18].innerHTML = '';

        //Selecciona el elemento donde se va a incrustar el fragmento
        const sectionFragmentId = getElementsDom[17];
        //Evita duplicaciones de impresion
        sectionFragmentId.innerHTML = '';
        //Se crea los fragmentos con distintos datos
        const fragment1 = sortedList[0](user, 0);
        const fragment2 = sortedList[0](user, 1);
        const fragment3 = sortedList[0](user, 2);
        const fragment4 = sortedList[0](user, 3);
        //Se introducen al elemento donde va los fragmentos
        sectionFragmentId.append(`Sorted by id`);
        sectionFragmentId.append(fragment1, fragment2, fragment3, fragment4);
        sectionFragmentId.classList.remove('hide');
        sectionFragmentId.classList.add('visible');
      } catch (e) {
        console.error('There was an error:', e);
      }
    });
    //Ordenar por apellido

    getElementsDom[15].addEventListener('click', function () {
      try {
        getElementsDom[9].classList.remove('visible');
        getElementsDom[9].classList.add('hide');
        getElementsDom[10].classList.add('hide');
        getElementsDom[20].classList.add('hide');
        getElementsDom[20].innerHTML = '';

        getElementsDom[14].classList.remove('hide');
        getElementsDom[14].classList.add('visible');
        getElementsDom[13].classList.remove('hide');
        getElementsDom[13].classList.add('visible');
        getElementsDom[16].classList.add('hide');
        getElementsDom[16].innerHTML = '';
        getElementsDom[17].classList.add('hide');
        getElementsDom[17].innerHTML = '';

        //Selecciona el elemento donde se va a incrustar el fragmento
        const sectionFragmentSurname = getElementsDom[18];
        //Evita duplicaciones de impresion
        sectionFragmentSurname.innerHTML = '';
        //Se crea los fragmentos con distintos datos
        const fragment1 = sortedList[0](user, 2);
        const fragment2 = sortedList[0](user, 0);
        const fragment3 = sortedList[0](user, 1);
        const fragment4 = sortedList[0](user, 3);
        //Se introducen al elemento donde va los fragmentos
        sectionFragmentSurname.append(`Sorted by surname`);
        sectionFragmentSurname.append(
          fragment1,
          fragment2,
          fragment3,
          fragment4
        );
        sectionFragmentSurname.classList.remove('hide');
        sectionFragmentSurname.classList.add('visible');
      } catch (e) {
        console.error('There was an error:', e);
      }
    });

    //Aparece al introducir el id en el input
    getElementsDom[19].addEventListener('keyup', () => {
      try {
        //Limpiar el valor si está vacío
        if (getElementsDom[19].value === '') {
          getElementsDom[20].classList.add('hide');
          getElementsDom[20].innerHTML = '';
          return;
        }

        //Ocultar otras secciones
        getElementsDom[9].classList.remove('visible');
        getElementsDom[9].classList.add('hide');
        getElementsDom[16].classList.add('hide');
        getElementsDom[17].classList.add('hide');
        getElementsDom[18].classList.add('hide');

        //Se obtiene la parte de HTML que va a ser pintada por el fragmento
        const sectionFragmentFilter = getElementsDom[20];
        sectionFragmentFilter.innerHTML = '';

        //Se busca por id y se pinta
        const filtered = handlingInput[0](user);
        sectionFragmentFilter.append('Filtered by ID');
        sectionFragmentFilter.append(filtered);
        sectionFragmentFilter.classList.remove('hide');
        sectionFragmentFilter.classList.add('visible');
      } catch (e) {
        console.error('There was an error:', e);
        //Limpiar en caso de error
        getElementsDom[20].classList.add('hide');
        getElementsDom[20].innerHTML = '';
      }
    });
  },
];

// Inicializar cuando el DOM esté listo

document.addEventListener('DOMContentLoaded', async () => {
  try {
    //Se espera que el DOM este listo para cargar la variable con el json
    user = await datosJson[1]();
    controlador[0](); // init
  } catch (e) {
    console.error('Error cargando el JSON:', e);
  }
});
