export default function Loader({ fullScreen = false }) {
  return (
    <div className="loader" style={fullScreen ? { minHeight: '100vh', alignItems: 'center' } : undefined}>
      <div className="spinner" aria-label="Loading" />
    </div>
  );
}
