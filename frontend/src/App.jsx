import axios from "axios";
import { useState,useEffect } from "react";
import Navbar from "./components/Navbar";
import ResourceCard from "./components/ResourceCard";


function App() {
  const[title,setTitle]=useState("");
  const[category,setCategory]=useState("");
  const [source, setSource] = useState("");
const [url, setUrl] = useState("");
const [description, setDescription] = useState("");
const [tags, setTags] = useState("");
  const [resources, setResources] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  

const categories = [
  "All",
  ...new Set(resources.map((resource) => resource.category))
];

  const handleSave = async () => {

  if (
    !title ||
    !category ||
    !source ||
    !url ||
    !description ||
    !tags
  ) {
    alert("Please fill all the fields.");
    return;
  }

  const newResource = {
    title,
    category,
    source,
    url,
    description,
    tags,
  };

  try {

    if (editIndex === null) {

      await axios.post(
        "https://linkvault-m1b2.onrender.com/resources",
        newResource
      );

    } else {

      await axios.put(
        `https://linkvault-m1b2.onrender.com/resources/${resources[editIndex]._id}`,
        newResource
      );

      setEditIndex(null);
    }

    await fetchResources();

    setTitle("");
    setCategory("");
    setSource("");
    setUrl("");
    setDescription("");
    setTags("");

  } catch (error) {
    console.error(error);
  }
};


 const handleDelete = async (indexToDelete) => {
  try {

    await axios.delete(
      `https://linkvault-m1b2.onrender.com/resources/${resources[indexToDelete]._id}`
    );

    fetchResources();

  } catch (error) {
    console.error(error);
  }
};
  function handleEdit(index) {
  const resourceToEdit = resources[index];

  setTitle(resourceToEdit.title);
  setCategory(resourceToEdit.category);
  setSource(resourceToEdit.source);
  setUrl(resourceToEdit.url);
  setDescription(resourceToEdit.description);
  setTags(resourceToEdit.tags);

  setEditIndex(index);
}
  useEffect(() => {
    fetchResources();
}, []);

const fetchResources = async () => {
    try {
        const response = await axios.get("https://linkvault-m1b2.onrender.com/resources");
        setResources(response.data);
    } catch (error) {
        console.error(error);
    }
};


  return (
  <div className="min-h-screen bg-gray-100">

      <Navbar />

      <section className="flex flex-col items-center justify-center px-6 py-20">

        <h1 className="text-5xl font-bold text-gray-800 text-center">
          Store Every Learning Resource in One Place 📚
        </h1>

        <p className="mt-6 max-w-2xl text-center text-lg text-gray-600">
          Save YouTube videos, coding articles, PDFs,
          documentation and notes in one place.
        </p>
        </section>


<div className="mx-auto mt-10 max-w-xl rounded-xl bg-white p-8 shadow-lg">
       <h2 className="text-2xl font-bold text-center mb-8">
    Add New Resource
</h2>
        
<div className="mt-10 flex flex-col items-center">
<label className="mb-2 font-semibold">
  Resource Title
</label>
  <input
    type="text"
    value={title}
    placeholder="Enter Title"
    
    onChange={(e) => setTitle(e.target.value)}
    className="w-96 rounded-lg border p-3"
  />
</div>



<div className="mt-10 flex flex-col items-center">
<label className="mb-2 font-semibold">
  Category
</label>
  <input
    type="text"
    value={category}
    placeholder="Enter Category "
    
    onChange={(e) => setCategory(e.target.value)}
    className="w-96 rounded-lg border p-3"
  />
</div>

<div className="mt-10 flex flex-col items-center">
  <label className="mb-2 font-semibold">
  Source
</label>
  <input 
  type="text"
  value={source}
  placeholder="Enter Source"

  onChange={(e)=>setSource(e.target.value)}
  className="w-96 rounded-lg border p-3" />
</div>



<div className="mt-10 flex flex-col items-center">
<label className="mb-2 font-semibold">
  URL
</label>
  <input
    type="text"
    value={url}
    placeholder="Enter URL"
    
    onChange={(e) => setUrl(e.target.value)}
    className="w-96 rounded-lg border p-3"
  />
</div>

<div className="mt-10 flex flex-col items-center">
<label className="mb-2 font-semibold">
  Description
</label>
  <textarea
    type="text"
    value={description}
    placeholder="Enter description"
    
    onChange={(e) => setDescription(e.target.value)}
    className="w-96 rounded-lg border p-3"
  />
</div>


<div className="mt-10 flex flex-col items-center">
<label className="mb-2 font-semibold">
  Tags
</label>
  <input
    type="text"
    value={tags}
    placeholder="Enter tags"
    
    onChange={(e) => setTags(e.target.value)}
    className="w-96 rounded-lg border p-3"
  />
</div>

<div className="mt-10 flex flex-col items-center">
        <button 
        onClick={handleSave}
        className="mt-8 rounded-lg bg-blue-600 px-8 py-3 text-white font-semibold hover:bg-blue-700">
          {editIndex === null ? "Save Resource" : "Update Resource"}
        </button>
        </div>
       
        

</div>
<div className="mt-8 flex justify-center">
  <div className="flex gap-3 w-full max-w-xl">
<input
    type="text"
    placeholder="Search Resources..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="max-w-xl rounded-lg border p-3 mb-6 "
/>
<select
  value={filterCategory}
  onChange={(e) => setFilterCategory(e.target.value)}
  className="max-w-xl rounded-lg border p-3 mb-4"
>
  {categories.map((category) => (
  <option key={category} value={category}>
    {category}
  </option>
))}
</select>
</div>
</div>


 <div className="mt-8 flex flex-wrap justify-center gap-6">
          {
            resources
  .filter((resource) =>
    resource.title
      .toLowerCase()
      .includes(search.toLowerCase())
  )
   .filter((resource) =>
    filterCategory === "All" ||
    resource.category === filterCategory
  )
  .map((resource, index) => (
            <ResourceCard
            title={resource.title}
            category={resource.category}
            source={resource.source}
            url={resource.url}
description={resource.description}
tags={resource.tags}
            onDelete={()=>handleDelete(index)}
            onEdit={() => handleEdit(index)}
            />
           ))
          }
        </div>
       
</div>

);

}

export default App;

