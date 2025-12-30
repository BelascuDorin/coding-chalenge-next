import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginButton } from "@/components/auth/LoginButton";
import * as nextAuth from "next-auth/react";

jest.mock("next-auth/react", () => ({
  signIn: jest.fn(),
}));

describe("LoginButton", () => {
  it("renders the login button with Google text", () => {
    render(<LoginButton />);
    expect(screen.getByText("Sign in with Google")).toBeInTheDocument();
  });

  it("calls signIn with google provider when clicked", async () => {
    const user = userEvent.setup();
    const signInMock = jest.spyOn(nextAuth, "signIn");

    render(<LoginButton />);
    const button = screen.getByText("Sign in with Google");
    await user.click(button);

    expect(signInMock).toHaveBeenCalledWith("google", {
      callbackUrl: "/profile",
    });
  });
});

