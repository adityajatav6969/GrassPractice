import Child2 from "./child2.jsx";

function Child1(props) {

  return (
    <div>
      <h2>Child 1</h2>

      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>City: {props.city}</p>

      <Child2
        name={props.name}
        age={props.age}
        city={props.city}
      />
    </div>
  );
}

export default Child1;