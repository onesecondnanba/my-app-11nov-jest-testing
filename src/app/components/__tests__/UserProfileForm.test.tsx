import { render, screen, fireEvent } from "@testing-library/react";
import UserProfileForm from "../UserProfileForm";

const mockFields = {
  nameLabel: { value: "Full Name" },
  emailLabel: { value: "Email Address" },
  ageLabel: { value: "Age" },
  countryLabel: { value: "Country" },
  extraDetailsLabel: { value: "Extra Details" },
  showExtraLabel: { value: "Provide extra info?" },
  submitButtonLabel: { value: "Submit" }
};

describe("UserProfileForm", () => {
  it("renders all fields and button", () => {
    render(<UserProfileForm fields={mockFields} onSubmit={jest.fn()} />);

    expect(screen.getByPlaceholderText("Enter name")).toBeInTheDocument();
    expect(screen.getByText("Submit")).toBeInTheDocument();
  });

  it("shows extra field when checkbox is checked", () => {
    render(<UserProfileForm fields={mockFields} onSubmit={jest.fn()} />);

    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);

    expect(screen.getByPlaceholderText("Enter extra details")).toBeInTheDocument();
  });

});