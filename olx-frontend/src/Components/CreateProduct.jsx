import { useState } from "react";
import axios from "axios";
import "./CreateProduct.css";

const CreateProduct = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    location: "",
  });
  const [images, setImages] = useState([]); // single image

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files)); // store only one file
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      const data = new FormData();
     data.append("title", formData.title || "");
    data.append("description", formData.description || "");
    data.append("price", formData.price || 0);
    data.append("category", formData.category || "");
    data.append("location", formData.location || "");

      images.forEach((img) => data.append("images", img))

      const res = await axios.post("http://localhost:8000/olx/ads", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`, // include token properly
        },
      });

      alert("Product Created Successfully!");
      setFormData({ title: "", description: "", price: "", category: "", location: "" });
      setImages([]);
    } catch (err) {
      console.error(err);
      alert("Failed to create product");
    }
  };

  return (
    <form className="create-product-form" onSubmit={handleSubmit}>
      <input name="title" placeholder="Product Title" value={formData.title} onChange={handleChange} />
      <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange}></textarea>
      <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} />
      <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
      <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} />
      <input type="file" accept="image/*" multiple onChange={handleImageChange}  name="images" /> {/* single image */}
      <button type="submit">Create Product</button>
    </form>
  );
};

export default CreateProduct;
