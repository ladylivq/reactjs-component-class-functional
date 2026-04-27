//* Tipo de componentes:

//? componentes de clase:

//* 1. Declaracion de un componente de clase:
/*import { Component } from "react";

class MyAppClass extends Component {
  render() {
    return <h1>Hi, I'm a class component - 1</h1>;
  }
}

export default MyAppClass; 
*/
//* 2. Exportacion de un componente de clase: 
/*
import { Component } from "react";

export default class MyAppClass extends Component {
  render() {
    return <h1>Hi, I'm a class component - 2</h1>;
  }
}
*/

//? componentes funcionales:
//* 1. Declaracion de un componente funciona:
/* 
function MyAppFunction() {
  return <h1>Hi, I'm a functional component - 3 </h1>;
}

export default MyAppFunction;
*/

//* 2. Forma simplificando de componente funcional:
/*
export default function MyAppFunction1() {
  return <h1>Hi, I'm a functional component - 4 </h1>
}
*/

//* 3. Arrow functio como componente funcional: 

const MyAppFunction2 = () => {
  return <h1> Hiii, I'm a functional component - 5</h1>;
};

export default MyAppFunction2;