'use strict';

//Obtencion elementos del DOM

export function elementsDom() {
  const ul = document.querySelector('ul');
  const li = document.querySelector('li');
  const liId = document.querySelector('#id');
  const liName = document.querySelector('#nombre');
  const liApellido = document.querySelector('#apellido');
  const liCorreo = document.querySelector('#correo');
  const liImg = document.querySelector('#imagen');
  const img = document.querySelector('img');
  const button = document.querySelector('.modal button');
  const article = document.querySelector('.layer');
  const modal = document.querySelector('.modal');
  const back = document.querySelector('#back');
  const ahead = document.querySelector('#ahead');
  const sortName = document.querySelector('#sn');
  const sortId = document.querySelector('#si');
  const sortSurname = document.querySelector('#ss');
  const sectionFragment = document.querySelector('.piece-fragment');
  const sectionFragemntId = document.querySelector('.piece-fragmentId');
  const sectionFragemntSurname = document.querySelector(
    '.piece-fragmentSurname'
  );
  const input = document.querySelector('#filter');
  const sectionFragmentFilter = document.querySelector('.piece-filter');
  const resetButton = document.querySelector('#reset');

  return [
    ul,
    li,
    liId,
    liName,
    liApellido,
    liCorreo,
    liImg,
    img,
    button,
    article,
    modal,
    back,
    ahead,
    sortName,
    sortId,
    sortSurname,
    sectionFragment,
    sectionFragemntId,
    sectionFragemntSurname,
    input,
    sectionFragmentFilter,
    resetButton,
  ];
}

//Imprime en pantalla el json con la info
export const printDom = function (i, arr) {
  //Se llama a la funcion que va a obtener el elemnto del DOM y se asigna a una variable
  let element = elementsDom();
  element[2].textContent = arr[i].id;
  element[3].textContent = arr[i].nombre;
  element[4].textContent = arr[i].primerApellido;
  element[5].textContent = arr[i].correoElectronico;
  element[7].src = arr[i].fotografia;
};

export const sortedList = [
  function (arr, i) {
    const fragment = document.createDocumentFragment();
    //Crear seccion
    let section = document.createElement('section');
    section.className = 'piece';
    //Crear ul
    let ul = document.createElement('ul');
    //Crear liId, liName,liSurname,liCorreo,liImg
    let liId = document.createElement('li');
    let liName = document.createElement('li');
    let liSurname = document.createElement('li');
    let liCorreo = document.createElement('li');
    let liImg = document.createElement('li');
    let img = document.createElement('img');
    //Añadir clases
    liId.className = 'odd';
    liName.className = 'even';
    liSurname.className = 'odd';
    liCorreo.className = 'even';
    liImg.className = 'odd';

    //Añadir contenido
    liId.textContent = arr[i].id;
    liName.textContent = arr[i].nombre;
    liSurname.textContent = arr[i].primerApellido;
    liCorreo.textContent = arr[i].correoElectronico;
    img.src = arr[i].fotografia;

    //Insertar elementos unos dentros de otros
    liImg.appendChild(img);

    ul.appendChild(liId);
    ul.appendChild(liName);
    ul.appendChild(liSurname);
    ul.appendChild(liCorreo);
    ul.appendChild(liImg);

    section.appendChild(ul);

    //Fragmento
    fragment.appendChild(section);

    return fragment;
  },
];
