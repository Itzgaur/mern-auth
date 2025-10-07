import {
  Button,
  Field,
  Input,
  Link as ChakraLink,
  Stack,
  Text,
  Box,
} from "@chakra-ui/react";
import { useState } from "react";
import { Link } from "react-router";
import useLogin from "./useLogin";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { signIn, isError, isPending } = useLogin();

  const handleKeyDown = (
    e: KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter" && password.length >= 6) {
      signIn({ email, password });
    }
  };

  return (
    <>
      {isError && (
        <Box mb={3} color="red.400">
          Invalid email or password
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
            onKeyDown={handleKeyDown}
          />
        </Field.Root>

        <ChakraLink
          as={Link}
          to="/password/forgot"
          fontSize="sm"
          textAlign={{
            base: "center",
            sm: "right",
          }}
        >
          Forgot password?
        </ChakraLink>
        <Button
          my={2}
          loading={isPending}
          disabled={password.length < 6}
          onClick={() => signIn({ email, password })}
        >
          Sign in
        </Button>
        <Text fontSize="sm" color="text.muted">
          Don&apos;t have an account?{" "}
          <ChakraLink as={Link} to="/register">
            Sign up
          </ChakraLink>
        </Text>
      </Stack>
    </>
  );
}
