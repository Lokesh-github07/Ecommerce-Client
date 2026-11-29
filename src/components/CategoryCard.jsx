
import { Link } from "react-router-dom";

function CategoryCard({ category }) {

  return (

    <Link
      to={`/category/${category.name.toLowerCase()}`}
      className="category-card"
    >

      <div className="category-icon">
        {category.icon}
      </div>

      <h3>
        {category.name}
      </h3>

      <p>
        {category.description}
      </p>

      <span className="category-link">
        Explore Category →
      </span>

    </Link>

  );
}

export default CategoryCard;
