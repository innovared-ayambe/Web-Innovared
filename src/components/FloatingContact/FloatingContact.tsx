import contactIcon from '../../assets/whatsapp.svg';
import styles from './FloatingContact.module.css';

export function FloatingContact() {
  return (
    <a className={styles.button} href="https://wa.me/0988770026" target="_blank" rel="noopener noreferrer" aria-label="¿Necesitas asesoría?">
      <span className={styles.tooltip} role="tooltip">
        ¿Necesitas asesoría?
      </span>
      <img className={styles.icon} src={contactIcon} alt="" />
    </a>
  );
}
