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
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("john.doe@example.com")).toBeInTheDocument();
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

