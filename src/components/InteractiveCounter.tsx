// src/components/InteractiveCounter.tsx
import { useState } from 'react';
import styles from './Counter.module.css';

export default function InteractiveCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className={styles.counter}>
      <p>現在のカウント: {count}</p>
      <button type="button" className={styles.button} onClick={() => setCount(count + 1)}>
        カウントを増やす
      </button>
    </div>
  );
}
