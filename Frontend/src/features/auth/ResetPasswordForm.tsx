import { resetPassword } from "@/services/service";
import {
  Button,
  Field,
  Input,
  Link as ChakraLink,
  Stack,
  Text,
  Box,
  Heading,
  Alert,
} from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router";

export default function ResetPasswordForm({ code }) {
  const [password, setPassword] = useState("");

  const {
    mutate: resetUserPassword,
    isPending,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: resetPassword,
  });

  return (
    <>
      <Heading fontSize="4xl" mb={8}>
        Reset your password
      </Heading>
      <Box rounded="lg" bg="gray.700" boxShadow="lg" p={8}>
        {isError && (
          <Box mb={3} color="red.400">
            {error.message || "An error occurred"}
          </Box>
        )}
        <Stack>
          {isSuccess ? (
            <Box>
              <Alert.Root>
                <Alert.Content>
                  Password updated successfully!
                  <ChakraLink as={Link} to="/login" replace>
                    Sign in
                  </ChakraLink>
                </Alert.Content>
              </Alert.Root>
            </Box>
          ) : (
            <>
              <Field.Root id="email">
                <Field.Label>New Password</Field.Label>
                <Input
                  type="password"
                  autoFocus
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />
              </Field.Root>
              <Button
                my={2}
                loading={isPending}
                disabled={!password || password.length < 6}
                onClick={() =>
                  resetUserPassword({
                    password,
                    verificationCode: code,
                  })
                }
              >
                Reset Password
              </Button>
            </>
          )}
        </Stack>
      </Box>
    </>
  );
}
