import React from 'react';
import Header from './components/Header';
import './styles/main.css';

function App() {
    return (
        <div className="App">
            <Header />
            <main>
                <h1>Welcome to My Website</h1>
                <p>This is the main content area.</p>
            </main>
        </div>
    );
}

export default App;