import { Button, Divider, Menu, MenuItem, ToggleButton, ToggleButtonGroup, useColorScheme, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from "@mui/material";
import { DarkModeOutlined, LightModeOutlined, LogoutOutlined, SettingsOutlined } from "@mui/icons-material";
import { use, useState } from "react";
import { useTranslation } from "react-i18next";
import type { AppLanguageType } from "@/types";
import { changeLanguage } from "i18next";
import { logout } from "@/features/auth/services/auth.services";
import { useNavigate } from "react-router";
import "./SettingDropdown.css";
import { UserContext } from "../../contexts/userContext/userContext";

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
    setUser(null)
    navigate("/login");
  };

  return (
    <div className="setting">
      <Button variant="outlined" className={`dropdown-btn ${open ? "active" : ""}`} onClick={handleClick} aria-controls={open ? "settings-menu" : undefined} aria-haspopup="true" aria-expanded={open ? "true" : undefined}>
        <SettingsOutlined />
      </Button>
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
      >
        <div className="dropdown-item">
          <span className="dropdown-item-label">{t("layout.header.mode")}</span>
          <ToggleButtonGroup
            exclusive
            fullWidth
            size="small"
            value={mode}
            onChange={(_, value) => {
              if (value !== null) setMode(value);
            }}
            className="mode-toggle"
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
        </div>
        <Divider orientation="horizontal" className="dropdown-divider" />
        <div className="dropdown-item">
          <span className="dropdown-item-label">{t("layout.header.language")}</span>
          <ToggleButtonGroup
            exclusive
            fullWidth
            size="small"
            value={i18n.resolvedLanguage}
            onChange={(_, value: AppLanguageType | null) => {
              if (!value) return;
              changeLanguage(value);
            }}
            className="mode-toggle"
          >
            <ToggleButton value="en">EN</ToggleButton>
            <ToggleButton value="fa">FA</ToggleButton>
          </ToggleButtonGroup>
        </div>
        <Divider orientation="horizontal" className="dropdown-divider" />
        <MenuItem onClick={() => setLogoutDialogOpen(true)} className="menu-item">
          <LogoutOutlined />
          {t("layout.header.exit")}
        </MenuItem>
      </Menu>
      <Dialog open={logoutDialogOpen} onClose={() => setLogoutDialogOpen(false)} maxWidth="xs" fullWidth className="logout-dialog">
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
    </div>
  );
}

export default SettingDropdown;
