import { ENDPOINTS } from "@/constants/endpoints";
import { http, unwrap } from "@/lib/axios";
import type {
  ApiResponse,
  SignupRequestDTO,
  UserDTO,
  UserLoginDTO,
  VoidApiResponse,
} from "@/types";

export const authService = {
  /** POST /auth/signup → ApiResponse<Void> */
  signup(payload: SignupRequestDTO): Promise<VoidApiResponse> {
    return unwrap(http.post<VoidApiResponse>(ENDPOINTS.auth.signup, payload));
  },

  /** POST /auth/login → ApiResponse<UserDTO> (also creates the HttpSession) */
  login(payload: UserLoginDTO): Promise<ApiResponse<UserDTO>> {
    return unwrap(http.post<ApiResponse<UserDTO>>(ENDPOINTS.auth.login, payload));
  },

  /** GET /auth/logout → ApiResponse<UserDTO> (result is null) */
  logout(): Promise<VoidApiResponse> {
    return unwrap(http.get<VoidApiResponse>(ENDPOINTS.auth.logout));
  },
};
