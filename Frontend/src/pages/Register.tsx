import RegisterForm from "@/features/auth/RegisterForm";
import {
  Box,
  Container,
  Flex,
  Heading,
} from "@chakra-ui/react";

export default function Register() {
  return (
    <Flex minH="100vh" align="center" justify="center">
      <Container
        mx="auto"
        maxW="md"
        py={12}
        px={6}
        textAlign="center"
      >
        <Heading fontSize="4xl" mb={8}>
          Create an account
        </Heading>
        <Box
          rounded="lg"
          bg="gray.700"
          boxShadow="lg"
          p={8}
        >
          <RegisterForm />
        </Box>
      </Container>
    </Flex>
  );
}
