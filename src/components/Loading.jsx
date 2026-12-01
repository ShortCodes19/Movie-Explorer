const Loading = ({ isLoading }) => {
  if (!isLoading) return null;
  return <div className="loading-box"><span className="loader" /> Finding great movies…</div>;
};

export default Loading;
