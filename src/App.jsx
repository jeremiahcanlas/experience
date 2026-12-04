import { lazy, Suspense, useState } from "react";
import { HashRouter, Route, Routes } from "react-router";
import { domAnimation, LazyMotion, MotionConfig } from "motion/react";

import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Main from "./components/Main";
import ScrollToTop from "./components/ScrollToTop";

// The landing page ships in the main bundle; the other pages are downloaded
// the first time they're visited.
const Price = lazy(() => import("./components/Price"));
const Payment = lazy(() => import("./components/Payment"));
const NotFound = lazy(() => import("./components/NotFound"));

import useMediaQuery from "./hooks/useMediaQuery";
import tokens from "./styles/tokens.module.scss";
import { ROUTE } from "./utils/routes";
import { SECTION } from "./utils/sections";

// below the lg breakpoint the reviews stack in a single column
const MOBILE_QUERY = `(width < ${tokens.screenLgMin})`;
// the plan pre-selected at checkout when none was chosen on the price page
const DEFAULT_PLAN_ID = "advanced";

function App() {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  // the section currently in view, reported by each page
  const [section, setSection] = useState(SECTION.none);
  const [planId, setPlanId] = useState(DEFAULT_PLAN_ID);

  return (
    <MotionConfig reducedMotion="user">
      {/* loads only the animation features the site uses; strict makes any
          full `motion.*` component throw, so use `m.*` from "motion/react-m" */}
      <LazyMotion features={domAnimation} strict>
        <div className="app">
          <HashRouter>
            <Nav section={section} />
            <ScrollToTop />
            <main>
              {/* holds the footer below the fold while a page downloads */}
              <Suspense fallback={<div className="page-loading" />}>
                <Routes>
                  <Route
                    path={ROUTE.home}
                    element={
                      <Main
                        section={section}
                        onSection={setSection}
                        isMobile={isMobile}
                      />
                    }
                  />
                  <Route
                    path={ROUTE.price}
                    element={
                      <Price onSection={setSection} onSelectPlan={setPlanId} />
                    }
                  />
                  <Route
                    path={ROUTE.checkout}
                    element={
                      <Payment
                        planId={planId}
                        onSection={setSection}
                        onSelectPlan={setPlanId}
                      />
                    }
                  />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </HashRouter>
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}

export default App;
