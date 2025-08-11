import React from "react";
import {
  Button,
  Link as MuiLink,
  Stack,
  Tooltip,
  Typography,
  styled,
} from "@mui/material";
import bristlemouthLogo from "src/assets/bristlemouth-logo.png";
import SensorSelector from "./SensorSelector";
import DataTable from "./DataTable";
import { useSelector } from "react-redux";
import {
  sensorDataSelector,
  spottersListSelector,
  spottersRequest,
} from "src/store/spotters/spottersSlice";
import { useAppDispatch } from "src/store/hooks";
import { useNavigate, Routes, Route, Link as RouterLink } from "react-router-dom";
import MapIcon from "@mui/icons-material/Map";
import { settingsSelector } from "src/store/settings/settingsSlice";
import { Location, SensorData } from "src/helpers/types";
import Ds18b20Demo from "./Ds18b20Demo.tsx";

const Logo = styled("img")(({ theme }) => ({
  borderRadius: theme.spacing(1),
  height: "2.5rem",
  width: "2.5rem",
}));

const StackContainer = styled(Stack)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  height: "100vh",
}));

const RoundedButton = styled(Button)(() => ({
  textTransform: "none",
  borderRadius: "50px",
}));

function findLastSensorPosition(data: SensorData[]): Location | null {
  if (data.length === 0) return null;
  const latest = data.reduce((max, curr) =>
    max.timestamp < curr.timestamp ? curr : max
  );
  return {
    latitude: latest.latitude,
    longitude: latest.longitude,
  };
}

export default function Sensors() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { sofarApiToken } = useSelector(settingsSelector);
  const spottersList = useSelector(spottersListSelector);
  const sensorData = useSelector(sensorDataSelector);

  const latestSpotterPosition = findLastSensorPosition(sensorData);

  React.useEffect(() => {
    async function getSpotters() {
      if (sofarApiToken && spottersList.length === 0) {
        const result = await dispatch(
          spottersRequest({ token: sofarApiToken })
        );
        if (result.meta.requestStatus === "fulfilled") return;
        navigate("/");
      }
    }
    getSpotters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <StackContainer>
      {/* Top bar */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        padding="1rem 1rem 0.5rem 1rem"
      >
        <Stack direction="row" alignItems="center" gap="1rem">
          <MuiLink href="/">
            <Logo src={bristlemouthLogo} alt="Bristlemouth logo" />
          </MuiLink>
          <Typography variant="h4">Bristlemouth Explorer</Typography>
        </Stack>

        <Tooltip
          title={
            latestSpotterPosition === null
              ? "No spotter information"
              : "Last known position"
          }
        >
          <span>
            <MuiLink
              href={
                latestSpotterPosition
                  ? `http://www.google.com/maps/place/${latestSpotterPosition.latitude},${latestSpotterPosition.longitude}`
                  : undefined
              }
              target="_blank"
              rel="noopener noreferrer"
              underline="none"
            >
              <RoundedButton
                disabled={latestSpotterPosition === null}
                variant="outlined"
                startIcon={<MapIcon />}
              >
                <Typography variant="inherit" color="black">
                  View on map
                </Typography>
              </RoundedButton>
            </MuiLink>
          </span>
        </Tooltip>

      </Stack>

      {/* Navigation */}
      <Stack direction="row" spacing={2} padding="0.5rem 1rem">
        <Button
          variant="outlined"
          component={RouterLink}
          to=""
        >
          Sensors
        </Button>
        <Button
          variant="outlined"
          component={RouterLink}
          to="ds18b20-demo"
        >
          DS18B20 Demo
        </Button>
      </Stack>

      {/* Main content area */}
      <Routes>
        <Route
          path="/"
          element={
            <Stack direction="row" height="calc(100vh - 8rem)">
              <SensorSelector />
              <DataTable />
            </Stack>
          }
        />
        <Route path="ds18b20-demo" element={<Ds18b20Demo />} />
      </Routes>
    </StackContainer>
  );
}
