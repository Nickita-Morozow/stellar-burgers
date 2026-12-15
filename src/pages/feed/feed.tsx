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
  }, [dispatch]);

  const handleGetFeeds = (): void => {
    if (isLoading) return;

    void dispatch(getFeed());
  };

  if (isLoading && !orders.length) {
    return <Preloader />;
  }

  return (
    <FeedUI
      orders={orders}
      handleGetFeeds={handleGetFeeds}
      errorText={error ? (error.message ?? 'Не удалось загрузить заказы') : undefined}
    />
  );
};
