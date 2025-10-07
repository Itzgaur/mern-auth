import ResetPasswordForm from "@/features/auth/ResetPasswordForm";
import {
  Alert,
  Container,
  Flex,
  Stack,
  Text,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { Link, useSearchParams } from "react-router";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const code = searchParams.get("code");
  const exp = searchParams.get("exp");
  const now = Date.now();

  const isLinkValid = exp && Number(exp) > now;
  return (
    <Flex minH="100vh" align="center" justify="center">
      <Container
        mx="auto"
        maxW="md"
        py={12}
        px={6}
        textAlign="center"
      >
        {isLinkValid ? (
          <ResetPasswordForm code={code} />
        ) : (
          <Stack>
            <Alert.Root>
              <Alert.Content>
                Invalid Link
                <Text color="gray.400">
                  The link is either invalid or expired.
                </Text>
                <ChakraLink
                  as={Link}
                  to="/password/forgot"
                  replace
                >
                  Request a new password reset link
                </ChakraLink>
              </Alert.Content>
            </Alert.Root>
          </Stack>
        )}
      </Container>
    </Flex>
  );
}
