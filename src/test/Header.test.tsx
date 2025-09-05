import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import Header from '@/components/Header';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => ({ pathname: '/' }),
  };
});

const renderHeader = () => {
  return render(
    <BrowserRouter>
      <Header />
    </BrowserRouter>
  );
};

describe('Header', () => {
  it('renders the logo and company name', () => {
    renderHeader();
    
    expect(screen.getByText('MON CONSEILLER CRÉDIT')).toBeInTheDocument();
    expect(screen.getByText('M')).toBeInTheDocument(); // Logo letter
  });

  it('renders navigation links', () => {
    renderHeader();
    
    expect(screen.getByText('Accueil')).toBeInTheDocument();
    expect(screen.getByText('Qui sommes-nous ?')).toBeInTheDocument();
    expect(screen.getByText('Nos services')).toBeInTheDocument();
    expect(screen.getByText('Public cible')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('renders contact button', () => {
    renderHeader();
    
    expect(screen.getByText('Contactez-nous')).toBeInTheDocument();
  });

  it('toggles mobile menu when hamburger button is clicked', () => {
    renderHeader();
    
    const menuButton = screen.getByRole('button', { name: /menu/i });
    expect(menuButton).toBeInTheDocument();
    
    // Initially mobile menu should not be visible
    expect(screen.queryByText('Accueil')).toBeInTheDocument(); // Desktop version
    
    // Click to open mobile menu
    fireEvent.click(menuButton);
    
    // Should show mobile menu items
    const mobileMenuItems = screen.getAllByText('Accueil');
    expect(mobileMenuItems).toHaveLength(2); // Desktop + Mobile
  });

  it('calls navigate when logo is clicked', () => {
    renderHeader();
    
    const logoButton = screen.getByText('MON CONSEILLER CRÉDIT');
    fireEvent.click(logoButton);
    
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  it('calls navigate when navigation links are clicked', () => {
    renderHeader();
    
    const aboutLink = screen.getByText('Qui sommes-nous ?');
    fireEvent.click(aboutLink);
    
    expect(mockNavigate).toHaveBeenCalledWith('/qui-sommes-nous');
  });
});
