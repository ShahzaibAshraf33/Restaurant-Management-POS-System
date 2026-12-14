import type {
  ApiResponse,
  ContactMessageInput,
  ContactMessageProfile,
  RegisterRestaurantInput,
  RegisterRestaurantResponse,
  ResendSignupOtpInput,
  SignupOtpDispatch,
  SubscriptionPlanProfile,
  VerifySignupOtpInput,
} from '@restaurant/shared';
import { apiSlice } from './apiSlice';

/**
 * Endpoints that are reachable without an account: the public pricing catalog,
 * the contact form, and the restaurant sign-up — which emails an OTP first and
 * only creates the workspace once the owner confirms the code.
 */
export const publicApi = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    listPlans: build.query<SubscriptionPlanProfile[], void>({
      query: () => ({ url: '/v1/public/plans', method: 'GET' }),
      transformResponse: (
        response: ApiResponse<{ plans: SubscriptionPlanProfile[] }>,
      ) => response.data!.plans,
    }),
    requestSignupOtp: build.mutation<SignupOtpDispatch, RegisterRestaurantInput>({
      query: (body) => ({ url: '/v1/public/register/otp', method: 'POST', data: body }),
      transformResponse: (response: ApiResponse<SignupOtpDispatch>) => response.data!,
    }),
    verifySignupOtp: build.mutation<RegisterRestaurantResponse, VerifySignupOtpInput>({
      query: (body) => ({ url: '/v1/public/register/verify', method: 'POST', data: body }),
      transformResponse: (response: ApiResponse<RegisterRestaurantResponse>) => response.data!,
      // The response sets the session cookies, so `me` must be refetched for
      // the route guards to see the brand-new owner (same as `login`).
      invalidatesTags: [{ type: 'Me' }],
    }),
    resendSignupOtp: build.mutation<SignupOtpDispatch, ResendSignupOtpInput>({
      query: (body) => ({ url: '/v1/public/register/resend', method: 'POST', data: body }),
      transformResponse: (response: ApiResponse<SignupOtpDispatch>) => response.data!,
    }),
    submitContactMessage: build.mutation<ContactMessageProfile, ContactMessageInput>({
      query: (body) => ({ url: '/v1/public/contact', method: 'POST', data: body }),
      transformResponse: (response: ApiResponse<{ message: ContactMessageProfile }>) => response.data!.message,
    }),
  }),
});

export const {
  useListPlansQuery,
  useRequestSignupOtpMutation,
  useVerifySignupOtpMutation,
  useResendSignupOtpMutation,
  useSubmitContactMessageMutation,
} = publicApi;
