import React from 'react';
import {
  Backdrop,
  CircularProgress,
  ThemeProvider,
  styled,
} from '@mui/material';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Provider as ReduxProvider, useSelector } from 'react-redux';

import theme from './theme';
import Home from 'src/routes/Home';
import Sensors from 'src/routes/Sensors';
import Ds18b20Demo from 'src/routes/Sensors/Ds18b20Demo';

import { store } from 'src/store/configure';

import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';

import {
  sensorDataLoadingSelector,
  spottersListErrorSelector,
  spottersListLoadingSelector,
} from 'src/store/spotters/spottersSlice';

const StyledBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.drawer,
}));

function Contents(): JSX.Element {
  // Loading indicators
  const spottersLoading = useSelector(spottersListLoadingSelector);
  const sensorLoading = useSelector(sensorDataLoadingSelector);
  const backdropOpen = spottersLoading || sensorLoading;

  // Errors → toast
  const spottersError = useSelector(spottersListErrorSelector);
  React.useEffect(() => {
    if (spottersError) toast.warn(spottersError);
  }, [spottersError]);

  return (
    <>
      <ToastContainer position="top-right" autoClose={5000} theme="light" />
      <StyledBackdrop open={backdropOpen}>
        <CircularProgress color="primary" />
      </StyledBackdrop>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sensors" element={<Sensors />} />
        {/* New demo route */}
        <Route path="/sensors/ds18b20-demo" element={<Ds18b20Demo />} />
      </Routes>
    </>
  );
}

export default function App(): JSX.Element {
  return (
    <ReduxProvider store={store}>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          <Contents />
        </BrowserRouter>
      </ThemeProvider>
    </ReduxProvider>
  );
}
