import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  createApi,
  fetchBaseQuery,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

// 1. Interfaces for Type Safety
export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: "student" | "instructor" | "admin" | "super_admin";
}

interface AuthState {
  user: UserProfile | null;
  accessToken: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
};

// 2. Local Slice for Synchronous Identity Changes
export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: UserProfile; accessToken: string }>,
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.isAuthenticated = true;
    },
    logOutState: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setCredentials, logOutState } = authSlice.actions;

// 3. Custom Base Query Engine with Automatic Token Refresh (Axios Interceptor Alternative)
const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1",
  prepareHeaders: (headers, { getState }) => {
    // Dynamically inject the short-lived memory access token from our Redux global state
    const token = (getState() as { auth: AuthState }).auth.accessToken;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // Execute the initial request
  let result = await baseQuery(args, api, extraOptions);

  // If the server returns a 401 Unauthorized status, attempt background token rotation
  if (result.error && result.error.status === 401) {
    console.warn(
      "Access token expired. Initiating automatic token refresh sequence...",
    );

    // Attempt to invoke the HttpOnly cookie-based refresh token rotation endpoint
    const refreshResult = await baseQuery(
      {
        url: "/auth/refresh-token",
        method: "POST",
      },
      api,
      extraOptions,
    );

    if (refreshResult.data) {
      // Extract data payload returned by your dual-token JWT backend configuration
      const payload = refreshResult.data as {
        user: UserProfile;
        accessToken: string;
      };

      // Update our central Redux memory state with the new access token
      api.dispatch(setCredentials(payload));

      // Retry the original query that failed due to the 401 challenge
      result = await baseQuery(args, api, extraOptions);
    } else {
      // If the refresh token lookup fails (e.g., token expired or revoked), flush identity parameters
      console.error("Session expired. Evicting structural auth context state.");
      api.dispatch(logOutState());
    }
  }

  return result;
};

// 4. Base API Slice Initialization
export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["User", "Course", "Discussion"],
  endpoints: (builder) => ({
    // Added Register Mutation Engine
    register: builder.mutation({
      query: (userData) => ({
        url: "/auth/register",
        method: "POST",
        body: userData,
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // Automate explicit immediate login behavior right upon successful registration layout submission
          dispatch(setCredentials(data));
        } catch (err) {
          console.error("Registration endpoint synchronization pipeline failed:", err);
        }
      },
    }),
    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setCredentials(data));
        } catch (err) {
          console.error("Login action validation failed:", err);
        }
      },
    }),
    logoutServer: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        // Optimistically flush state parameters to guarantee UI safety
        dispatch(logOutState());
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("Network synchronization failure during logout:", err);
        }
      },
    }),
  }),
});

// Added useRegisterMutation here to export it for the registration layout forms
export const { 
  useRegisterMutation, 
  useLoginMutation, 
  useLogoutServerMutation 
} = apiSlice;