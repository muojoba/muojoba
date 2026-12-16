import MatrixRain from './cmtrx.js';
export function NotFound() {
    return(
        <>
        <div className="404-text-container" style={{ textAlign: 'center', backgroundColor: 'transparent', padding: '2rem'}}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', alignItems: 'center' }}>404 - Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        </div>
        <MatrixRain />
        </>
    )
}

export default NotFound;