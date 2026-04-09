import { useState } from "react";
import { Card, CardContent } from "../ui/card"; // Your custom Card components

const categories = ["Books", "Electronics", "Furniture", "Bicycle", "Miscellaneous"];

const initialListings = [
    {
        title: "MacBook Air (M1)",
        category: "Electronics",
        price: 95000,
        description: "Almost new, comes with a protective case and charger.",
        image: "https://jamesandco.in/wp-content/uploads/2024/09/71vFKBpKakL._SL1500.jpg",
        seller: "John Doe",
    },
    {
        title: "Textbook: Data Structures",
        category: "Books",
        price: 500,
        description: "Used but in great condition.",
        image: "https://cdn.britannica.com/81/262581-050-CBF393F5/Copies-of-banned-books-from-various-states-and-school-systems-from-around-the-county-are-seen-during-a-press-conference-by-US-House-Democratic-Leader-Hakeem-Jeffries-at-the-US-Capitol-on-March-24-2023-in-Washington-DC.jpg",
        seller: "Jane Doe",
    },
    {
        title: "Office Chair",
        category: "Furniture",
        price: 1500,
        description: "Ergonomic chair, hardly used.",
        image: "https://www.homegenic.in/cdn/shop/products/LUZO-HIGH-BACK-OFFICE-CHAIR-BLACK_OILUZOHBOCBLK_01_2000x_1b62088d-0cd2-4149-9c28-7cd7074697ba.jpg?v=1623378733",
        seller: "Michael Smith",
    },
    {
        title: "Wireless Earbuds",
        category: "Electronics",
        price: 2000,
        description: "Brand new, never opened.",
        image: "https://cdn.mos.cms.futurecdn.net/wTz9tnVKS3ieMYqDMZYEWf.jpg",
        seller: "Sarah Lee",
    },
    {
        title: "Hero Sprint Next 24T",
        category: "Bicycle",
        price: 4800,
        description: "Well-maintained cycle, used only for 3 months. Good for daily commute.",
        image: "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg",
        seller: "Rahul Sharma",
    }
];

export default function CampusMarketplacePage() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(100000);
    const [listings, setListings] = useState(initialListings);
    const [showForm, setShowForm] = useState(false);  // Add this line to control form visibility

    // State for product submission form
    const [newProduct, setNewProduct] = useState({
        title: "",
        category: "Books",
        price: 0,
        description: "",
        image: "",
    });

    // Handle change in form inputs
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewProduct((prevProduct) => ({
            ...prevProduct,
            [name]: value,
        }));
    };

    // Handle submit new product
    const handleAddProduct = (e) => {
        e.preventDefault();
        setListings([...listings, newProduct]);
        setNewProduct({ title: "", category: "Books", price: 0, description: "", image: "" });
        setShowForm(false); // Hide the form after submission
    };

    const filteredListings = listings.filter((listing) => {
        return (
            (selectedCategory === "All" || listing.category === selectedCategory) &&
            listing.price >= minPrice &&
            listing.price <= maxPrice
        );
    });

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 p-4 md:p-8">
            {/* Header */}
            <h1 className="text-3xl md:text-5xl font-bold mb-8 text-center text-white tracking-tight">
                <span className="text-purple-500">Campus</span> <span className="text-gray-300">Marketplace</span> <span className="text-xl">🛍️</span>
            </h1>

            {/* Add Product Button */}
            <div className="text-center mb-6">
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-purple-500 text-white py-2 px-6 rounded-lg hover:bg-purple-600 transition-all duration-200"
                >
                    Add Product for Sale
                </button>
            </div>

            {/* Product Add Form */}
            {showForm && (
                <div className="bg-gray-800 p-6 rounded-xl mb-6">
                    <h2 className="text-xl text-white mb-4">Add New Product</h2>
                    <form onSubmit={handleAddProduct} className="space-y-4">
                        <input
                            type="text"
                            name="title"
                            value={newProduct.title}
                            onChange={handleInputChange}
                            placeholder="Product Title"
                            className="bg-gray-700 text-gray-200 p-3 rounded-md w-full"
                        />
                        <input
                            type="number"
                            name="price"
                            value={newProduct.price}
                            onChange={handleInputChange}
                            placeholder="Price"
                            className="bg-gray-700 text-gray-200 p-3 rounded-md w-full"
                        />
                        <textarea
                            name="description"
                            value={newProduct.description}
                            onChange={handleInputChange}
                            placeholder="Description"
                            className="bg-gray-700 text-gray-200 p-3 rounded-md w-full"
                        />
                        <input
                            type="text"
                            name="image"
                            value={newProduct.image}
                            onChange={handleInputChange}
                            placeholder="Image URL"
                            className="bg-gray-700 text-gray-200 p-3 rounded-md w-full"
                        />
                        <select
                            name="category"
                            value={newProduct.category}
                            onChange={handleInputChange}
                            className="bg-gray-700 text-gray-200 p-3 rounded-md w-full"
                        >
                            {categories.map((category, idx) => (
                                <option key={idx} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>

                        <button
                            type="submit"
                            className="bg-purple-500 text-white py-2 px-6 rounded-lg hover:bg-purple-600 transition-all duration-200 w-full"
                        >
                            Add Product
                        </button>
                    </form>
                </div>
            )}

            {/* Filters Section */}
            <div className="flex gap-6 mb-6">
                {/* Categories Filter */}
                <div className="flex flex-col">
                    <label className="text-gray-400 mb-2">Category</label>
                    <select
                        className="bg-gray-800 text-gray-300 p-2 rounded-md"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="All">All</option>
                        {categories.map((category, idx) => (
                            <option key={idx} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Price Filter */}
                <div className="flex flex-col">
                    <label className="text-gray-400 mb-2">Price Range</label>
                    <div className="flex gap-2">
                        <input
                            type="number"
                            className="bg-gray-800 text-gray-300 p-2 rounded-md w-24"
                            placeholder="Min"
                            value={minPrice}
                            onChange={(e) => setMinPrice(Number(e.target.value))}
                        />
                        <input
                            type="number"
                            className="bg-gray-800 text-gray-300 p-2 rounded-md w-24"
                            placeholder="Max"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(Number(e.target.value))}
                        />
                    </div>
                </div>
            </div>

            {/* Listings Section */}
            <div className="flex flex-wrap -mx-3">
                {filteredListings.map((listing, idx) => (
                    <div
                        key={idx}
                        className="w-full sm:w-1/2 px-3 mb-6" // ✅ 2 boxes per row always
                    >
                        <Card className="bg-gray-800 shadow-md border border-gray-700 hover:shadow-lg hover:border-purple-600 transition-all duration-200 rounded-xl h-full flex flex-col">
                            <CardContent className="p-4 flex flex-col h-full">
                                <div className="aspect-[5/3] mb-3 overflow-hidden rounded-md">
                                    <img
                                        src={listing.image}
                                        alt={listing.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h2 className="text-lg font-semibold text-purple-400">{listing.title}</h2>
                                <p className="text-xs text-gray-400">{listing.category}</p>
                                <p className="text-sm text-gray-300 line-clamp-2">{listing.description}</p>

                                <div className="mt-auto">
                                    <p className="text-md font-bold text-purple-500 mt-2">₹{listing.price}</p>
                                    <button className="mt-3 bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition-all duration-200 w-full">
                                        Contact Seller
                                    </button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                ))}
            </div>
        </div>
    );
}
