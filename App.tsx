
import React from 'react';
import Layout from './components/Layout';
import { DashboardType } from './types';
import MultiPlatformOverview from './Dashboards/MultiPlatformOverview';

const App: React.FC = () => {
  const [currentDashboard, setCurrentDashboard] = React.useState<DashboardType>(DashboardType.MULTI_PLATFORM_OVERVIEW);

  return (
    <Layout currentDashboard={currentDashboard} setDashboard={setCurrentDashboard}>
      <MultiPlatformOverview />
    </Layout>
  );
};

export default App;
