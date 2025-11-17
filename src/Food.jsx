function Food(){
    const food = 'orange'
    const morefood = 'banana'

    return(
        <ul>
            <li>{food.toUpperCase()}</li>
            <li>{morefood.toUpperCase()}</li>
        </ul>
    )
}

export default Food