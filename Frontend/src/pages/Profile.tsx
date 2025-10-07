import useAuth from "@/features/auth/useAuth";
import {
  Alert,
  Center,
  Heading,
  Text,
} from "@chakra-ui/react";

export default function Profile() {
  const { user } = useAuth();

  const { email, verified, createdAt } = user;

  return (
    <Center flexDir={"column"} mt={16}>
      <Heading>My Account</Heading>
      {!verified && (
        <Alert.Root
          status={"warning"}
          w={"fit-content"}
          px={"9"}
          mt={"2"}
        >
          <Alert.Content>
            Please verify your email!
          </Alert.Content>
        </Alert.Root>
      )}

      <Text color="white" mb={2}>
        Email:{" "}
        <Text as="span" color="gray.300">
          {email}
        </Text>
      </Text>
      <Text color="white">
        Created on{" "}
        <Text as="span" color="gray.300">
          {new Date(createdAt).toLocaleDateString("en-US")}
        </Text>
      </Text>
    </Center>
  );
}
