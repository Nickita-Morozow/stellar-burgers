import { ProfileMenu, OrdersList } from '@components';
import { clsx } from 'clsx';

import type { ProfileOrdersUIProps } from './type';

import styles from './profile-orders.module.css';

export const ProfileOrdersUI = ({
  orders,
  errorText,
}: ProfileOrdersUIProps): React.JSX.Element => (
  <main className={styles.main}>
    <div className={clsx('mt-30', 'mr-15', styles.menu)}>
      <ProfileMenu />
    </div>
    <div className={clsx('mt-10', styles.orders)}>
      {errorText && (
        <p
          role="alert"
          className="text text_type_main-default text_color_error mt-4 mb-4"
        >
          {errorText}
        </p>
      )}
      <OrdersList orders={orders} />
    </div>
  </main>
);
