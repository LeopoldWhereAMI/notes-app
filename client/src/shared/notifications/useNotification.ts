import { useEffect, useState } from 'react';

export default function useNotification() {
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);
    }, 3500);

    return () => clearTimeout(timer);
  }, [notification]);

  return { notification, setNotification };
}
