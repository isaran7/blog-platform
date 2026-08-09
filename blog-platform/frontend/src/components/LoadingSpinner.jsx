const LoadingSpinner = ({ label = 'Loading...' }) => {
  return (
    <div className="loading-spinner-wrap">
      <div className="loading-spinner" />
      <p>{label}</p>
    </div>
  );
};

export default LoadingSpinner;
