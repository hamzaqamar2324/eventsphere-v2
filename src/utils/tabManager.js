// src/utils/tabManager.js

const CHANNEL_NAME = 'eventsphere_single_tab_channel';
const ACTIVE_TAB_KEY = 'eventsphere_active_tab_id';

export function initTabManager(onDuplicateDetected) {
  const tabId = Math.random().toString(36).substring(2, 15);
  const channel = new BroadcastChannel(CHANNEL_NAME);

  // Check karein ke kya pehle se koi tab active hai
  const existingTab = localStorage.getItem(ACTIVE_TAB_KEY);
  
  if (existingTab) {
    // Agar pehle se active tab mojood hai, toh doosri tab ko signal bhejein
    channel.postMessage({ type: 'CHECK_ACTIVE_TAB', tabId });
  } else {
    localStorage.setItem(ACTIVE_TAB_KEY, tabId);
  }

  // Listen for messages from other tabs
  channel.onmessage = (event) => {
    if (event.data.type === 'CHECK_ACTIVE_TAB') {
      // Nayi tab aayi hai, toh purani wali active tab apna hone ka signal degi
      channel.postMessage({ type: 'TAB_ALREADY_ACTIVE', activeTabId: tabId });
    }
    
    if (event.data.type === 'TAB_ALREADY_ACTIVE' && event.data.activeTabId !== tabId) {
      // Agar pata chale ke pehle se koi tab chal rahi thi, toh duplicate detect kar lo
      onDuplicateDetected();
    }
  };

  // Window/Tab band hone par cleanup
  const handleBeforeUnload = () => {
    if (localStorage.getItem(ACTIVE_TAB_KEY) === tabId) {
      localStorage.removeItem(ACTIVE_TAB_KEY);
    }
    channel.close();
  };

  window.addEventListener('beforeunload', handleBeforeUnload);

  return () => {
    handleBeforeUnload();
    window.removeEventListener('beforeunload', handleBeforeUnload);
  };
}