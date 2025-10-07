import {
  Box,
  Field,
  Input,
  Stack,
  Link as ChakraLink,
  Button,
  Text,
} from "@chakra-ui/react";
import useRegister from "./useRegister";
import { useState } from "react";
import { Link } from "react-router";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");
  const { isError, isPending, signUp, error } =
    useRegister();

  const handleKeyDown = (
    e: KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter" && password.length >= 6) {
      signUp({ email, password, confirmPassword });
    }
  };
  return (
    <>
      {isError && (
        <Box mb={3} color="red.400">
          {error?.message}
        </Box>
      )}
      <Stack>
        <Field.Root id="email">
          <Field.Label>Email address</Field.Label>
          <Input
            type="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field.Root>
        <Field.Root id="password">
          <Field.Label>Password</Field.Label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Text
            color="text.muted"
            fontSize="xs"
            textAlign="left"
            mt={2}
          >
            - Must be at least 6 characters long.
          </Text>
        </Field.Root>
        <Field.Root id="confirmPassword">
          <Field.Label>Confirm Password</Field.Label>
          <Input
            type="password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(e.target.value)
            }
            onKeyDown={handleKeyDown}
          />
        </Field.Root>

        <Button
          my={2}
          loading={isPending}
          disabled={
            !email ||
            password.length < 6 ||
            password.length !== confirmPassword.length
          }
          onClick={() =>
            signUp({ email, password, confirmPassword })
          }
        >
          Create Account
        </Button>
        <Text fontSize="sm" color="text.muted">
          Already have an account?{" "}
          <ChakraLink as={Link} to="/login">
            Log in
          </ChakraLink>
        </Text>
      </Stack>
    </>
  );
}
