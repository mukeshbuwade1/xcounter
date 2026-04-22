import {fireEvent, render, screen} from '@testing-library/react';
import App from './App';

test('renders counter and updates on button clicks', () => {
  render(<App />);

  expect(screen.getByText('Counter App')).toBeInTheDocument();
  expect(screen.getByText('Count: 0')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', {name: 'Increment'}));
  fireEvent.click(screen.getByRole('button', {name: 'Increment'}));
  fireEvent.click(screen.getByRole('button', {name: 'Increment'}));
  expect(screen.getByText('Count: 3')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', {name: 'Decrement'}));
  fireEvent.click(screen.getByRole('button', {name: 'Decrement'}));
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
