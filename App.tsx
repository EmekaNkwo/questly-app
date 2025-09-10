import { useEffect } from "react";
import TabNavigator from "./navigation/TabNavigator";
import {
  registerForPushNotifications,
  scheduleDailyReminder,
} from "./utils/notifications";

export default function App() {
  useEffect(() => {
    (async () => {
      await registerForPushNotifications();
      await scheduleDailyReminder();
    })();
  }, []);

  return <TabNavigator />;
}
