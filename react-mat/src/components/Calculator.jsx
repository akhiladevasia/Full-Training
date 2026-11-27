import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
  Divider,
} from '@mui/material';

export default function Calculator() {
  const [firstNumber, setFirstNumber] = useState('');
  const [secondNumber, setSecondNumber] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();

    // Basic validation so empty inputs don't produce NaN
    if (firstNumber.trim() === '' || secondNumber.trim() === '') {
      setError('Please enter both numbers.');
      setResult(null);
      return;
    }

    const sum = Number(firstNumber) + Number(secondNumber);
    setError('');
    setResult(sum);
  };

  const handleReset = () => {
    setFirstNumber('');
    setSecondNumber('');
    setResult(null);
    setError('');
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h5" fontWeight={600} gutterBottom>
          Simple Addition
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Enter two numbers below to calculate their sum.
        </Typography>

        <form onSubmit={handleAdd}>
          <Stack spacing={2.5}>
            <TextField
              label="First Number"
              type="number"
              variant="outlined"
              fullWidth
              value={firstNumber}
              onChange={(e) => setFirstNumber(e.target.value)}
            />

            <TextField
              label="Second Number"
              type="number"
              variant="outlined"
              fullWidth
              value={secondNumber}
              onChange={(e) => setSecondNumber(e.target.value)}
            />

            <Stack direction="row" spacing={2}>
              <Button type="submit" variant="contained" fullWidth>
                Add
              </Button>
              <Button
                type="button"
                variant="outlined"
                color="secondary"
                fullWidth
                onClick={handleReset}
              >
                Clear
              </Button>
            </Stack>
          </Stack>
        </form>

        {(error || result !== null) && <Divider sx={{ my: 3 }} />}

        {error && <Alert severity="warning">{error}</Alert>}

        {result !== null && (
          <Alert severity="success">
            Result: <strong>{result}</strong>
          </Alert>
        )}
      </Paper>
    </Container>
  );
}
