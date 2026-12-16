import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export type Reminder = { id: string; label: string; hour: number; minute: number; on: boolean };

export const DEFAULT_REMINDERS: Reminder[] = [
  { id: 'am', label: 'Morning brush (2 min, fluoride toothpaste)', hour: 8, minute: 0, on: true },
  { id: 'pm', label: 'Bedtime brush', hour: 21, minute: 30, on: true },
  { id: 'floss', label: 'Clean between teeth', hour: 21, minute: 35, on: false },
  { id: 'log', label: 'Log how your gums feel', hour: 20, minute: 0, on: false },
];

export const remindersSupported = Platform.OS !== 'web';

if (remindersSupported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false,
    }),
  });
}

// Re-schedules all enabled reminders as daily local notifications.
export async function syncReminders(list: Reminder[], labels: Record<string, string>, title: string): Promise<'ok' | 'denied' | 'unsupported'> {
  if (!remindersSupported) return 'unsupported';
  const perm = await Notifications.requestPermissionsAsync();
  if (!perm.granted) return 'denied';
  await Notifications.cancelAllScheduledNotificationsAsync();
  for (const r of list.filter((x) => x.on)) {
    await Notifications.scheduleNotificationAsync({
      content: { title, body: labels[r.id] ?? r.label },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: r.hour, minute: r.minute },
    });
  }
  return 'ok';
}
