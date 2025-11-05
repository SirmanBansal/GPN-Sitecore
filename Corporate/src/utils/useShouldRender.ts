import { useSitecoreContext } from '@sitecore-jss/sitecore-jss-nextjs';

export function useShouldRender() {
  const { sitecoreContext } = useSitecoreContext();
  const isEditing = sitecoreContext?.pageState === 'edit';

  return (value: unknown) => isEditing || !!value;
}
