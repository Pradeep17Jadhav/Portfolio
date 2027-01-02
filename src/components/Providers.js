'use client';

import { UIReloadConfigProvider } from 'uireload';
import { uireloadDefaults } from '../config/uireload';

/** The client side of the root layout: `uireload` itself may only be imported from a client component. */
export default function Providers({ children }) {
  return <UIReloadConfigProvider defaults={uireloadDefaults}>{children}</UIReloadConfigProvider>;
}
