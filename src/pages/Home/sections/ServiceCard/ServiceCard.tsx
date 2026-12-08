import type { ReactNode } from 'react';
import styles from './ServiceCard.module.css';

export interface ServiceCardProps {
  id: string;
  title: string;
  description: ReactNode;
  icon: ReactNode;
  benefits: string[];
}

export function ServiceCard({ id, title, description, icon, benefits }: ServiceCardProps) {
  return (
    <article className={styles.card} id={id}>
      <div className={styles.iconBox} aria-hidden="true">{icon}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <ul className={styles.benefits}>
        {benefits.map((benefit) => (
          <li className={styles.benefit} key={benefit}>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="m4 10.5 4 4 8-8" />
            </svg>
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
