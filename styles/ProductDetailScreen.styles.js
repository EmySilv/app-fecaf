import { StyleSheet } from 'react-native';

export const ORANGE = '#E8722A';
export const DARK = '#1A1A1A';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F0EB' },
  statusBarFill: { height: 8, backgroundColor: '#F5F0EB' },

  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F0EB' },
  errorText: { color: '#E53E3E', fontSize: 15, marginBottom: 12 },
  backLink: { color: ORANGE, fontSize: 15, fontWeight: '700' },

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
  headerTitle: { fontSize: 16, fontWeight: '800', letterSpacing: 3, color: ORANGE },
  cartBtn: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  cartIcon: { fontSize: 22 },

  // Badge do carrinho
  badge: {
    position: 'absolute', top: -2, right: -2,
    backgroundColor: '#E53E3E', borderRadius: 8,
    minWidth: 16, height: 16, alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: '800' },

  imageContainer: {
    backgroundColor: '#EDE8E3', marginHorizontal: 20, borderRadius: 20,
    height: 260, alignItems: 'center', justifyContent: 'center', marginBottom: 4,
  },
  image: { width: '100%', height: '100%', borderRadius: 20 },

  infoCard: {
    backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28,
    padding: 24, marginTop: 8,
  },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  title: { fontSize: 20, fontWeight: '800', color: DARK, flex: 1, marginRight: 8, lineHeight: 26 },
  heartIcon: { fontSize: 22 },

  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8, marginBottom: 12 },
  price: { fontSize: 22, fontWeight: '800', color: ORANGE },
  originalPrice: { fontSize: 14, color: '#bbb', textDecorationLine: 'line-through' },

  description: { fontSize: 14, color: '#666', lineHeight: 22, marginBottom: 18 },

  sectionLabel: { fontSize: 14, fontWeight: '700', color: DARK, marginBottom: 10 },

  colorsRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  colorDot: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: 'transparent' },
  colorDotSelected: { borderColor: ORANGE, transform: [{ scale: 1.15 }] },

  sizeHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  guideText: { color: ORANGE, fontSize: 12, fontWeight: '600' },
  sizesRow: { flexDirection: 'row', gap: 10, marginTop: 10, marginBottom: 18 },
  sizeBtn: {
    width: 48, height: 48, borderRadius: 12, borderWidth: 1.5, borderColor: '#E0D8D0',
    alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff',
  },
  sizeBtnActive: { backgroundColor: ORANGE, borderColor: ORANGE },
  sizeBtnText: { fontSize: 13, fontWeight: '700', color: DARK },
  sizeBtnTextActive: { color: '#fff' },

  metaRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  metaBadge: { flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F5F0EB', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5,
  },
  discountBadge: { backgroundColor: '#FFF3EE' },
  metaText: { fontSize: 12, color: '#666', fontWeight: '600' },

  footer: {
    backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 14,
    borderTopWidth: 1, borderTopColor: '#F0EBE3',
  },
  cartButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: ORANGE, borderRadius: 14, paddingVertical: 16, alignItems: 'center',
  },
  cartButtonAdded: { backgroundColor: '#2D6A4F' },
  cartButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});