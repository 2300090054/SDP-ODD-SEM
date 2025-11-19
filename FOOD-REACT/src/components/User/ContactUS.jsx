import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ContactUs = () => {
  const [content, setContent] = useState('<p>Loading...</p>');

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/pages/title/Contact Us`)
      .then(res => {
        setContent(res.data.content || '<p>No content available</p>');
      })
      .catch(err => {
        console.error(err);
        setContent('<p>Failed to load content</p>');
      });
  }, []);

  return (
    <div className="container mt-5">
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  );
};

export default ContactUs;