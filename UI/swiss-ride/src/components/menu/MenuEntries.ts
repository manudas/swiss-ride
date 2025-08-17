import { MenuOptionInteface } from "./ManuUtils";
import MailIcon from "@mui/icons-material/Mail";
import Cancel from "@mui/icons-material/Cancel";
import ArrowBack from "@mui/icons-material/ArrowBack";

export const firstMenu: Array<MenuOptionInteface> = [
  {
    translationKey: "Get in touch",
    translatedRoute: "Get in touch",
    menuIcon: MailIcon,
  },
  {
    translationKey: "Cancel a trip",
    translatedRoute: "Cancel a trip",
    menuIcon: Cancel,
  },
  {
    translationKey: "Check past bookings",
    translatedRoute: "Check past bookings",
    menuIcon: ArrowBack,
  },
];
