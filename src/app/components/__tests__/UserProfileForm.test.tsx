import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import UserProfileForm from "../UserProfileForm";

// Mock Sitecore field data
const mockFields = {
  nameLabel: { value: "Name" },
  emailLabel: { value: "Email" },
  ageLabel: { value: "Age" },
  countryLabel: { value: "Country" },
  extraDetailsLabel: { value: "Extra Details" },
  showExtraLabel: { value: "Show Extra Information" },
  submitButtonLabel: { value: "Submit" },
};

describe("UserProfileForm Component", () => {
  describe("Rendering", () => {
    it("should render component successfully with all default visible fields", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      // Check all labels are present
      expect(screen.getByText("Name")).toBeInTheDocument();
      expect(screen.getByText("Email")).toBeInTheDocument();
      expect(screen.getByText("Age")).toBeInTheDocument();
      expect(screen.getByText("Country")).toBeInTheDocument();
      expect(screen.getByText("Show Extra Information")).toBeInTheDocument();
      expect(screen.getByText("Submit")).toBeInTheDocument();
    });

    it("should render all input fields with correct placeholders", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      expect(screen.getByPlaceholderText("Enter name")).toBeInTheDocument();
      expect(screen.getByPlaceholderText("Enter email")).toBeInTheDocument();
      expect(screen.getByPlaceholderText("Enter age")).toBeInTheDocument();
      expect(screen.getByPlaceholderText("Enter country")).toBeInTheDocument();
    });

    it("should render checkbox for showing extra information", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toBeInTheDocument();
      expect(checkbox).not.toBeChecked();
    });

    it("should NOT render extra details field by default", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      expect(screen.queryByPlaceholderText("Enter extra details")).not.toBeInTheDocument();
    });
  });

  describe("User Interactions", () => {
    it("should update name field when user types", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const nameInput = screen.getByPlaceholderText("Enter name") as HTMLInputElement;
      fireEvent.change(nameInput, { target: { value: "John Doe" } });

      expect(nameInput.value).toBe("John Doe");
    });

    it("should update email field when user types", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const emailInput = screen.getByPlaceholderText("Enter email") as HTMLInputElement;
      fireEvent.change(emailInput, { target: { value: "john@example.com" } });

      expect(emailInput.value).toBe("john@example.com");
    });

    it("should update age field when user types", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const ageInput = screen.getByPlaceholderText("Enter age") as HTMLInputElement;
      fireEvent.change(ageInput, { target: { value: "30" } });

      expect(ageInput.value).toBe("30");
    });

    it("should update country field when user types", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const countryInput = screen.getByPlaceholderText("Enter country") as HTMLInputElement;
      fireEvent.change(countryInput, { target: { value: "USA" } });

      expect(countryInput.value).toBe("USA");
    });
  });

  describe("Dynamic Conditional UI - Show Extra Information", () => {
    it("should display extra details field when checkbox is checked", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      // Initially, extra details should NOT be visible
      expect(screen.queryByPlaceholderText("Enter extra details")).not.toBeInTheDocument();

      // Click the checkbox
      const checkbox = screen.getByRole("checkbox");
      fireEvent.click(checkbox);

      // Now extra details should be visible
      expect(screen.getByPlaceholderText("Enter extra details")).toBeInTheDocument();
      expect(screen.getByText("Extra Details")).toBeInTheDocument();
    });

    it("should hide extra details field when checkbox is unchecked", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const checkbox = screen.getByRole("checkbox");

      // Check the checkbox first
      fireEvent.click(checkbox);
      expect(screen.getByPlaceholderText("Enter extra details")).toBeInTheDocument();

      // Uncheck it
      fireEvent.click(checkbox);
      expect(screen.queryByPlaceholderText("Enter extra details")).not.toBeInTheDocument();
    });

    it("should update extra field when user types after showing", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const checkbox = screen.getByRole("checkbox");
      fireEvent.click(checkbox);

      const extraInput = screen.getByPlaceholderText("Enter extra details") as HTMLInputElement;
      fireEvent.change(extraInput, { target: { value: "Some extra info" } });

      expect(extraInput.value).toBe("Some extra info");
    });
  });

  describe("Form Validation", () => {
    it("should show alert if name is empty on submit", () => {
      const mockSubmit = jest.fn();
      const alertSpy = jest.spyOn(window, "alert").mockImplementation(() => {});

      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const emailInput = screen.getByPlaceholderText("Enter email") as HTMLInputElement;
      fireEvent.change(emailInput, { target: { value: "john@example.com" } });

      const submitButton = screen.getByRole("button", { name: "Submit" });
      fireEvent.click(submitButton);

      expect(alertSpy).toHaveBeenCalledWith("Name and Email required!");
      expect(mockSubmit).not.toHaveBeenCalled();

      alertSpy.mockRestore();
    });

    it("should show alert if email is empty on submit", () => {
      const mockSubmit = jest.fn();
      const alertSpy = jest.spyOn(window, "alert").mockImplementation(() => {});

      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const nameInput = screen.getByPlaceholderText("Enter name") as HTMLInputElement;
      fireEvent.change(nameInput, { target: { value: "John Doe" } });

      const submitButton = screen.getByRole("button", { name: "Submit" });
      fireEvent.click(submitButton);

      expect(alertSpy).toHaveBeenCalledWith("Name and Email required!");
      expect(mockSubmit).not.toHaveBeenCalled();

      alertSpy.mockRestore();
    });

    it("should show alert if both name and email are empty", () => {
      const mockSubmit = jest.fn();
      const alertSpy = jest.spyOn(window, "alert").mockImplementation(() => {});

      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const submitButton = screen.getByRole("button", { name: "Submit" });
      fireEvent.click(submitButton);

      expect(alertSpy).toHaveBeenCalledWith("Name and Email required!");
      expect(mockSubmit).not.toHaveBeenCalled();

      alertSpy.mockRestore();
    });
  });

  describe("Form Submission", () => {
    it("should call onSubmit with correct form data when valid", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const nameInput = screen.getByPlaceholderText("Enter name");
      const emailInput = screen.getByPlaceholderText("Enter email");
      const ageInput = screen.getByPlaceholderText("Enter age");
      const countryInput = screen.getByPlaceholderText("Enter country");

      fireEvent.change(nameInput, { target: { value: "John Doe" } });
      fireEvent.change(emailInput, { target: { value: "john@example.com" } });
      fireEvent.change(ageInput, { target: { value: "30" } });
      fireEvent.change(countryInput, { target: { value: "USA" } });

      const submitButton = screen.getByRole("button", { name: "Submit" });
      fireEvent.click(submitButton);

      expect(mockSubmit).toHaveBeenCalledWith({
        name: "John Doe",
        email: "john@example.com",
        age: "30",
        country: "USA",
        extra: "",
      });
    });

    it("should include extra field in submission when provided", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const nameInput = screen.getByPlaceholderText("Enter name");
      const emailInput = screen.getByPlaceholderText("Enter email");
      const checkbox = screen.getByRole("checkbox");

      fireEvent.change(nameInput, { target: { value: "John Doe" } });
      fireEvent.change(emailInput, { target: { value: "john@example.com" } });

      fireEvent.click(checkbox);

      const extraInput = screen.getByPlaceholderText("Enter extra details");
      fireEvent.change(extraInput, { target: { value: "Extra information" } });

      const submitButton = screen.getByRole("button", { name: "Submit" });
      fireEvent.click(submitButton);

      expect(mockSubmit).toHaveBeenCalledWith({
        name: "John Doe",
        email: "john@example.com",
        age: "",
        country: "",
        extra: "Extra information",
      });
    });

    it("should prevent default form submission behavior", () => {
      const mockSubmit = jest.fn();
      render(<UserProfileForm fields={mockFields} onSubmit={mockSubmit} />);

      const nameInput = screen.getByPlaceholderText("Enter name");
      const emailInput = screen.getByPlaceholderText("Enter email");

      fireEvent.change(nameInput, { target: { value: "John Doe" } });
      fireEvent.change(emailInput, { target: { value: "john@example.com" } });

      const form = screen.getByRole("button", { name: "Submit" }).closest("form");
      const submitEvent = new Event("submit", { bubbles: true, cancelable: true });
      const preventDefaultSpy = jest.spyOn(submitEvent, "preventDefault");

      fireEvent.submit(form!);

      expect(preventDefaultSpy).toHaveBeenCalled();
    });
  });
});
