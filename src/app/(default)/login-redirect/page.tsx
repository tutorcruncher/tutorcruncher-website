import { Metadata } from "next/types";

import { formatMetaData } from "@/helpers/metaData";

import { LoginRedirect } from "./login-redirect";

export async function generateMetadata(): Promise<Metadata> {
  return formatMetaData(
    "TutorCruncher Login",
    "Log in to your TutorCruncher account to manage lessons, clients, tutors and invoices. Tutors, clients, students and admins all sign in here.",
    "https://tutorcruncher.com/login-redirect",
  );
}

const LoginRedirectPage = () => <LoginRedirect />;

export default LoginRedirectPage;
