import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { useEffect } from 'react';

import { getFeed } from '../../services/feedSlice';
import { useDispatch, useSelector } from '../../services/store';

export const Feed = (): React.JSX.Element => {
  const dispatch = useDispatch();

  const { orders, isLoading, error } = useSelector((state) => state.feed);

  useEffect(() => {
    void dispatch(getFeed());

    const intervalId = window.setInterval(() => {
      void dispatch(getFeed());
    }, 30000);

    return (): void => {
      window.clearInterval(intervalId);
    };
  }, [dispatch]);

  const handleGetFeeds = (): void => {
    if (isLoading) return;

    void dispatch(getFeed());
  };

  if (isLoading && !orders.length) {
    return <Preloader />;
  }

  return (
    <>
      {error && (
        <p className="text text_type_main-default text_color_error">
          {error.message ?? 'Не удалось загрузить заказы'}
        </p>
      )}

      <FeedUI orders={orders} handleGetFeeds={handleGetFeeds} />
    </>
  );
};
