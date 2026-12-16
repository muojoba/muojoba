export function NotFound() {
    return(
        <>
        <div className="404-text-container" style={{ textAlign: 'center', backgroundImage: 'linear-gradient(to right, #f7f8f3, #e0e0e0)', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', alignItems: 'center' }}>404 - Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        </div>
        </>
    )
}

export default NotFound;