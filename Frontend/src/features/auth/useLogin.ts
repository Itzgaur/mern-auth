import { loginUser } from "@/services/service";
import { useMutation } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router";

export default function useLogin() {
  const location = useLocation();
  const navigate = useNavigate();

  const redirectUrl = location.state?.redirectUrl || "/";

  const {
    mutate: signIn,
    isPending,
    isError,
  } = useMutation({
    mutationFn: loginUser,
    onSuccess: () => {
      navigate(redirectUrl, {
        replace: true,
      });
    },
  });

  return { signIn, isPending, isError };
}
