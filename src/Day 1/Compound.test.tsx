import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SelectableGroup from './Compound';

describe('SelectableGroup Compound Component', () => {
  const mockData = [
    { id: '1', title: 'Item 1', description: 'Desc 1' },
    { id: '2', title: 'Item 2', description: 'Desc 2' },
  ];

  it('renders all children items correctly', () => {
    render(
      <SelectableGroup>
        {mockData.map((item) => (
          <SelectableGroup.Item key={item.id} {...item} />
        ))}
      </SelectableGroup>
    );

    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
    expect(screen.getByText('Desc 1')).toBeInTheDocument();
    expect(screen.getByText('Desc 2')).toBeInTheDocument();
  });

  it('sets the initial selected item via defaultValue', () => {
    render(
      <SelectableGroup defaultValue="1">
        <SelectableGroup.Item id="1" title="Item 1" description="Desc 1" />
        <SelectableGroup.Item id="2" title="Item 2" description="Desc 2" />
      </SelectableGroup>
    );
    
    // Find the Paper element (container) by its aria-selected attribute
    const item1 = screen.getByText('Item 1').closest('[aria-selected]');
    const item2 = screen.getByText('Item 2').closest('[aria-selected]');

    expect(item1).toHaveAttribute('aria-selected', 'true');
    expect(item2).toHaveAttribute('aria-selected', 'false');
  });

  it('changes the selected item when a different item is clicked', () => {
    render(
      <SelectableGroup defaultValue="1">
        <SelectableGroup.Item id="1" title="Item 1" description="Desc 1" />
        <SelectableGroup.Item id="2" title="Item 2" description="Desc 2" />
      </SelectableGroup>
    );

    const item2Container = screen.getByText('Item 2').closest('[aria-selected]');
    
    // Click the second item
    fireEvent.click(screen.getByText('Item 2'));

    // Verify selection swapped
    expect(item2Container).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Item 1').closest('[aria-selected]')).toHaveAttribute('aria-selected', 'false');
  });

  it('throws an error if SelectableItem is used outside of SelectableGroup', () => {
    // Silence console.error for this specific test as we expect an error
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(<SelectableGroup.Item id="test" title="Error" description="Should fail" />);
    }).toThrow("SelectableItem must be used within a SelectableGroup");

    spy.mockRestore();
  });
});