import React from 'react';
import styled from 'styled-components/native';
const Container = styled.View`flex:1;align-items:center;justify-content:center;background-color:${({theme})=>theme.colors.primary};`;
import { Text } from 'react-native';
export default function SplashScreen(){ return <Container><Text style={{color:'white',fontSize:28}}>Hopper</Text></Container>; }
