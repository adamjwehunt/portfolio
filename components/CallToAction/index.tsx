import classNames from 'classnames';

import { shareTechMono } from '@/constants/fonts';
import { content } from '@/content';

import styles from './callToAction.module.css';

export const CallToAction = () => {
	const {
		page: {
			home: { callToAction1, studioLink, studioLinkText, studioText },
		},
	} = content;

	return (
		<div className={classNames(styles.wrapper, shareTechMono.className)}>
			<p className={styles.callToAction}>{callToAction1}</p>
			<p className={styles.studio}>
				{studioText}{' '}
				<a className={styles.studioLink} href={studioLink}>
					{studioLinkText}
				</a>
			</p>
		</div>
	);
};
