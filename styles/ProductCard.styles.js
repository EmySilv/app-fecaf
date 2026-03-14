import { StyleSheet } from 'react-native';

export const ORANGE = '#E8722A';

export default StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 14,
    margin: 6,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },

  // Image area
  imageContainer: { position: 'relative' },
  image: { width: '100%', height: 160 },
  badge: {
    position: 'absolute', top: 8, left: 8,
    backgroundColor: ORANGE, borderRadius: 6,
    paddingHorizontal: 6, paddingVertical: 2,
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },

  // Text info
  info: { padding: 10 },
  brand: { fontSize: 10, color: '#999', fontWeight: '600', textTransform: 'uppercase', marginBottom: 2 },
  title: { fontSize: 13, fontWeight: '700', color: '#1A1A1A', marginBottom: 6, lineHeight: 18 },

  // Price
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  price: { fontSize: 14, fontWeight: '700', color: ORANGE },
  originalPrice: { fontSize: 11, color: '#bbb', textDecorationLine: 'line-through' },

  // Rating
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  rating: { fontSize: 11, color: '#888' },
});