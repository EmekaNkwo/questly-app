import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

export async function registerForPushNotifications() {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== "granted") return;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("daily", {
      name: "Daily Quests",
      importance: Notifications.AndroidImportance.HIGH,
      sound: "default",
    });
  }
}

export async function scheduleDailyReminder() {
  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Your Quest is Ready 🎯",
      body: "Tap to start today's adventure!",
    },
    trigger: {
      hour: 9, // 9AM local time
      minute: 0,
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
    },
  });
}
