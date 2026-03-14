import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView, Platform,
  StatusBar,
  Text, TextInput, TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/LoginScreen.styles';

const VALID_EMAIL = 'usuario@moda.com';
const VALID_PASSWORD = 'moda123';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) newErrors.email = 'Campo obrigatório';
    if (!password.trim()) newErrors.password = 'Campo obrigatório';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    setGlobalError('');
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (email === VALID_EMAIL && password === VALID_PASSWORD) {
        login({ email });
      } else {
        setGlobalError('Username ou senha inválidos');
      }
    }, 800);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor="#F5F0EB" barStyle="dark-content" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons name="hanger" size={36} color="#E8722A" />
          </View>
          <Text style={styles.brand}>MODA</Text>
          <Text style={styles.tagline}>Elevate your everyday style</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.welcome}>Bem-vindo de volta!</Text>
          <Text style={styles.subtitle}>Insira seus dados para entrar na sua conta.</Text>

          {globalError ? (
            <View style={styles.globalErrorBox}>
              <Ionicons name="warning-outline" size={14} color="#E53E3E" />
              <Text style={styles.globalErrorText}> {globalError}</Text>
            </View>
          ) : null}

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[styles.input, errors.email && styles.inputError]}
            placeholder="alex@example.com"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={(t) => { setEmail(t); setErrors((e) => ({ ...e, email: '' })); }}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {errors.email ? (
            <View style={styles.fieldErrorRow}>
              <MaterialCommunityIcons name="circle-small" size={16} color="#E53E3E" />
              <Text style={styles.fieldError}>{errors.email}</Text>
            </View>
          ) : null}

          <Text style={styles.label}>Senha</Text>
          <View style={styles.passwordRow}>
            <TextInput
              style={[styles.input, styles.passwordInput, errors.password && styles.inputError]}
              placeholder="Digite sua senha"
              placeholderTextColor="#aaa"
              value={password}
              onChangeText={(t) => { setPassword(t); setErrors((e) => ({ ...e, password: '' })); }}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity style={styles.eyeBtn} onPress={() => setShowPassword((v) => !v)}>
              <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color="#aaa" />
            </TouchableOpacity>
          </View>
          {errors.password ? (
            <View style={styles.fieldErrorRow}>
              <MaterialCommunityIcons name="circle-small" size={16} color="#E53E3E" />
              <Text style={styles.fieldError}>{errors.password}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.loginBtnText}>Entrar</Text>
            }
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}