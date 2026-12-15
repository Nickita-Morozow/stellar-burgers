import { AppHeaderUI } from '@ui';
import { useMatch } from 'react-router-dom';

import { useSelector } from '../../services/store';

export const AppHeader = (): React.JSX.Element => {
  const userName = useSelector((state) => state.user.user?.name);

  const isIngredientPage = Boolean(useMatch('/ingredients/:id'));

  return <AppHeaderUI userName={userName} isIngredientPage={isIngredientPage} />;
};
