function ResourceCard(props) {
  return (
    <div className="w-80 rounded-xl bg-white p-5 shadow-md">
      <h2 className="text-xl font-bold text-gray-800">
        {props.title}
      </h2>

      <p className="mt-2 text-gray-600">
        Category: {props.category}
      </p>

       <p className="mt-2 text-gray-600">
        source: {props.source||"Not Available"}
      </p>

      <p className="mt-2 text-gray-600">
        url: {props.url}
      </p>

<p className="mt-2 text-gray-600">
        description: {props.description}
      </p>

<p className="mt-2 text-gray-600">
        tags: {props.tags}
      </p>


      

      <span className="mt-4 inline-block text-yellow-500">
        ⭐ Favorite
      </span>
      <button
  onClick={props.onEdit}
  className="mt-4 rounded bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
>
  Edit
</button>
      <button
    onClick={props.onDelete}
    className="mt-4 rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
>
    Delete
</button>
    </div>
  );
}

export default ResourceCard;