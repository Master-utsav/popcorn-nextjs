import { ENDPOINTS } from "@/constants/endpoints";
import { http, unwrap } from "@/lib/axios";
import type { ApiResponse, UserDTO, UserUpdateDTO, VoidApiResponse } from "@/types";

export const userService = {
  /** GET /user/{id} → ApiResponse<UserDTO> */
  getById(id: number): Promise<ApiResponse<UserDTO>> {
    return unwrap(http.get<ApiResponse<UserDTO>>(ENDPOINTS.user.byId(id)));
  },

  /** PATCH /user/{id} → ApiResponse<UserDTO> */
  update(id: number, payload: UserUpdateDTO): Promise<ApiResponse<UserDTO>> {
    return unwrap(http.patch<ApiResponse<UserDTO>>(ENDPOINTS.user.byId(id), payload));
  },

  /** DELETE /user/{id} → ApiResponse<Void> */
  remove(id: number): Promise<VoidApiResponse> {
    return unwrap(http.delete<VoidApiResponse>(ENDPOINTS.user.byId(id)));
  },
};
