import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import HomePage from '@/pages/HomePage';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Helmet, HelmetProvider } from 'react-helmet-async';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>XL SATU FWA Smart 50 Mbps | Promo Bayar 3 Bulan Gratis 1 Bulan</title>
        <meta name="description" content="Promo XL SATU FWA Smart 50 Mbps. Bayar 3 bulan gratis 1 bulan. Setara hanya Rp180.375/bulan. Unlimited, tanpa kabel, instalasi cepat, menggunakan jaringan Ultra 5G XL SATU." />
        <meta name="keywords" content="wifi rumah, wifi tanpa kabel, wifi xlsatu, wifi 5g, internet rumah, fwa smart, wifi unlimited, wifi murah, internet cepat, wifi ultra 5g" />
      </Helmet>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
