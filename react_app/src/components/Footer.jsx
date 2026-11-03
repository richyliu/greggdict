import React from 'react';

import { version } from '../settings';
import ThemeSelector from './ThemeSelector';

const Footer = () => (
  <div className="mt-8 mb-6 sm:mt-12 sm:mb-8 text-center text-muted">
    <a href="https://github.com/richyliu/greggdict/releases">
      {version}
    </a>{' '}
    | &copy; Richard Liu {new Date().getFullYear()}
    <ThemeSelector />
  </div>
);

export default Footer;
