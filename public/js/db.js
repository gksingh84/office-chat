/**
 * Office-ChatBox — Ephemeral Zero-Trail Storage Guard
 *
 * Privacy & Security Guarantee:
 * - Zero chat messages, attachments, or encryption keys are persisted on disk
 *   (IndexedDB / localStorage / sessionStorage).
 * - Any legacy OfficeChatBox_DB database from earlier versions is deleted
 *   automatically so zero chat trail ever remains on any device.
 */

const ChatDB = (() => {
  const DB_NAME = 'OfficeChatBox_DB';

  function deleteLegacyDatabase() {
    try {
      if (typeof indexedDB !== 'undefined') {
        indexedDB.deleteDatabase(DB_NAME);
      }
    } catch (e) {}
  }

  // Wipe immediately on load
  deleteLegacyDatabase();

  async function saveMessage() { return true; }
  async function saveMessagesBatch() { return true; }
  async function getMessagesForTarget() { return []; }
  async function deleteMessage() { return true; }
  async function clearTargetMessages() { deleteLegacyDatabase(); }
  async function clearAllHistory() { deleteLegacyDatabase(); }
  async function saveUserKeys() {}
  async function getUserKeys() { return null; }
  async function savePeerPublicKey() {}
  async function getPeerPublicKey() { return null; }

  return {
    saveMessage,
    saveMessagesBatch,
    getMessagesForTarget,
    deleteMessage,
    clearTargetMessages,
    clearAllHistory,
    saveUserKeys,
    getUserKeys,
    savePeerPublicKey,
    getPeerPublicKey
  };
})();
