import { registerUser } from "@/services/service";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";

export default function useRegister() {
  const navigate = useNavigate();

  const {
    mutate: signUp,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      navigate("/", {
        replace: true,
      });
    },
  });

  return { signUp, isPending, isError, error };
}
