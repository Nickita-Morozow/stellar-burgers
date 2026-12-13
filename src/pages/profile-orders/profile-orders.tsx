import { Preloader } from '@ui';
import { ProfileOrdersUI } from '@ui-pages';
import { useEffect } from 'react';

import { getProfileOrders } from '../../services/profileOrdersSlice';
import { useDispatch, useSelector } from '../../services/store';

export const ProfileOrders = (): React.JSX.Element => {
  const dispatch = useDispatch();

  const { orders, isLoading, error } = useSelector((state) => state.profileOrders);

  useEffect(() => {
    void dispatch(getProfileOrders());

    const intervalId = window.setInterval(() => {
      void dispatch(getProfileOrders());
    }, 30000);

    return (): void => {
      window.clearInterval(intervalId);
    };
  }, [dispatch]);

  if (isLoading && !orders.length) {
    return <Preloader />;
  }

  return (
    <>
      {error && (
        <p className="text text_type_main-default text_color_error">
          {error.message ?? 'Не удалось загрузить историю заказов'}
        </p>
      )}

      <ProfileOrdersUI orders={orders} />
    </>
  );
};
