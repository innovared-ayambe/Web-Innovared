import type { ReactNode } from 'react';
import styles from './ServiceCard.module.css';

export interface ServiceCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
}

export function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <article className={styles.card}>
      {icon && <div className={styles.icon} aria-hidden="true">{icon}</div>}
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </article>
  );
}
