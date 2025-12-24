const Loading = () => {
  return (
    <div
      className="loading-container"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "1.5rem",
      }}
    >
      <div className="loading-spinner"></div>
    </div>
  );
};

export default Loading;
