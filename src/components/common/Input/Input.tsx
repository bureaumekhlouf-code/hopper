import React from 'react';
import styled from 'styled-components/native';
const Wrap = styled.View`margin-bottom:${({theme})=>theme.spacing.sm}px;`;
const Field = styled.TextInput`padding:${({theme})=>theme.spacing.sm}px; background-color:${({theme})=>theme.colors.white}; border-radius:${({theme})=>theme.borderRadius.sm}px; border:1px solid ${({theme})=>theme.colors.border};`;
export const Input = (props:any) => <Wrap><Field {...props}/></Wrap>;
export default Input;
