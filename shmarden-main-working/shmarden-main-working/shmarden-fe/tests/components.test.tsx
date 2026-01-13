import { render, screen } from '@testing-library/react';

// Mock component that simulates loading state
function LoadingComponent({ isLoading }: { isLoading: boolean }) {
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return <div>Content loaded</div>;
}

// Mock ParcelDetails component
function ParcelDetails({ assessedValue }: { assessedValue: number }) {
  // BUG: Formats as currency string, but test checks for formatted output
  const formatted = assessedValue.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  });
  return (
    <div>
      <span data-testid="assessed-value">{formatted}</span>
    </div>
  );
}

// Mock component for list rendering
function ParcelList({ parcels }: { parcels: Array<{ id: string; address: string }> }) {
  if (parcels.length === 0) {
    return <div>No parcels found</div>;
  }
  return (
    <ul>
      {parcels.map((parcel) => (
        <li key={parcel.id} data-testid={`parcel-${parcel.id}`}>
          {parcel.address}
        </li>
      ))}
    </ul>
  );
}

describe('Components', () => {
  describe('LoadingComponent', () => {
    it('should show Loading... when loading', () => {
      render(<LoadingComponent isLoading={true} />);
      // Test expects "Loading..." with capital L
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('should show content when loaded', () => {
      render(<LoadingComponent isLoading={false} />);
      expect(screen.getByText('Content loaded')).toBeInTheDocument();
    });
  });

  describe('ParcelDetails', () => {
    it('should display formatted currency value', () => {
      render(<ParcelDetails assessedValue={150000} />);
      const value = screen.getByTestId('assessed-value');
      expect(value).toHaveTextContent('$150,000');
    });

    it('should handle large values', () => {
      render(<ParcelDetails assessedValue={1500000} />);
      const value = screen.getByTestId('assessed-value');
      expect(value).toHaveTextContent('$1,500,000');
    });
  });

  describe('ParcelList', () => {
    it('should render all parcels', () => {
      const parcels = [
        { id: '1', address: '123 Main St' },
        { id: '2', address: '456 Oak Ave' },
      ];
      render(<ParcelList parcels={parcels} />);
      
      expect(screen.getByTestId('parcel-1')).toBeInTheDocument();
      expect(screen.getByTestId('parcel-2')).toBeInTheDocument();
    });

    it('should show empty state when no parcels', () => {
      render(<ParcelList parcels={[]} />);
      expect(screen.getByText('No parcels found')).toBeInTheDocument();
    });
  });
});
