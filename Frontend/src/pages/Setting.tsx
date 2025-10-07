import SessionCard from "@/features/sessions/SessionCard";
import useSession from "@/features/sessions/useSession";
import {
  Container,
  Heading,
  Spinner,
  Stack,
  Text,
} from "@chakra-ui/react";

export default function Settings() {
  const { isError, isPending, isSuccess, sessions } =
    useSession();

  return (
    <Container mt={16}>
      <Heading mb={6}>My Sessions</Heading>
      {isPending && <Spinner />}
      {isError && (
        <Text color="red.400">Failed to get sessions.</Text>
      )}
      {isSuccess && (
        <Stack spaceY={3} align="flex-start">
          {sessions &&
            sessions.map((session) => (
              <SessionCard
                key={session._id}
                session={session}
              />
            ))}
        </Stack>
      )}
    </Container>
  );
}
