'use strict';
import { elementsDom, printDom, sortedList } from './vista.js';
//Funcion en segundo plano para leer objeto JSON

export const datosJson = [
  async function readingJson() {
    try {
      //Fetch solicita el recurso
      const response = await fetch('/usuarios.json');
      //En caso de no respuesta valida se lanza un error
      if (!response.ok) {
        throw new Error('La conexion no es okey ');
      }
      //En caso correcto se convierte la respuesta a formato JSON
      const data = await response.json();
      return data;
    } catch (error) {
      //Manejo de errores
      console.error('There was an error:', error);
    }
  },
  //Precarga del JSON
  async function preLoadData() {
    const preLoad = await datosJson[0]();
    return preLoad;
  },
];

export const manipulatingData = [
  //Avanza el indice del array
  function ahead(arr, i) {
    i++;

    if (i >= arr.length) {
      i = 0;
    }
    return i;
  },
  //Retrocede el indice del array
  function back(arr, i) {
    i--;

    if (i < 0) {
      i = arr.length - 1;
    }

    return i;
  },
];

//Funcion para buscar por ID
export const handlingInput = [
  function (arr) {
    const getElementsDom = elementsDom();
    //Se obtiene el valor del input
    const value = Number(getElementsDom[19].value);
    //Se verifica y maneja errores
    if (!Number.isInteger(value) || value <= 0) {
      throw new Error('No es un identificador valido');
    } else {
      //Se crea el fragmento
      const fragment = sortedList[0](arr, value - 1);
      return fragment;
    }
  },
];
