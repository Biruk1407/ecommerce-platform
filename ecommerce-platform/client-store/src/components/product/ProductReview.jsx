const ProductReview = ({ review }) => {
  return (
    <div className="product-review">
      <p>{review.text}</p>
      <span>{review.rating}</span>
    </div>
  );
};

export default ProductReview;