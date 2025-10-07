import { getCurrentUser } from "@/services/service";
import { useQuery } from "@tanstack/react-query";

export const AUTH = "auth";

export default function useAuth() {
  const { data: user, ...rest } = useQuery({
    queryKey: [AUTH],
    queryFn: getCurrentUser,
  });

  return {
    user,
    ...rest,
  };
}
