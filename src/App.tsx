import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RecoilRoot } from 'recoil';
import { DataComponent } from './DataComponent';

const queryClient = new QueryClient();

const App: React.FC = () => {
  return (
      <RecoilRoot>
        <QueryClientProvider client={queryClient}>
          <DataComponent />
        </QueryClientProvider>
      </RecoilRoot>
  );
};

export default App;