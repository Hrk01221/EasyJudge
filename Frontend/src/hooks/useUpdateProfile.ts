import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfileInfo } from "../api/profile";

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfileInfo,

    onSuccess: (data) => {
      queryClient.setQueryData(["profile"], data);
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
};