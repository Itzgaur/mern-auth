import { verifyEmail } from "@/services/service";
import {
  Alert,
  Container,
  Flex,
  Spinner,
  Text,
  VStack,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";

export default function VerifyEmail() {
  const { code } = useParams();

  const { isPending, isSuccess, isError } = useQuery({
    queryKey: ["emailVerification", code],
    queryFn: () => {
      if (typeof code === "string") {
        return verifyEmail(code);
      }
      return Promise.reject(
        new Error("Verification code is missing")
      );
    },
  });

  return (
    <Flex minH="100vh" justify="center" mt={12}>
      <Container
        mx="auto"
        maxW="md"
        py={12}
        px={6}
        textAlign="center"
      >
        {" "}
        {isPending ? (
          <Spinner />
        ) : (
          <VStack align="center">
            <Alert.Root
              status={isSuccess ? "success" : "error"}
              w="fit-content"
              borderRadius={12}
            >
              <Alert.Content />
              {isSuccess
                ? "Email Verified!"
                : "Invalid Link"}
            </Alert.Root>
            {isError && (
              <Text color="gray.400">
                The link is either invalid or expired.{" "}
                <ChakraLink
                  as={Link}
                  to="/password/forgot"
                  replace
                >
                  Get a new link
                </ChakraLink>
              </Text>
            )}
            <ChakraLink as={Link} to="/" replace>
              Back to home
            </ChakraLink>
          </VStack>
        )}
      </Container>
    </Flex>
  );
}
