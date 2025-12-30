import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LogoutButton } from "@/components/auth/LogoutButton";
import * as nextAuth from "next-auth/react";

jest.mock("next-auth/react", () => ({
  signOut: jest.fn(),
}));

describe("LogoutButton", () => {
  it("renders the logout button", () => {
    render(<LogoutButton />);
    expect(screen.getByText("Logout")).toBeInTheDocument();
  });

  it("calls signOut with callbackUrl when clicked", async () => {
    const user = userEvent.setup();
    const signOutMock = jest.spyOn(nextAuth, "signOut");

    render(<LogoutButton />);
    const button = screen.getByText("Logout");
    await user.click(button);

    expect(signOutMock).toHaveBeenCalledWith({ callbackUrl: "/login" });
  });
});

