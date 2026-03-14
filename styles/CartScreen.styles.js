import { StyleSheet } from 'react-native';

export const ORANGE = '#E8722A';
export const DARK = '#1A1A1A';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F0EB' },
  statusBarFill: { height: 8, backgroundColor: '#F5F0EB' },

  // Header
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 12,
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 10, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  backIcon: { fontSize: 18, color: DARK },
  headerTitle: { fontSize: 18, fontWeight: '800', color: DARK },

  // Lista
  list: { paddingHorizontal: 16, paddingBottom: 16 },

  // Card de item
  card: {
    flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16,
    marginBottom: 12, overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  image: { width: 100, height: 110 },
  info: { flex: 1, padding: 12 },
  brand: { fontSize: 10, color: '#999', fontWeight: '600', textTransform: 'uppercase', marginBottom: 2 },
  title: { fontSize: 13, fontWeight: '700', color: DARK, marginBottom: 6, lineHeight: 18 },
  price: { fontSize: 15, fontWeight: '800', color: ORANGE, marginBottom: 8 },

  // Controle de quantidade
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  qtyBtn: {
    width: 30, height: 30, borderRadius: 8, backgroundColor: '#F5F0EB',
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 18, color: DARK, fontWeight: '700' },
  qty: { fontSize: 15, fontWeight: '700', color: DARK, minWidth: 20, textAlign: 'center' },

  // Botão remover
  removeBtn: { padding: 12, justifyContent: 'flex-start' },
  removeIcon: { fontSize: 18 },

  // Footer com total
  footer: {
    backgroundColor: '#fff', padding: 20,
    borderTopWidth: 1, borderTopColor: '#F0EBE3',
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  totalLabel: { fontSize: 16, color: '#888', fontWeight: '600' },
  totalValue: { fontSize: 22, fontWeight: '800', color: DARK },
  checkoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: ORANGE, borderRadius: 14,
    paddingVertical: 16, alignItems: 'center',
  },
  checkoutBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },

  // Estado vazio
  emptyBox: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  emptyIcon: { fontSize: 56 },
  emptyText: { fontSize: 16, color: '#888', fontWeight: '600' },
  shopBtn: {
    backgroundColor: ORANGE, borderRadius: 12,
    paddingHorizontal: 24, paddingVertical: 12, marginTop: 8,
  },
  shopBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});