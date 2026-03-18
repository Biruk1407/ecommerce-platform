const AddProductPage = () => {
  return (
    <div>
      <h1>Add Product</h1>
      <form>
        <input type="text" placeholder="Name" />
        <input type="number" placeholder="Price" />
        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddProductPage;