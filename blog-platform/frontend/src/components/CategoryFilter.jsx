const DEFAULT_CATEGORIES = [
  'All',
  'Web Development',
  'Security',
  'CSS',
  'Backend',
  'Database',
  'General',
];

const CategoryFilter = ({ selected, onChange, categories = DEFAULT_CATEGORIES }) => {
  return (
    <div className="category-filter">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`category-pill ${selected === cat ? 'active' : ''}`}
          onClick={() => onChange(cat)}
          type="button"
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
