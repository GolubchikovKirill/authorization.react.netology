import { memo } from 'react';
import type { ComponentType } from 'react';
import AccessDenied from '../components/AccessDenied';
import type { CurrentUser } from '../types';

export interface WithAuthorizationProps {
  currentUser?: CurrentUser | null;
}

function getDisplayName<P>(component: ComponentType<P>): string {
  return component.displayName || component.name || 'Component';
}

/** HOC, показывающий компонент только пользователям с разрешённой ролью, иначе — AccessDenied */
function withAuthorization<P extends WithAuthorizationProps>(
  WrappedComponent: ComponentType<P>,
  allowedRoles: string[],
) {
  function ComponentWithAuthorization(props: P) {
    const hasAccess = Boolean(props.currentUser?.roles.some((role) => allowedRoles.includes(role)));

    if (!hasAccess) {
      return <AccessDenied />;
    }

    return <WrappedComponent {...props} />;
  }

  const Memoized = memo(ComponentWithAuthorization);
  Memoized.displayName = `withAuthorization(${getDisplayName(WrappedComponent)})`;

  return Memoized;
}

export default withAuthorization;
