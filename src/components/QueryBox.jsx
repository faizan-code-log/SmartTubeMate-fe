import React, { useState } from 'react';
import './css/ChatLayout.css';
import newsIcon from '../assets/news-icon.svg';
import submitIcon from '../assets/upload-icon.svg';
import Header from './Header';

const QueryBox = ({setShowHeader}) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim() !== '') {
        console.log('User Query:', query);
        setShowHeader(false);
        // Call your chatbot API or logic here with the query
        setQuery(''); // Clear the input after submitting
        }
    };
    
    return (
        <div className="query-box">
            <img
                src= {newsIcon}
                alt="newsIcon"
                className="news-icon"
            />
            <form onSubmit={handleSubmit} className="query-form">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Message News Chatbot..."
                    className="query-input"
                />
                <img 
                    type="submit" 
                    src= {submitIcon}
                    alt="submit button"
                    className="submit-icon"
                />
            </form>
        </div>
    );
};

export default QueryBox;