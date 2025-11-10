import React from 'react';
import { TouchableOpacity, ActivityIndicator } from 'react-native';
import styled from 'styled-components/native';

const Btn = styled.TouchableOpacity`padding: ${({theme})=>theme.spacing.md}px; background-color:${({theme})=>theme.colors.primary}; border-radius:${({theme})=>theme.borderRadius.md}px; align-items:center;`;
const BtnText = styled.Text`color:${({theme})=>theme.colors.white}; font-weight:600;`;

export const Button = ({title, onPress, loading}: any) => (
  <Btn onPress={onPress} activeOpacity={0.8}>
    {loading ? <ActivityIndicator/> : <BtnText>{title}</BtnText>}
  </Btn>
);
export default Button;
