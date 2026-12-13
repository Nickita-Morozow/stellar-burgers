import { Preloader, OrderInfoUI } from '@ui';
import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';

import { getOrderDetails } from '../../services/orderDetailsSlice';
import { useDispatch, useSelector } from '../../services/store';

import type { TIngredient } from '@utils-types';

export const OrderInfo = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { number } = useParams<{ number: string }>();
  const orderNumber = Number(number);

  const { orderData, isLoading, error } = useSelector((state) => state.orderDetails);

  const ingredients = useSelector((state) => state.ingredients.ingredients);

  const ingredientsError = useSelector((state) => state.ingredients.error);

  const isValidNumber = Number.isSafeInteger(orderNumber) && orderNumber > 0;

  useEffect(() => {
    if (isValidNumber) {
      void dispatch(getOrderDetails(orderNumber));
    }
  }, [dispatch, orderNumber, isValidNumber]);

  const orderInfo = useMemo(() => {
    if (!orderData || orderData.number !== orderNumber || !ingredients.length) {
      return null;
    }

    const date = new Date(orderData.createdAt);

    type TIngredientsWithCount = Record<string, TIngredient & { count: number }>;

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);

          if (ingredient) {
            acc[item] = {
              ...ingredient,
              count: 1,
            };
          }
        } else {
          acc[item].count++;
        }

        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date,
      total,
    };
  }, [orderData, ingredients, orderNumber]);

  if (!isValidNumber) {
    return (
      <p className="text text_type_main-default text_color_error">
        Некорректный номер заказа
      </p>
    );
  }

  if (error || ingredientsError) {
    return (
      <p className="text text_type_main-default text_color_error">
        {error?.message ??
          ingredientsError?.message ??
          'Не удалось загрузить информацию о заказе'}
      </p>
    );
  }

  if (isLoading || !orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} />;
};
