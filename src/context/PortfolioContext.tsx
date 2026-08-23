import React, { createContext, useContext } from 'react';
import { PortfolioData } from '../types/portfolio';
import { portfolioData } from '../data/defaultPortfolio';

interface PortfolioContextType {
  data: PortfolioData;
}

const PortfolioContext = createContext<PortfolioContextType>({
  data: portfolioData,
});

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <PortfolioContext.Provider value={{ data: portfolioData }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = (): PortfolioContextType => {
  return useContext(PortfolioContext);
};
