export default function Child({ name, age }) {
    console.log('Child rendered')
    return <h3>Hello, {name}! You are {age}.</h3>;
}