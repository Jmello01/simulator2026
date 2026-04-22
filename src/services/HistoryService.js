// ─── HistoryService ────────────────────────────────────────────────────────
class HistoryService {
  _key = 'wc2026_history';

  load() {
    try {
      return JSON.parse(localStorage.getItem(this._key) || '[]');
    } catch {
      return [];
    }
  }

  save(entry) {
    const history = this.load();
    history.unshift(entry);
    localStorage.setItem(this._key, JSON.stringify(history.slice(0, 10)));
  }
}

const historyService = new HistoryService();
