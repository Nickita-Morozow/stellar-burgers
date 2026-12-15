import type { TOrder } from '@utils-types';

export type FeedUIProps = {
  errorText?: string;
  orders: TOrder[];
  handleGetFeeds: () => void;
};
