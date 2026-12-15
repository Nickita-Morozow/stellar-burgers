import type { TConstructorState, TOrder } from '@utils-types';

export type BurgerConstructorUIProps = {
  errorText?: string;
  constructorItems: TConstructorState;
  orderRequest: boolean;
  price: number;
  orderModalData: TOrder | null;
  onOrderClick: () => void;
  closeOrderModal: () => void;
};
