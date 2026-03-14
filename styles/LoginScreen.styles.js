import { StyleSheet } from 'react-native';

export const ORANGE = '#E8722A';
export const DARK = '#1A1A1A';

export default StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F0EB' },
  statusBarFill: { height: 8, backgroundColor: '#F5F0EB' },
  container: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },

  // Header / Logo
  header: { alignItems: 'center', marginBottom: 24 },
  iconCircle: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: '#FDDFC4', alignItems: 'center', justifyContent: 'center',
    marginBottom: 10,
  },
  iconText: { fontSize: 32 },
  brand: { fontSize: 28, fontWeight: '800', color: DARK, letterSpacing: 4 },
  tagline: { fontSize: 13, color: '#888', marginTop: 4 },

  // Card
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  welcome: { fontSize: 22, fontWeight: '700', color: DARK, marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#888', marginBottom: 16 },

  // Global error
  globalErrorBox: { flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFF0F0',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#E53E3E',
  },
  globalErrorText: { color: '#E53E3E', fontSize: 13 },

  // Form fields
  label: { fontSize: 13, fontWeight: '600', color: DARK, marginBottom: 4, marginTop: 10 },
  input: {
    borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 11, fontSize: 14, color: DARK,
    backgroundColor: '#FAFAFA',
  },
  inputError: { borderColor: '#E53E3E' },
  fieldErrorRow: { flexDirection: 'row', alignItems: 'center', marginTop: 3 },
  fieldError: { color: '#E53E3E', fontSize: 11 },

  // Password field
  passwordRow: { position: 'relative' },
  passwordInput: { paddingRight: 44 },
  eyeBtn: { position: 'absolute', right: 12, top: 10 },
  eyeIcon: { fontSize: 18 },

  // Forgot password
  forgotBtn: { alignSelf: 'flex-end', marginTop: 6 },
  forgotText: { color: ORANGE, fontSize: 12, fontWeight: '600' },

  // Login button
  loginBtn: {
    backgroundColor: ORANGE, borderRadius: 12, paddingVertical: 14,
    alignItems: 'center', marginTop: 20,
  },
  loginBtnDisabled: { opacity: 0.7 },
  loginBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },

  // Divider
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 18 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#E0E0E0' },
  dividerText: { marginHorizontal: 10, color: '#aaa', fontSize: 11, fontWeight: '600' },

  // Social buttons
  socialRow: { flexDirection: 'row', gap: 12 },
  socialBtn: { flexDirection: 'row', alignItems: 'center',
    flex: 1, borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10,
    paddingVertical: 11, alignItems: 'center',
  },
  socialBtnText: { fontSize: 13, fontWeight: '600', color: DARK },

  // Sign up
  signupRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  signupText: { color: '#888', fontSize: 13 },
  signupLink: { color: ORANGE, fontWeight: '700', fontSize: 13 },

  // Gender tabs
  genderRow: { flexDirection: 'row', justifyContent: 'center', gap: 40, marginTop: 20 },
  genderBtn: { alignItems: 'center' },
  genderIcon: { fontSize: 22, color: '#888' },
  genderLabel: { fontSize: 11, color: '#888', fontWeight: '600', marginTop: 2 },

  // Hint
  hint: { textAlign: 'center', color: '#bbb', fontSize: 11, marginTop: 12 },
});