import { render, screen } from "@testing-library/react";
import { UserProfile } from "@/components/profile/UserProfile";

describe("UserProfile", () => {
  const mockUser = {
    name: "John Doe",
    email: "john.doe@example.com",
    image: "https://example.com/avatar.jpg",
  };

  it("renders user name and email", () => {
    render(<UserProfile user={mockUser} />);
    // Check heading contains the name
    expect(
      screen.getByRole("heading", { name: "John Doe" })
    ).toBeInTheDocument();
    // Check email appears (may appear multiple times)
    const emailElements = screen.getAllByText("john.doe@example.com");
    expect(emailElements.length).toBeGreaterThan(0);
    // Check name appears in details section (using getAllByText since it appears twice)
    const nameElements = screen.getAllByText("John Doe");
    expect(nameElements.length).toBe(2); // Once in heading, once in details
  });

  it("renders user image when provided", () => {
    render(<UserProfile user={mockUser} />);
    const image = screen.getByAltText("John Doe");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/avatar.jpg");
  });

  it("displays fallback text when name is not provided", () => {
    render(<UserProfile user={{ ...mockUser, name: null }} />);
    expect(screen.getByText("User")).toBeInTheDocument();
  });

  it("displays 'Not provided' for missing email", () => {
    render(<UserProfile user={{ ...mockUser, email: null }} />);
    expect(screen.getByText("Not provided")).toBeInTheDocument();
  });
});
