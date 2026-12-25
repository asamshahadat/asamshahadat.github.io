// "Loading" or "could not load, try again" for one data file; nothing once it is ready
const LoadState = ({ status, retry, what }) => {
  if (status === 'loading') {
    return <p className="load-state" role="status">Loading {what}...</p>;
  }
  if (status === 'error') {
    return (
      <div className="load-state" role="alert">
        <p>The {what} could not be loaded right now.</p>
        <button type="button" className="btn" onClick={retry}>Try again</button>
      </div>
    );
  }
  return null;
};

export default LoadState;
