export default function AddCar( {data, setData} ) {
    function formSubmit(e) {
        e.preventDefault()
        setData([...data, {
            id: data[data.length - 1].id + 1,
            name: e.target[0].value,
            model: e.target[1].value,
            year: e.target[2].value,
            color: e.target[3].value,
            price: e.target[4].value,
        }])
    }

    return (
        <form onSubmit={(e) => formSubmit(e)}>
            <input placeholder="Name" required></input>
            <input placeholder="Model" required></input>
            <input placeholder="Year" type="number" required></input>
            <input placeholder="Color" required></input>
            <input placeholder="Price" type="number" required></input>
            <button type='submit'>Добавить</button>
        </form>
    )
}