import { getSessions } from "@/services/service";
import { useQuery } from "@tanstack/react-query";

export default function useSession() {
  const {
    data: sessions = [],
    isPending,
    isError,
    isSuccess,
  } = useQuery({
    queryKey: ["SESSIONS"],
    queryFn: getSessions,
  });

  return { sessions, isPending, isError, isSuccess };
}
