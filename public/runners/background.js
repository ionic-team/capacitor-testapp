/* global addEventListener, CapacitorKV, CapacitorNotifications */

// Runs inside Background Runner's headless JS environment (no DOM / window).
// Every handler MUST call resolve() or reject().

const RUN_COUNT_KEY = 'runCount';
const LAST_RUN_KEY = 'lastRun';

const recordRun = () => {
  const stored = CapacitorKV.get(RUN_COUNT_KEY);
  const runCount = (stored && stored.value ? parseInt(stored.value, 10) : 0) + 1;
  CapacitorKV.set(RUN_COUNT_KEY, String(runCount));
  CapacitorKV.set(LAST_RUN_KEY, new Date().toISOString());
  return runCount;
};

// Event configured in capacitor.config.ts, fired by the OS on a schedule.
addEventListener('testBackgroundTask', (resolve, reject) => {
  try {
    console.log('testBackgroundTask executed, runs so far: ' + recordRun());
    resolve();
  } catch (err) {
    reject(err);
  }
});

addEventListener('testEcho', (resolve, reject, args) => {
  try {
    resolve({ echoed: args, receivedAt: new Date().toISOString() });
  } catch (err) {
    reject(err);
  }
});

addEventListener('testSchedule', (resolve, reject) => {
  try {
    CapacitorNotifications.schedule([
      {
        id: 1,
        title: 'Background Runner',
        body: 'Notification scheduled from the runner at ' + new Date().toISOString(),
      },
    ]);
    resolve();
  } catch (err) {
    reject(err);
  }
});

addEventListener('getState', (resolve, reject) => {
  try {
    const runCount = CapacitorKV.get(RUN_COUNT_KEY);
    const lastRun = CapacitorKV.get(LAST_RUN_KEY);
    resolve({
      runCount: runCount ? runCount.value : null,
      lastRun: lastRun ? lastRun.value : null,
    });
  } catch (err) {
    reject(err);
  }
});
