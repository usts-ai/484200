import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('framer-motion', () => {
  const React = require('react');

  const MockMotion = React.forwardRef(
    ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>, ref: React.Ref<HTMLElement>) => {
      const filteredProps = { ...props };
      [
        'initial',
        'animate',
        'exit',
        'transition',
        'whileHover',
        'whileTap',
        'whileInView',
        'viewport',
        'variants',
        'style',
      ].forEach((key) => delete filteredProps[key]);
      return React.createElement('div', { ...filteredProps, ref }, children);
    }
  );

  return {
    motion: new Proxy(
      {},
      {
        get: () => MockMotion,
      }
    ),
    AnimatePresence: ({ children }: React.PropsWithChildren) => <>{children}</>,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => ({ get: () => 0 }),
    useInView: () => true,
  };
});

test('affiche le titre VitalMarket', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/Vital/i);
  expect(titleElements.length).toBeGreaterThan(0);
});
