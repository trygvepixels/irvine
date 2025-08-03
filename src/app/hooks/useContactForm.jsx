'use client';

import { useState } from 'react';

export function useContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const sendMessage = async (formData) => {
    setLoading(true);
    setSuccess(false);
    setError('');

    try {
      const res = await fetch(
        'https://hook.eu2.make.com/fptd2h9yz38gqqjuayy2k6wuv75e75y6',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      );

      if (!res.ok) {
        throw new Error('Failed to send message.');
      }

      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return { sendMessage, loading, success, error };
}
