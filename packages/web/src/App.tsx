import { Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { SettingsPage } from './pages/SettingsPage';
import { ScorekeeperSetupPage } from './pages/ScorekeeperSetupPage';
import { ScorekeeperHandPage } from './pages/ScorekeeperHandPage';
import { OnlineHomePage } from './pages/OnlineHomePage';
import { OnlineLobbyPage } from './pages/OnlineLobbyPage';
import { OnlineGamePage } from './pages/OnlineGamePage';
import { LocalPlayPage } from './pages/LocalPlayPage';
import { SuitLabelSheet } from './pages/SuitLabelSheet';

/** Top-level router for the app. Routes:
 * `/` HomePage, `/scorekeeper/*` Scorekeeper flows, `/online/*` Online flows. */
export function App(): JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/scorekeeper/setup" element={<ScorekeeperSetupPage />} />
      <Route path="/scorekeeper/hand" element={<ScorekeeperHandPage />} />
      <Route path="/online" element={<OnlineHomePage />} />
      <Route path="/online/lobby" element={<OnlineLobbyPage />} />
      <Route path="/online/game" element={<OnlineGamePage />} />
      <Route path="/play" element={<LocalPlayPage />} />
      <Route path="/suit-labels" element={<SuitLabelSheet />} />
    </Routes>
  );
}
