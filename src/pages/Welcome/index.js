import React, { useState } from 'react';

import { Container, Title, Counter, CounterButton } from './styles';

export default function Welcome() {
  const [count, setCount] = useState(0);

  return (
    <Container>
      <Title>Welcome to Create React App Default template!</Title>
      <Counter>{count}</Counter>
      <CounterButton onClick={() => setCount(count + 1)}>
        Click me
      </CounterButton>
    </Container>
  );
}
