import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from '../lib/supabase';
import { NotificationItem } from '../types';

export async function runNotificationTests(): Promise<{ passed: number; failed: number; results: string[] }> {
  const results: string[] = [];
  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string) {
    if (condition) {
      passed++;
      results.push(`✓ PASS: ${testName}`);
    } else {
      failed++;
      results.push(`✗ FAIL: ${testName}`);
    }
  }

  try {
    const testUserA = 'user-test-citizen-a';
    const testUserB = 'user-test-citizen-b';

    // TEST 1: Retrieve notifications for user A
    const notesA = await getNotifications(testUserA);
    assert(Array.isArray(notesA), 'getNotifications returns an array for user A');
    assert(notesA.length >= 2, 'User A receives initial notification items');
    assert(notesA.every(n => n.user_id === testUserA), 'Every notification for user A is tagged with user A ID');

    // TEST 2: Validate notification schema and bilingual completeness
    const sample = notesA[0];
    assert(Boolean(sample.id && sample.title_en && sample.message_en), 'Notification has id, title_en, and message_en');
    assert(Boolean(sample.title_hi && sample.message_hi), 'Notification has bilingual title_hi and message_hi');
    assert(['info', 'success', 'warning', 'reminder'].includes(sample.type), 'Notification has valid type');
    assert(typeof sample.is_read === 'boolean', 'Notification has boolean is_read field');

    // TEST 3: User isolation - User B notifications are isolated from User A
    const notesB = await getNotifications(testUserB);
    assert(notesB.every(n => n.user_id === testUserB), 'User B notifications only belong to user B');
    assert(notesA.every(nA => !notesB.some(nB => nB.id === nA.id)), 'User A and User B have separate notification IDs');

    // TEST 4: Unread count calculation
    const unreadCountA = notesA.filter(n => !n.is_read).length;
    assert(unreadCountA > 0, 'Unread notification count correctly calculated');

    // TEST 5: Mark individual notification as read
    const firstUnread = notesA.find(n => !n.is_read);
    if (firstUnread) {
      await markNotificationAsRead(testUserA, firstUnread.id);
      const updatedNotesA = await getNotifications(testUserA);
      const updatedItem = updatedNotesA.find(n => n.id === firstUnread.id);
      assert(updatedItem?.is_read === true, 'Marked notification is now is_read: true');
      const newUnreadCount = updatedNotesA.filter(n => !n.is_read).length;
      assert(newUnreadCount === unreadCountA - 1, 'Unread count decreased by 1 after markNotificationAsRead');
    } else {
      assert(false, 'Should have at least one unread notification for test');
    }

    // TEST 6: User B should NOT be affected by User A's mark-read
    const notesBAfterA = await getNotifications(testUserB);
    const unreadCountB = notesBAfterA.filter(n => !n.is_read).length;
    assert(unreadCountB > 0, 'User B unread count untouched by User A operations');

    // TEST 7: Mark all notifications as read for User A
    await markAllNotificationsAsRead(testUserA);
    const allReadNotesA = await getNotifications(testUserA);
    assert(allReadNotesA.every(n => n.is_read === true), 'All notifications for User A are now marked is_read: true');
    assert(allReadNotesA.filter(n => !n.is_read).length === 0, 'Unread count is 0 after markAllNotificationsAsRead');

    // TEST 8: Demo notice labeling
    const demoItems = notesB.filter(n => n.title_en.startsWith('[Demo]') || n.title_hi?.startsWith('[डेमो]'));
    assert(demoItems.length > 0, 'Demo notifications are clearly prefixed with [Demo] or [डेमो]');

  } catch (err) {
    failed++;
    results.push(`✗ FAIL: Exception in notification tests: ${(err as Error).message}`);
  }

  return { passed, failed, results };
}
