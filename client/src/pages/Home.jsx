import { useState, useEffect } from 'react';
import { getHealth } from '../api/health';

const STATUS_LABELS = {
  checking: 'Checking..',
  online: 'Server Online....',
  unreachable: 'Server Unreachable..',
};

function Home() {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    const controller = new AbortController();

    async function checkHealth() {
      try {
        await getHealth(controller.signal);
        setStatus('online');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setStatus('unreachable');
        console.error(err.message);
      }
    }

    checkHealth();
    return () => controller.abort();
  }, []);

  return (
    <>
      <h1>Career Pilot</h1>
      <p>A website for all your career path guide.</p>
      <p>{STATUS_LABELS[status]}</p>
    </>
  );
}

export default Home;