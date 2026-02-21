import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

export const Title = styled.h1``;

export const Counter = styled.span`
  font-size: 48px;
  font-weight: bold;
  margin: 16px 0;
`;

export const CounterButton = styled.button`
  padding: 12px 24px;
  font-size: 18px;
  cursor: pointer;
  border: none;
  border-radius: 4px;
  background-color: #646cff;
  color: white;

  &:hover {
    background-color: #535bf2;
  }
`;
