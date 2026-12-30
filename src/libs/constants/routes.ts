export const route: any = {
  home: "/",

  signUp: process.env.NEXT_PUBLIC_SIGN_UP_URL,
  signIn: process.env.NEXT_PUBLIC_SIGN_IN_URL,
} as const;

export const searchParamsKey = {
  redirectUrl: "redirect_url",
} as const;
