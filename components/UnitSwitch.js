import styles from "./UnitSwitch.module.css";

export const UnitSwitch = ({ onClick, unitSystem }) => {
	return (
		<div className={styles.wrapper}>
			<p
				className={`${styles.switch} ${
					unitSystem === "metric" ? styles.active : styles.inactive
				}`}
				onClick={onClick}
				onKeyDown={(e) => e.key === "Enter" && onClick()}
			>
				Metric System
			</p>
			<p
				className={`${styles.switch} ${
					unitSystem === "metric" ? styles.inactive : styles.active
				}`}
				onClick={onClick}
				onKeyDown={(e) => e.key === "Enter" && onClick()}
			>
				Imperial System
			</p>
		</div>
	);
};
