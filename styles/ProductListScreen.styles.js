import { StyleSheet } from 'react-native';

export const ORANGE = '#E8722A';
export const DARK = '#1A1A1A';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F0EB' },
  statusBarFill: { height: 8, backgroundColor: '#F5F0EB' },

  // Header
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8,
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: ORANGE },
  logoutBtn: { flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 8,
    paddingHorizontal: 14, paddingVertical: 6,
    borderWidth: 1, borderColor: '#E0D8D0',
  },
  logoutText: { color: DARK, fontWeight: '600', fontSize: 13 },

  // Search bar
  searchContainer: {
    flexDirection: 'row', marginHorizontal: 16, marginBottom: 10,
    backgroundColor: '#fff', borderRadius: 12,
    paddingHorizontal: 14, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  searchIcon: { marginRight: 6 },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 14, color: DARK },
  filterBtn: {
    backgroundColor: ORANGE, borderRadius: 8,
    width: 34, height: 34, alignItems: 'center', justifyContent: 'center', marginLeft: 8,
  },
  filterIcon: { color: '#fff', fontSize: 16 },

  // Gender Tabs
  tabRow: {
    flexDirection: 'row', marginHorizontal: 16, marginBottom: 12,
    backgroundColor: '#EDE8E3', borderRadius: 10, padding: 3,
  },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 8 },
  tabActive: {
    backgroundColor: '#fff',
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2,
  },
  tabText: { fontSize: 14, color: '#999', fontWeight: '600' },
  tabTextActive: { color: ORANGE },

  // Category chips
  chipsWrapper: { marginBottom: 8 },
  chips: { paddingHorizontal: 16, gap: 8 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20,
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#E0D8D0',
  },
  chipActive: { backgroundColor: ORANGE, borderColor: ORANGE },
  chipText: { fontSize: 12, color: '#888', fontWeight: '600' },
  chipTextActive: { color: '#fff' },

  // Product list
  list: { paddingHorizontal: 10, paddingBottom: 20 },

  // Error state
  errorBox: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  errorText: { color: '#E53E3E', fontSize: 14, textAlign: 'center', marginBottom: 10 },
  retryText: { color: ORANGE, fontWeight: '700', fontSize: 14 },

  // Empty state
  emptyBox: { flex: 1, paddingTop: 60, alignItems: 'center' },
  emptyText: { color: '#aaa', fontSize: 15 },
});