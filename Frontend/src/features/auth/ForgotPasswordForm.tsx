import { forgotPassword } from "@/services/service";
import {
  Button,
  Field,
  Input,
  Link as ChakraLink,
  Stack,
  Text,
  Box,
  Alert,
} from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");

  const {
    mutate: sendPasswordReset,
    isPending,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: forgotPassword,
  });

  return (
    <Box rounded="lg" bg="gray.700" boxShadow="lg" p={8}>
      {isError && (
        <Box mb={3} color="red.400">
          {error.message || "An error occurred"}
        </Box>
      )}
      <Stack>
        {isSuccess ? (
          <Alert.Root>
            <Alert.Content>
              Email sent! Check your inbox for further
              instructions.
            </Alert.Content>
          </Alert.Root>
        ) : (
          <>
            <Field.Root id="email">
              <Field.Label>Email address</Field.Label>
              <Input
                type="email"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field.Root>

            <Button
              my={2}
              loading={isPending}
              disabled={!email}
              onClick={() => sendPasswordReset(email)}
            >
              Reset Password
            </Button>
            <Text fontSize="sm" color="text.muted">
              Go back to{" "}
              <ChakraLink as={Link} to="/login">
                Log in
              </ChakraLink>
              &nbsp;or&nbsp;
              <ChakraLink as={Link} to="/register" replace>
                Sign up
              </ChakraLink>
            </Text>
          </>
        )}
      </Stack>
    </Box>
  );
}
