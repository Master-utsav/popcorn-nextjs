import { ENDPOINTS } from "@/constants/endpoints";
import { http, unwrap } from "@/lib/axios";
import type {
  ApiResponse,
  MovieDTO,
  MovieRequestDTO,
  MovieResponseDTO,
  VoidApiResponse,
} from "@/types";

export const movieService = {
  /** GET /movie → ApiResponse<Iterator<MovieDTO>> (serialized as array) */
  getAll(): Promise<ApiResponse<MovieResponseDTO[]>> {
    return unwrap(http.get<ApiResponse<MovieResponseDTO[]>>(ENDPOINTS.movie.root));
  },

  /** GET /movie/{pageNumber}/{size} */
  getPage(pageNumber: number, size: number): Promise<ApiResponse<MovieResponseDTO[]>> {
    return unwrap(
      http.get<ApiResponse<MovieResponseDTO[]>>(ENDPOINTS.movie.page(pageNumber, size)),
    );
  },

  /** POST /movie → ApiResponse<MovieDTO> */
  create(payload: MovieRequestDTO): Promise<ApiResponse<MovieDTO>> {
    return unwrap(http.post<ApiResponse<MovieDTO>>(ENDPOINTS.movie.root, payload));
  },

  /** PATCH /movie/{id} → ApiResponse<MovieDTO> */
  update(id: number, payload: Partial<MovieRequestDTO>): Promise<ApiResponse<MovieDTO>> {
    return unwrap(http.patch<ApiResponse<MovieDTO>>(ENDPOINTS.movie.byId(id), payload));
  },

  /** DELETE /movie/{id} → ApiResponse<Void> */
  remove(id: number): Promise<VoidApiResponse> {
    return unwrap(http.delete<VoidApiResponse>(ENDPOINTS.movie.byId(id)));
  },
};
