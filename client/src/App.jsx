import { useEffect, useState } from 'react'

function App() {
    const [status, setStatus] = useState('checking...')

    useEffect(() => {
        fetch('http://localhost:5000/api/health')
            .then((res) => res.json())
            .then((data) => setStatus(data.status))
            .catch(() => setStatus('server unreachable'))
    }, [])

    return (
        <div>
            <h1>Whetstone</h1>
            <p>Server status: {status}</p>
        </div>
    )
}

export default App