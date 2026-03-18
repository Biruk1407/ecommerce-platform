const EditProductPage = () => {
  return (
    <div>
      <h1>Edit Product</h1>
      <form>
        <input type="text" placeholder="Name" />
        <input type="number" placeholder="Price" />
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default EditProductPage;