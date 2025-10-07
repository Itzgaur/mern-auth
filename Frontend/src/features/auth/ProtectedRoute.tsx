import { Box, Center, Spinner } from "@chakra-ui/react";
import useAuth from "./useAuth";
import { Navigate, Outlet } from "react-router";
import UserMenu from "./UserMenu";

export default function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  return isLoading ? (
    <Center w="100vw" h="90vh" flexDir="column">
      <Spinner />
    </Center>
  ) : user ? (
    <Box p={4} minH="100vh">
      <UserMenu />
      <Outlet />
    </Box>
  ) : (
    <Navigate
      to="/login"
      replace
      state={{
        redirectUrl: window.location.pathname,
      }}
    />
  );
}
