import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useColorScheme,
} from "@mui/material";
import { DarkModeOutlined, LightModeOutlined, LogoutOutlined, SettingsOutlined } from "@mui/icons-material";
import type { Theme } from "@mui/material/styles";
import { use, useState } from "react";
import { useTranslation } from "react-i18next";
import type { AppLanguageType } from "@/types";
import { changeLanguage } from "i18next";
import { logout } from "@/features/auth/services/auth.services";
import { useNavigate } from "react-router";
import { UserContext } from "../../contexts/userContext/userContext";

const toggleButtonGroupSx = (theme: Theme) => ({
  width: "100%",
  "& .MuiToggleButton-root": {
    color: theme.vars.palette.app.surfaceNeutral,
    borderColor: theme.vars.palette.app.surfaceNeutral,
    gap: 1,
  },
  "& .MuiToggleButton-root.Mui-selected": {
    color: theme.vars.palette.app.info,
    borderColor: theme.vars.palette.app.info,
    background: "none",
  },
});

function SettingDropdown() {
  const { t, i18n } = useTranslation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const navigate = useNavigate();
  const { mode, setMode } = useColorScheme();
  const { setUser } = use(UserContext);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    setLogoutDialogOpen(false);
    logout();
    setUser(null);
    navigate("/login");
  };

  return (
    <>
      <IconButton
        onClick={handleClick}
        aria-controls={open ? "settings-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        sx={(theme) => ({
          width: 40,
          height: 40,
          borderRadius: "8px",
          border: "1px solid",
          color: open ? theme.vars.palette.app.primary : theme.vars.palette.app.gray.a300,
          borderColor: open ? theme.vars.palette.app.primary : theme.vars.palette.app.gray.a300,
          ...(open && {
            backgroundColor: "#cfedfa",
            "&:hover": {
              backgroundColor: "#cfedfa",
            },
            "&:active": {
              backgroundColor: "#cfedfa",
            },
          }),
        })}
      >
        <SettingsOutlined />
      </IconButton>
      <Menu
        id="settings-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
          paper: {
            sx: {
              backgroundColor: (theme) => theme.vars.palette.app.gray.a200,
              borderRadius: "8px",
              width: 220,
              marginTop: "6px",
              padding: "0 16px",
            },
          },
        }}
      >
        <Stack spacing={0.75}>
          <Typography
            component="span"
            variant="body1"
            sx={{
              lineHeight: "150%",
              letterSpacing: "normal",
              color: (theme) => theme.vars.palette.app.gray[600],
            }}
          >
            {t("layout.header.mode")}
          </Typography>
          <ToggleButtonGroup
            exclusive
            fullWidth
            size="small"
            value={mode}
            onChange={(_, value) => {
              if (value !== null) setMode(value);
            }}
            sx={toggleButtonGroupSx}
          >
            <ToggleButton value="light">
              <LightModeOutlined />
              {t("layout.header.light")}
            </ToggleButton>
            <ToggleButton value="dark">
              <DarkModeOutlined />
              {t("layout.header.dark")}
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>
        <Divider sx={{ my: 1.5 }} />
        <Stack spacing={0.75}>
          <Typography
            component="span"
            variant="body1"
            sx={{
              lineHeight: "150%",
              letterSpacing: "normal",
              color: (theme) => theme.vars.palette.app.gray[600],
            }}
          >
            {t("layout.header.language")}
          </Typography>
          <ToggleButtonGroup
            exclusive
            fullWidth
            size="small"
            value={i18n.resolvedLanguage}
            onChange={(_, value: AppLanguageType | null) => {
              if (!value) return;
              changeLanguage(value);
            }}
            sx={toggleButtonGroupSx}
          >
            <ToggleButton value="en">EN</ToggleButton>
            <ToggleButton value="fa">FA</ToggleButton>
          </ToggleButtonGroup>
        </Stack>
        <Divider sx={{ my: 1.5 }} />
        <MenuItem onClick={() => setLogoutDialogOpen(true)} sx={{ height: 36, borderRadius: "4px", gap: 0.5 }}>
          <LogoutOutlined />
          {t("layout.header.exit")}
        </MenuItem>
      </Menu>
      <Dialog
        open={logoutDialogOpen}
        onClose={() => setLogoutDialogOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: (theme) => theme.vars.palette.app.gray.a200,
              color: (theme) => theme.vars.palette.app.gray[400],
            },
          },
        }}
      >
        <DialogTitle>{t("layout.header.logoutDialogTitle")}</DialogTitle>
        <DialogContent>
          <DialogContentText>{t("layout.header.logoutDialogText")}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setLogoutDialogOpen(false)}>{t("layout.header.cancel")}</Button>
          <Button onClick={handleLogout} color="error" variant="contained">
            {t("layout.header.logout")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default SettingDropdown;
