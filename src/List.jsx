import PropTypes from "prop-types";
function List({category = "Category", items = []}) {

    // fruits.sort((a, b) => a.name.localeCompare(b.name)); //ALPHABETICAL
    // fruits.sort((a, b) => a.calories - b.calories); //NUMERIC

    // const lowCals = fruits.filter(fruit => fruit.calories < 87);
    // const highCals = fruits.filter(fruit => fruit.calories >= 87);

    const itemList = items;
    const catg = category;

    const listItems = itemList.map(item => <li key={item.id}>{item.name}: &nbsp;<b>{item.calories}</b></li>);

    return (
        <>
            <h3 className="list-cat">{catg}</h3>
            <ol className="listItems">
                {listItems}
            </ol>
        </>
    );
}
List.proptypes = {
    category: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({id: PropTypes.number, 
        name: PropTypes.string, 
        calories: PropTypes.number
    }))
}

export default List