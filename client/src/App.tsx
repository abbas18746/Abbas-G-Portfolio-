import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Layout } from "@/components/layout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Experience from "@/pages/experience";
import Skills from "@/pages/skills";
import Contact from "@/pages/contact";
import Settings from "@/pages/settings";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/experience" component={Experience} />
        <Route path="/skills" component={Skills} />
        <Route path="/contact" component={Contact} />
        <Route path="/settings" component={Settings} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

import { PortfolioProvider } from "@/hooks/use-portfolio";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PortfolioProvider>
        <Toaster />
        <Router />
      </PortfolioProvider>
    </QueryClientProvider>
  );
}

export default App;