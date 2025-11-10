import React, {useState} from 'react';
import { ScrollView, KeyboardAvoidingView, Platform, View, Text, StatusBar } from 'react-native';
import styled from 'styled-components/native';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { login } from '../../store/slices/authSlice';
import { Button } from '../../components/common/Button/Button';
import { Input } from '../../components/common/Input/Input';

const Container = styled(KeyboardAvoidingView)`flex:1;background-color:${({theme})=>theme.colors.background};`;
export default function LoginScreen({navigation}: any){
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector(s => s.auth);
  const [formData, setFormData] = useState({ email:'', password:'' });
  const handleLogin = async ()=>{ try{ await dispatch(login(formData)).unwrap(); }catch(e){console.log(e);} };
  return (
    <Container behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar backgroundColor="#1877F2" barStyle="light-content" />
      <ScrollView contentContainerStyle={{flexGrow:1}}>
        <View style={{margin:16,padding:16,backgroundColor:'white',borderRadius:12}}>
          <Input placeholder="البريد الإلكتروني" value={formData.email} onChangeText={(t:any)=>setFormData({...formData,email:t})} />
          <Input placeholder="كلمة المرور" value={formData.password} onChangeText={(t:any)=>setFormData({...formData,password:t})} secureTextEntry/>
          <Button title="تسجيل الدخول" onPress={handleLogin} loading={loading}/>
          <Button title="إنشاء حساب جديد" onPress={()=>navigation.navigate('Register')}/>
        </View>
      </ScrollView>
    </Container>
  );
}
