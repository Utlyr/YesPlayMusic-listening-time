import { renderSite } from "./dashboard.js";

const STORAGE_KEY = "listening";
const VERSION = 2;
const TICK_MS = 5000;
const PERSIST_EVERY = 2;          // 10 s
const DASHBOARD_EVERY = 60000;    // stats.js
const MAX_DELTA = 15000;          // never count more than 15 s in one tick
const DAY_TRACK_CAP = 250;
const DAY_ARTIST_CAP = 120;
const DAY_ALBUM_CAP = 120;
const TRACK_CAP = 1000;
const ARTIST_CAP = 500;
const ALBUM_CAP = 400;
const RECENT_CAP = 100;
const LYRICS_CAP = 220;           // cached lyric sheets
const SITE_TRACK_LIMIT = 150;     // rows exposed to the dashboard pages
const SITE_ARTIST_LIMIT = 100;
const SITE_ALBUM_LIMIT = 100;
const SITE_RECENT_LIMIT = 120;
const SPARK_DAYS = 30;            // daily trend shown on detail pages
const RANGE_LABELS = { today: "今日", week: "本周", month: "本月", all: "全部" };

const pad = (n) => (n < 10 ? "0" : "") + n;
const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

function primaryArtistName(artist) {
  const name = String(artist || "").split(" / ")[0].trim();
  return name || "未知歌手";
}

// Albums are identified by source + album name + primary artist. Using the
// stable name/artist pair instead of an album id lets old track records and
// newly played tracks land in the same bucket.
function makeAlbumKey(source, album, artist) {
  return String(source || "") + "\u0000" + String(album || "未知专辑") + "\u0000" + primaryArtistName(artist);
}

function dateKey(d) {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

function parseDateKey(key) {
  const p = String(key || "").split("-");
  return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
}

function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function addDays(d, n) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

function startOfWeek(d) {
  const diff = (d.getDay() + 6) % 7; // Monday
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - diff);
}

function startOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

function emptyState() {
  return {
    v: VERSION,
    startedAt: 0,
    firstDate: "",
    totalMs: 0,
    playCount: 0,
    days: {},
    tracks: {},
    artists: {},
    albums: {},
    lyrics: {},
    recent: [],
    lastAt: 0,
  };
}

function rebuildAlbums(s) {
  s.albums = {};
  for (const t of Object.values(s.tracks)) {
    if (!t || !t.albumKey) continue;
    let a = s.albums[t.albumKey];
    if (!a) {
      a = s.albums[t.albumKey] = {
        id: t.albumId || "", source: t.source, name: t.album || "未知专辑",
        artist: primaryArtistName(t.artist), cover: t.cover || "",
        ms: 0, plays: 0, last: 0, totalTracks: num(t.albumTotal),
      };
    }
    a.ms += num(t.ms);
    a.plays += num(t.plays);
    a.last = Math.max(num(a.last), num(t.last));
    if (!a.cover && t.cover) a.cover = String(t.cover);
    if (!a.artist) a.artist = primaryArtistName(t.artist);
    if (t.albumId && !a.id) a.id = String(t.albumId);
    if (num(t.albumTotal) > num(a.totalTracks)) a.totalTracks = num(t.albumTotal);
  }
}

function rebuildDayAlbums(s) {
  for (const day of Object.values(s.days)) {
    day.al = {};
    day.alp = {};
    for (const [tk, ms] of Object.entries(day.t || {})) {
      const t = s.tracks[tk];
      const m = num(ms);
      if (!t || !t.albumKey || !(m > 0)) continue;
      day.al[t.albumKey] = (day.al[t.albumKey] || 0) + m;
    }
    for (const [tk, plays] of Object.entries(day.p || {})) {
      const t = s.tracks[tk];
      const p = num(plays);
      if (!t || !t.albumKey || !(p > 0)) continue;
      day.alp[t.albumKey] = (day.alp[t.albumKey] || 0) + p;
    }
  }
}

function normalizeState(raw) {
  if (!raw || typeof raw !== "object") return emptyState();
  const s = emptyState();
  const oldVersion = num(raw.v);
  s.startedAt = num(raw.startedAt);
  s.firstDate = typeof raw.firstDate === "string" ? raw.firstDate : "";
  s.totalMs = num(raw.totalMs);
  s.playCount = num(raw.playCount);
  s.lastAt = num(raw.lastAt);
  s.days = raw.days && typeof raw.days === "object" ? raw.days : {};
  s.tracks = raw.tracks && typeof raw.tracks === "object" ? raw.tracks : {};
  s.artists = raw.artists && typeof raw.artists === "object" ? raw.artists : {};
  s.albums = raw.albums && typeof raw.albums === "object" ? raw.albums : {};
  s.lyrics = raw.lyrics && typeof raw.lyrics === "object" ? raw.lyrics : {};
  s.recent = Array.isArray(raw.recent) ? raw.recent : [];
  for (const [key, day] of Object.entries(s.days)) {
    if (!day || typeof day !== "object") {
      delete s.days[key];
      continue;
    }
    day.ms = num(day.ms);
    day.plays = num(day.plays);
    day.t = day.t && typeof day.t === "object" ? day.t : {};
    day.a = day.a && typeof day.a === "object" ? day.a : {};
    day.p = day.p && typeof day.p === "object" ? day.p : {};
    day.ap = day.ap && typeof day.ap === "object" ? day.ap : {};
    day.al = day.al && typeof day.al === "object" ? day.al : {};
    day.alp = day.alp && typeof day.alp === "object" ? day.alp : {};
  }
  for (const [key, t] of Object.entries(s.tracks)) {
    if (!t || typeof t !== "object") {
      delete s.tracks[key];
      continue;
    }
    t.ms = num(t.ms);
    t.plays = num(t.plays);
    t.last = num(t.last);
    t.albumKey = typeof t.albumKey === "string" && t.albumKey
      ? t.albumKey
      : makeAlbumKey(t.source, t.album || "未知专辑", t.artist);
    t.albumId = t.albumId ? String(t.albumId) : "";
    t.albumTotal = num(t.albumTotal);
  }
  for (const [key, a] of Object.entries(s.artists)) {
    if (!a || typeof a !== "object") {
      delete s.artists[key];
      continue;
    }
    a.ms = num(a.ms);
    a.plays = num(a.plays);
    a.last = num(a.last);
  }
  for (const [key, a] of Object.entries(s.albums)) {
    if (!a || typeof a !== "object") {
      delete s.albums[key];
      continue;
    }
    a.ms = num(a.ms);
    a.plays = num(a.plays);
    a.last = num(a.last);
    a.totalTracks = num(a.totalTracks);
  }
  for (const [key, l] of Object.entries(s.lyrics)) {
    if (!l || typeof l !== "object") {
      delete s.lyrics[key];
      continue;
    }
    l.savedAt = num(l.savedAt);
    if (!Array.isArray(l.lines) && typeof l.lrc !== "string") {
      delete s.lyrics[key];
    }
  }
  // v1 had no album aggregates. Build them from the existing track/day
  // totals so historical listening is included immediately.
  if (oldVersion < 2 || !Object.keys(s.albums).length) rebuildAlbums(s);
  if (oldVersion < 2) rebuildDayAlbums(s);
  if (oldVersion < VERSION) s.__migrated = true;
  for (const r of s.recent) {
    if (r && typeof r === "object" && !r.albumKey && r.album) {
      r.albumKey = makeAlbumKey(r.source, r.album, r.artist);
    }
  }
  return s;
}

function loadState() {
  try {
    return normalizeState(host.storage.get(STORAGE_KEY));
  } catch (e) {
    console.warn("listening-time: load failed", e && e.message ? e.message : e);
    return emptyState();
  }
}

let state = loadState();
const migrated = !!state.__migrated;
delete state.__migrated;
let current = null;
let playing = false;
let lastTick = Date.now();
let dirty = migrated;
let tickCount = 0;
let lastPersistAt = 0;
let lastStatsAt = 0;
let statsWriting = false;
let lastScrobble = "";
let dashboardWritten = false;
let dashboardUrlLogged = false;

function normTrack(track) {
  if (!track || typeof track !== "object") return null;
  const album = track.album && typeof track.album === "object" ? track.album : {};
  const images = album.images && typeof album.images === "object" ? album.images : {};
  const cover = album.imageUrl || images.medium || images.large || images.small || "";
  const artists = (Array.isArray(track.artists) ? track.artists : [])
    .filter((a) => a && (a.name || a.id))
    .map((a) => ({ id: a.id == null ? "" : String(a.id), name: a.name ? String(a.name) : "" }));
  if (!artists.length) artists.push({ id: "", name: "未知歌手" });
  const artistName = artists.map((a) => a.name).filter(Boolean).join(" / ") || "未知歌手";
  const source = track.source == null ? "" : String(track.source);
  const id = track.id == null ? "" : String(track.id);
  const name = track.name ? String(track.name) : "未知歌曲";
  const duration = num(track.duration);
  const albumName = album.name ? String(album.name) : "";
  return {
    key: source + "\u0000" + (id || name + "\u0000" + artistName),
    id,
    source,
    name,
    artist: artistName,
    artists,
    album: albumName,
    albumId: album.id == null ? "" : String(album.id),
    albumTotal: num(album.trackCount),
    albumKey: makeAlbumKey(source, albumName || "未知专辑", artistName),
    cover: cover ? String(cover) : "",
    duration,
    url: track.url ? String(track.url) : "",
  };
}

function artistKey(source, artist) {
  const id = artist && artist.id != null ? String(artist.id) : "";
  const name = artist && artist.name ? String(artist.name) : "";
  return source + "\u0000" + (id || "name:" + name);
}

function trimMap(map, cap) {
  const keys = Object.keys(map);
  if (keys.length <= cap) return;
  keys.sort((a, b) => num(map[a]) - num(map[b]));
  const remove = keys.length - cap;
  for (let i = 0; i < remove; i++) delete map[keys[i]];
}

function ensureDay(key) {
  let day = state.days[key];
  if (!day || typeof day !== "object") {
    day = state.days[key] = { ms: 0, plays: 0, t: {}, a: {}, p: {}, ap: {}, al: {}, alp: {} };
  }
  day.ms = num(day.ms);
  day.plays = num(day.plays);
  day.t = day.t && typeof day.t === "object" ? day.t : (day.t = {});
  day.a = day.a && typeof day.a === "object" ? day.a : (day.a = {});
  day.p = day.p && typeof day.p === "object" ? day.p : (day.p = {});
  day.ap = day.ap && typeof day.ap === "object" ? day.ap : (day.ap = {});
  day.al = day.al && typeof day.al === "object" ? day.al : (day.al = {});
  day.alp = day.alp && typeof day.alp === "object" ? day.alp : (day.alp = {});
  return day;
}

function ensureAlbum(n, at) {
  const key = n.albumKey;
  let a = state.albums[key];
  if (!a) {
    a = state.albums[key] = {
      id: n.albumId || "", source: n.source, name: n.album || "未知专辑",
      artist: primaryArtistName(n.artist), cover: n.cover || "",
      ms: 0, plays: 0, last: at, totalTracks: n.albumTotal || 0,
    };
  } else {
    if (n.album) a.name = n.album;
    if (n.albumId) a.id = n.albumId;
    if (n.albumTotal) a.totalTracks = n.albumTotal;
    if (!a.cover && n.cover) a.cover = n.cover;
    if (!a.artist) a.artist = primaryArtistName(n.artist);
    a.last = at;
  }
  return a;
}

function ensureTrack(n, at) {
  let t = state.tracks[n.key];
  if (!t) {
    t = state.tracks[n.key] = {
      id: n.id, source: n.source, name: n.name, artist: n.artist,
      album: n.album, albumId: n.albumId, albumTotal: n.albumTotal,
      albumKey: n.albumKey, cover: n.cover, ms: 0, plays: 0, last: at,
    };
  } else {
    t.id = n.id;
    t.source = n.source;
    t.name = n.name;
    t.artist = n.artist;
    t.album = n.album;
    t.albumId = n.albumId;
    t.albumTotal = n.albumTotal;
    t.albumKey = n.albumKey;
    t.cover = n.cover;
    t.last = at;
  }
  ensureAlbum(n, at);
  return t;
}

function ensureArtist(artist, n, at) {
  const key = artistKey(n.source, artist);
  let a = state.artists[key];
  if (!a) {
    a = state.artists[key] = {
      id: artist.id || "", source: n.source, name: artist.name || "未知歌手",
      cover: n.cover, ms: 0, plays: 0, last: at,
    };
  } else {
    if (artist.name) a.name = artist.name;
    if (!a.cover && n.cover) a.cover = n.cover;
    a.last = at;
  }
  return a;
}

function addTime(delta, at) {
  if (!(delta > 0)) return;
  const dayKey = dateKey(new Date(at));
  const day = ensureDay(dayKey);
  day.ms += delta;
  state.totalMs += delta;
  state.lastAt = at;
  if (!state.startedAt) state.startedAt = at;
  if (!state.firstDate) state.firstDate = dayKey;
  const t = current;
  if (!t) return;
  const tr = ensureTrack(t, at);
  tr.ms += delta;
  day.t[t.key] = (day.t[t.key] || 0) + delta;
  for (const artist of t.artists) {
    const ak = artistKey(t.source, artist);
    const ar = ensureArtist(artist, t, at);
    ar.ms += delta;
    day.a[ak] = (day.a[ak] || 0) + delta;
  }
  const ar = ensureAlbum(t, at);
  ar.ms = num(ar.ms) + delta;
  day.al[t.albumKey] = (day.al[t.albumKey] || 0) + delta;
  trimMap(day.t, DAY_TRACK_CAP);
  trimMap(day.a, DAY_ARTIST_CAP);
  trimMap(day.al, DAY_ALBUM_CAP);
  dirty = true;
}

function flush(at = Date.now()) {
  if (!playing) {
    lastTick = at;
    return 0;
  }
  let delta = at - lastTick;
  lastTick = at;
  if (!(delta > 0)) return 0;
  if (delta > MAX_DELTA) delta = MAX_DELTA;
  addTime(delta, at);
  return delta;
}

function noteRecent(n, at, startAt) {
  const when = Number.isFinite(startAt) ? startAt : at;
  const first = state.recent[0];
  if (first && first.key === n.key && Math.abs(num(first.at) - when) < 60000) return;
  state.recent.unshift({
    key: n.key, at: when, name: n.name, artist: n.artist,
    album: n.album, albumKey: n.albumKey, cover: n.cover, source: n.source, id: n.id,
  });
  if (state.recent.length > RECENT_CAP) state.recent.length = RECENT_CAP;
  dirty = true;
}

let lyricsTimer = 0;

function lyricsSignature(entry) {
  if (!entry) return "";
  return JSON.stringify({
    lines: entry.lines || null,
    lrc: entry.lrc || "",
    translation: entry.translation || "",
  });
}

function normalizeLyrics(lyrics) {
  if (!lyrics || typeof lyrics !== "object") return null;
  const out = { savedAt: Date.now() };
  if (Array.isArray(lyrics.lines) && lyrics.lines.length) {
    out.lines = lyrics.lines
      .map((line) => {
        if (!line || typeof line !== "object") return null;
        const words = Array.isArray(line.words) ? line.words : [];
        const text = (line.text ? String(line.text) : words.map((w) => (w && w.text ? String(w.text) : "")).join("")).trim();
        const translation = line.translation ? String(line.translation).trim() : "";
        if (!text && !translation) return null;
        return {
          start: num(line.start),
          end: line.end == null ? undefined : num(line.end),
          text,
          translation,
        };
      })
      .filter(Boolean)
      .slice(0, 1200);
    if (!out.lines.length) delete out.lines;
  }
  if (!out.lines) {
    const lrc = typeof lyrics.lrc === "string" ? lyrics.lrc : "";
    const translation = typeof lyrics.translation === "string" ? lyrics.translation : "";
    if (!lrc.trim()) return null;
    out.lrc = lrc;
    if (translation.trim()) out.translation = translation;
  }
  return out;
}

function trimLyrics() {
  const keys = Object.keys(state.lyrics).sort(
    (a, b) => num(state.lyrics[b].savedAt) - num(state.lyrics[a].savedAt)
  );
  let bytes = 0;
  for (let i = 0; i < keys.length; i++) {
    const size = JSON.stringify(state.lyrics[keys[i]]).length;
    if (i >= LYRICS_CAP || bytes + size > 3000000) {
      delete state.lyrics[keys[i]];
      continue;
    }
    bytes += size;
  }
}

function captureLyrics(track, lyrics) {
  const n = normTrack(track);
  if (!n) return false;
  const entry = normalizeLyrics(lyrics);
  if (!entry) return false;
  const sig = lyricsSignature(entry);
  const prev = state.lyrics[n.key];
  if (prev && lyricsSignature(prev) === sig) return false;
  state.lyrics[n.key] = entry;
  trimLyrics();
  dirty = true;
  persist();
  writeStats(true);
  return true;
}

function scheduleLyricsSync(delay, retry) {
  clearTimeout(lyricsTimer);
  lyricsTimer = setTimeout(() => {
    syncLyrics(num(retry));
  }, Math.max(200, num(delay)));
}

async function syncLyrics(retry = 0) {
  let snap = null;
  try {
    snap = await host.player.lyrics();
  } catch (e) {
    return;
  }
  if (!snap || !snap.track) return;
  if (snap.loading) {
    if (retry < 2) scheduleLyricsSync(2500, retry + 1);
    return;
  }
  if (snap.lyrics) captureLyrics(snap.track, snap.lyrics);
}

function adoptTrack(track, isPlaying, position, at, note = true) {
  flush(at);
  const n = normTrack(track);
  if (!n) {
    current = null;
    playing = false;
    lastTick = at;
    return false;
  }
  const changed = !current || current.key !== n.key;
  current = n;
  playing = !!isPlaying;
  lastTick = at;
  if (changed && note) {
    const pos = Math.min(Math.max(0, num(position)), n.duration || 0);
    noteRecent(n, at, at - pos);
    scheduleLyricsSync(1800);
  }
  return changed;
}

function ensureTrackMeta(n, at) {
  const t = ensureTrack(n, at);
  t.last = at;
  return t;
}

function recordPlay(track, startedAt) {
  const n = normTrack(track);
  if (!n) return;
  const at = Date.now();
  const sig = n.key + "|" + (startedAt || "");
  if (sig === lastScrobble) return;
  lastScrobble = sig;
  const tr = ensureTrackMeta(n, at);
  tr.plays = num(tr.plays) + 1;
  state.playCount = num(state.playCount) + 1;
  const day = ensureDay(dateKey(new Date(at)));
  day.plays = num(day.plays) + 1;
  day.p[n.key] = (day.p[n.key] || 0) + 1;
  trimMap(day.p, DAY_TRACK_CAP);
  for (const artist of n.artists) {
    const ar = ensureArtist(artist, n, at);
    ar.plays = num(ar.plays) + 1;
    const ak = artistKey(n.source, artist);
    day.ap[ak] = (day.ap[ak] || 0) + 1;
  }
  const ar = ensureAlbum(n, at);
  ar.plays = num(ar.plays) + 1;
  day.alp[n.albumKey] = (day.alp[n.albumKey] || 0) + 1;
  trimMap(day.ap, DAY_ARTIST_CAP);
  trimMap(day.alp, DAY_ALBUM_CAP);
  dirty = true;
  persist();
  writeStats(false);
}

function pruneGlobal(map, cap) {
  const keys = Object.keys(map);
  if (keys.length <= Math.floor(cap * 1.15)) return;
  keys.sort((a, b) => num(map[b] && map[b].ms) - num(map[a] && map[a].ms));
  for (let i = cap; i < keys.length; i++) delete map[keys[i]];
}

function keepDays() {
  try {
    return Math.min(365, Math.max(60, num(host.setting("keepDays")) || 90));
  } catch (e) {
    return 90;
  }
}

function prune() {
  const keep = keepDays();
  const cutoff = dateKey(addDays(startOfDay(new Date()), -(keep - 1)));
  for (const key of Object.keys(state.days)) {
    if (key < cutoff) delete state.days[key];
  }
  pruneGlobal(state.tracks, TRACK_CAP);
  pruneGlobal(state.artists, ARTIST_CAP);
  pruneGlobal(state.albums, ALBUM_CAP);
  if (state.recent.length > RECENT_CAP) state.recent.length = RECENT_CAP;
  if (!state.firstDate && state.startedAt) state.firstDate = dateKey(new Date(state.startedAt));
  dirty = true;
}

function persist() {
  try {
    state.v = VERSION;
    host.storage.set(STORAGE_KEY, state);
    dirty = false;
    lastPersistAt = Date.now();
  } catch (e) {
    // Free the oldest daily details and retry once if the store is full.
    try {
      const keys = Object.keys(state.days).sort();
      for (let i = 0; i < Math.min(15, keys.length); i++) delete state.days[keys[i]];
      host.storage.set(STORAGE_KEY, state);
      dirty = false;
      lastPersistAt = Date.now();
    } catch (e2) {
      console.warn("listening-time: save failed", e2 && e2.message ? e2.message : e2);
    }
  }
}

function dayMs(key) {
  const day = state.days[key];
  return day ? num(day.ms) : 0;
}

function elapsedDays() {
  const first = state.firstDate ? parseDateKey(state.firstDate) : null;
  if (!first || isNaN(first.getTime())) return 1;
  return Math.max(1, Math.round((startOfDay(new Date()) - startOfDay(first)) / 86400000) + 1);
}

function computeStreak(todayKey) {
  let d = parseDateKey(todayKey);
  if (dayMs(todayKey) <= 0) d = addDays(d, -1);
  let streak = 0;
  for (let i = 0; i < 400; i++) {
    const key = dateKey(d);
    if (dayMs(key) > 0) {
      streak++;
      d = addDays(d, -1);
    } else {
      break;
    }
  }
  return streak;
}

function computeTotals(todayKey, weekStartKey, monthStartKey) {
  const now = new Date();
  const yesterdayKey = dateKey(addDays(now, -1));
  let weekMs = 0;
  let monthMs = 0;
  let daysWithData = 0;
  for (const [key, day] of Object.entries(state.days)) {
    const ms = num(day && day.ms);
    if (ms > 0) daysWithData++;
    if (key >= weekStartKey && key <= todayKey) weekMs += ms;
    if (key >= monthStartKey && key <= todayKey) monthMs += ms;
  }
  const allMs = num(state.totalMs);
  return {
    allMs,
    todayMs: dayMs(todayKey),
    weekMs,
    monthMs,
    yesterdayMs: dayMs(yesterdayKey),
    streak: computeStreak(todayKey),
    firstDate: state.firstDate || "",
    daysWithData,
    avgDayMs: Math.round(allMs / elapsedDays()),
    playCount: num(state.playCount),
    trackCount: Object.keys(state.tracks).length,
    artistCount: Object.keys(state.artists).length,
    albumCount: Object.keys(state.albums).length,
  };
}

// Stable, URL-safe id for detail pages. Track keys contain NUL separators, so
// they cannot be used directly in query strings.
function pageId(key) {
  const s = String(key || "");
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

function dayTrackList(day, limit) {
  if (!day) return [];
  return Object.entries(day.t || {})
    .map(([key, ms]) => [key, num(ms)])
    .filter(([, ms]) => ms > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key, ms]) => {
      const t = state.tracks[key] || {};
      return {
        pid: pageId(key),
        name: t.name || "未知歌曲",
        artist: t.artist || "",
        cover: t.cover || "",
        ms,
        plays: num(day.p && day.p[key]),
      };
    });
}

function dayArtistList(day, limit) {
  if (!day) return [];
  return Object.entries(day.a || {})
    .map(([key, ms]) => [key, num(ms)])
    .filter(([, ms]) => ms > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key, ms]) => {
      const a = state.artists[key] || {};
      return {
        pid: pageId(key),
        name: a.name || "未知歌手",
        cover: a.cover || "",
        ms,
        plays: num(day.ap && day.ap[key]),
      };
    });
}

function dayAlbumList(day, limit) {
  if (!day) return [];
  return Object.entries(day.al || {})
    .map(([key, ms]) => [key, num(ms)])
    .filter(([, ms]) => ms > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key, ms]) => {
      const a = state.albums[key] || {};
      return {
        pid: pageId(key),
        name: a.name || "未知专辑",
        artist: a.artist || "",
        cover: a.cover || "",
        ms,
        plays: num(day.alp && day.alp[key]),
      };
    });
}

function rangeData(range, startKey, endKey) {
  const isAll = range === "all";
  let ms = isAll ? num(state.totalMs) : 0;
  let plays = isAll ? num(state.playCount) : 0;
  const tAgg = new Map();
  const aAgg = new Map();
  const pAgg = new Map();
  const apAgg = new Map();
  const alAgg = new Map();
  const alpAgg = new Map();
  const unique = new Set();

  if (isAll) {
    for (const [key, t] of Object.entries(state.tracks)) {
      const m = num(t.ms);
      if (m > 0) {
        tAgg.set(key, m);
        unique.add(key);
      }
      if (num(t.plays) > 0) pAgg.set(key, num(t.plays));
    }
    for (const [key, a] of Object.entries(state.artists)) {
      const m = num(a.ms);
      if (m > 0) aAgg.set(key, m);
    }
    for (const [key, a] of Object.entries(state.albums)) {
      const m = num(a.ms);
      if (m > 0) alAgg.set(key, m);
    }
  } else {
    for (const [key, day] of Object.entries(state.days)) {
      if (key < startKey || key > endKey) continue;
      ms += num(day.ms);
      plays += num(day.plays);
      for (const [tk, tm] of Object.entries(day.t || {})) {
        const m = num(tm);
        if (m > 0) {
          tAgg.set(tk, (tAgg.get(tk) || 0) + m);
          unique.add(tk);
        }
      }
      for (const [pk, pv] of Object.entries(day.p || {})) {
        const p = num(pv);
        if (p > 0) pAgg.set(pk, (pAgg.get(pk) || 0) + p);
      }
      for (const [ak, am] of Object.entries(day.a || {})) {
        const m = num(am);
        if (m > 0) aAgg.set(ak, (aAgg.get(ak) || 0) + m);
      }
      for (const [ak, ap] of Object.entries(day.ap || {})) {
        const p = num(ap);
        if (p > 0) apAgg.set(ak, (apAgg.get(ak) || 0) + p);
      }
      for (const [ak, am] of Object.entries(day.al || {})) {
        const m = num(am);
        if (m > 0) alAgg.set(ak, (alAgg.get(ak) || 0) + m);
      }
      for (const [ak, ap] of Object.entries(day.alp || {})) {
        const p = num(ap);
        if (p > 0) alpAgg.set(ak, (alpAgg.get(ak) || 0) + p);
      }
    }
  }

  // Daily sparks for the detail pages, built from the same last-30-day window
  // the overview chart uses. Only attached to the all-time lists.
  const sparkDates = [];
  for (let i = SPARK_DAYS - 1; i >= 0; i--) sparkDates.push(dateKey(addDays(new Date(), -i)));
  const tSpark = new Map();
  const aSpark = new Map();
  const alSpark = new Map();
  if (isAll) {
    sparkDates.forEach((dk, i) => {
      const day = state.days[dk];
      if (!day) return;
      for (const [tk, tm] of Object.entries(day.t || {})) {
        const m = num(tm);
        if (!(m > 0)) continue;
        let arr = tSpark.get(tk);
        if (!arr) { arr = new Array(SPARK_DAYS).fill(0); tSpark.set(tk, arr); }
        arr[i] += m;
      }
      for (const [ak, am] of Object.entries(day.a || {})) {
        const m = num(am);
        if (!(m > 0)) continue;
        let arr = aSpark.get(ak);
        if (!arr) { arr = new Array(SPARK_DAYS).fill(0); aSpark.set(ak, arr); }
        arr[i] += m;
      }
      for (const [ak, am] of Object.entries(day.al || {})) {
        const m = num(am);
        if (!(m > 0)) continue;
        let arr = alSpark.get(ak);
        if (!arr) { arr = new Array(SPARK_DAYS).fill(0); alSpark.set(ak, arr); }
        arr[i] += m;
      }
    });
  }

  const tracks = [...tAgg.entries()]
    .map(([key, m]) => {
      const t = state.tracks[key];
      if (!t) return null;
      return {
        pid: pageId(key),
        name: t.name,
        artist: t.artist,
        album: t.album,
        albumPid: t.albumKey ? pageId(t.albumKey) : "",
        cover: t.cover,
        ms: m,
        plays: isAll ? num(t.plays) : num(pAgg.get(key)),
        last: num(t.last),
        hasLyrics: !!state.lyrics[key],
        spark: isAll ? (tSpark.get(key) || new Array(SPARK_DAYS).fill(0)) : null,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.ms - a.ms || b.plays - a.plays || a.name.localeCompare(b.name))
    .slice(0, SITE_TRACK_LIMIT);

  const artists = [...aAgg.entries()]
    .map(([key, m]) => {
      const a = state.artists[key];
      if (!a) return null;
      return {
        pid: pageId(key),
        name: a.name,
        cover: a.cover,
        ms: m,
        plays: isAll ? num(a.plays) : num(apAgg.get(key)),
        last: num(a.last),
        spark: isAll ? (aSpark.get(key) || new Array(SPARK_DAYS).fill(0)) : null,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.ms - a.ms || b.plays - a.plays || a.name.localeCompare(b.name))
    .slice(0, SITE_ARTIST_LIMIT);

  const albums = [...alAgg.entries()]
    .map(([key, m]) => {
      const a = state.albums[key];
      if (!a) return null;
      return {
        pid: pageId(key),
        name: a.name,
        artist: a.artist,
        cover: a.cover,
        ms: m,
        plays: isAll ? num(a.plays) : num(alpAgg.get(key)),
        last: num(a.last),
        trackCount: 0,
        totalTracks: num(a.totalTracks),
        spark: isAll ? (alSpark.get(key) || new Array(SPARK_DAYS).fill(0)) : null,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.ms - a.ms || b.plays - a.plays || a.name.localeCompare(b.name))
    .slice(0, SITE_ALBUM_LIMIT);

  const albumTrackCounts = new Map();
  for (const t of Object.values(state.tracks)) {
    if (!t.albumKey || (!(num(t.ms) > 0) && !(num(t.plays) > 0))) continue;
    const pid = pageId(t.albumKey);
    albumTrackCounts.set(pid, (albumTrackCounts.get(pid) || 0) + 1);
  }
  for (const a of albums) a.trackCount = albumTrackCounts.get(a.pid) || 0;

  const recentStart = isAll ? 0 : parseDateKey(startKey).getTime();
  const recent = state.recent
    .filter((x) => isAll || num(x.at) >= recentStart)
    .slice(0, SITE_RECENT_LIMIT)
    .map((x) => {
      const albumKey = x.albumKey || (x.album ? makeAlbumKey(x.source, x.album, x.artist) : "");
      return {
        pid: pageId(x.key),
        at: num(x.at),
        name: x.name,
        artist: x.artist,
        album: x.album,
        albumPid: albumKey ? pageId(albumKey) : "",
        cover: x.cover,
        source: x.source,
        id: x.id,
        plays: state.tracks[x.key] ? num(state.tracks[x.key].plays) : 0,
      };
    });

  const days = isAll
    ? elapsedDays()
    : Math.max(1, Math.round((parseDateKey(endKey) - parseDateKey(startKey)) / 86400000) + 1);

  return {
    label: RANGE_LABELS[range],
    ms,
    plays,
    uniqueTracks: unique.size,
    albumCount: alAgg.size,
    avgMs: Math.round(ms / days),
    tracks,
    artists,
    albums,
    recent,
  };
}

function buildSnapshot(currentSnap) {
  const now = new Date();
  const todayKey = dateKey(now);
  const weekStartKey = dateKey(startOfWeek(now));
  const monthStartKey = dateKey(startOfMonth(now));
  const totals = computeTotals(todayKey, weekStartKey, monthStartKey);
  const ranges = {
    today: rangeData("today", todayKey, todayKey),
    week: rangeData("week", weekStartKey, todayKey),
    month: rangeData("month", monthStartKey, todayKey),
    all: rangeData("all", "0000-00-00", todayKey),
  };
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const key = dateKey(addDays(now, -i));
    const day = state.days[key];
    days.push({
      date: key,
      ms: dayMs(key),
      plays: day ? num(day.plays) : 0,
      uniqueTracks: day ? Object.keys(day.t || {}).length : 0,
      albumCount: day ? Object.keys(day.al || {}).length : 0,
      tracks: dayTrackList(day, 6),
      artists: dayArtistList(day, 4),
      albums: dayAlbumList(day, 4),
    });
  }
  let nowPlaying = null;
  const snapTrack = currentSnap && currentSnap.track ? normTrack(currentSnap.track) : null;
  const fallbackTrack = current ? { ...current } : null;
  const shown = snapTrack || fallbackTrack;
  if (shown) {
    nowPlaying = {
      pid: pageId(shown.key),
      albumPid: shown.albumKey ? pageId(shown.albumKey) : "",
      track: shown,
      playing: currentSnap ? !!currentSnap.playing : playing,
      position: currentSnap ? num(currentSnap.position) : 0,
      duration: currentSnap ? num(currentSnap.duration) || shown.duration : shown.duration,
      updatedAt: currentSnap ? num(currentSnap.updatedAt) || Date.now() : Date.now(),
    };
  }
  const lyrics = {};
  for (const [key, entry] of Object.entries(state.lyrics)) {
    if (!entry) continue;
    lyrics[pageId(key)] = {
      lines: Array.isArray(entry.lines) ? entry.lines : undefined,
      lrc: typeof entry.lrc === "string" ? entry.lrc : undefined,
      translation: typeof entry.translation === "string" ? entry.translation : undefined,
      savedAt: num(entry.savedAt),
    };
  }
  return {
    generatedAt: Date.now(),
    today: todayKey,
    weekStart: weekStartKey,
    monthStart: monthStartKey,
    firstDate: state.firstDate || "",
    totals,
    ranges,
    days,
    lyrics,
    now: nowPlaying,
  };
}

function writeSite() {
  try {
    const files = renderSite({ refresh: 60 });
    for (const [name, content] of Object.entries(files)) host.files.write(name, content);
    dashboardWritten = true;
    if (!dashboardUrlLogged) {
      dashboardUrlLogged = true;
      try {
        const url = host.files.url("dashboard.html");
        if (url) console.info("listening-time: dashboard " + url);
      } catch (e) {
        // The URL is only for diagnostics.
      }
    }
  } catch (e) {
    console.warn("listening-time: dashboard template failed", e && e.message ? e.message : e);
  }
}

async function writeStats(force) {
  const now = Date.now();
  if (!force && now - lastStatsAt < DASHBOARD_EVERY) return;
  if (statsWriting) return;
  statsWriting = true;
  lastStatsAt = now;
  try {
    flush();
    let currentSnap = null;
    try {
      currentSnap = await host.player.current();
    } catch (e) {
      currentSnap = null;
    }
    const snap = buildSnapshot(currentSnap);
    const data = JSON.stringify(snap)
      .replace(/</g, "\\u003c")
      .replace(/\u2028/g, "\\u2028")
      .replace(/\u2029/g, "\\u2029");
    host.files.write("stats.js", "window.__LT_DATA__ = " + data + ";\n");
    if (!dashboardWritten) writeSite();
  } catch (e) {
    console.warn("listening-time: stats write failed", e && e.message ? e.message : e);
  } finally {
    statsWriting = false;
  }
}

async function syncNow() {
  try {
    const snap = await host.player.current();
    if (!snap || !snap.track) {
      current = null;
      playing = false;
      lastTick = Date.now();
      return;
    }
    adoptTrack(snap.track, !!snap.playing, snap.position, Date.now(), true);
    persist();
  } catch (e) {
    // Player state is optional; tracking still works from playback events.
  }
}

function tick() {
  const at = Date.now();
  flush(at);
  tickCount++;
  if (dirty && (tickCount % PERSIST_EVERY === 0 || at - lastPersistAt > 15000)) persist();
  if (at - lastStatsAt >= DASHBOARD_EVERY) writeStats(false);
  if (tickCount % 720 === 0) prune();
}

export function nowPlaying({ track } = {}) {
  const at = Date.now();
  if (!track) {
    flush(at);
    current = null;
    playing = false;
    lastTick = at;
    persist();
    writeStats(true);
    return;
  }
  const changed = adoptTrack(track, true, 0, at, true);
  if (changed) persist();
  writeStats(true);
}

export function playback({ track, playing: isPlaying, position } = {}) {
  const at = Date.now();
  const before = current ? current.key : "";
  if (!track) {
    flush(at);
    current = null;
    playing = false;
    lastTick = at;
    persist();
    writeStats(true);
    return;
  }
  adoptTrack(track, !!isPlaying, position, at, true);
  const changed = before !== (current ? current.key : "");
  if (changed || !isPlaying) persist();
  if (changed || !isPlaying) writeStats(true);
  else writeStats(false);
}

export function scrobble({ track, startedAt } = {}) {
  if (!track) return;
  recordPlay(track, startedAt);
}

export function lyricsChanged({ track, loading, lyrics } = {}) {
  if (loading) {
    scheduleLyricsSync(2000);
    return;
  }
  if (track && lyrics) captureLyrics(track, lyrics);
}

// Keep the dashboard template current, restore the current playback state, then start ticking.
// Defer the first host writes until the entry module has finished loading.
setTimeout(() => {
  writeSite();
  prune();
  persist();
  syncNow().finally(() => writeStats(true));
  scheduleLyricsSync(1600);
}, 0);
setInterval(tick, TICK_MS);

console.info("listening-time: tracking started");
