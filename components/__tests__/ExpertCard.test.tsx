import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ExpertCard } from "../ExpertCard";
import { Expert } from "../../types";

const mockExpert: Expert = {
  id: "exp-1",
  name: "Jane Doe",
  email: "jane@example.com",
  photo: "https://example.com/avatar.png",
  level: "advanced",
  fields: ["education", "health"],
  countries: ["Kenya", "Ghana", "Nigeria"],
  languages: [
    { language: "English", proficiency: "native" },
    { language: "French", proficiency: "professional" },
    { language: "Swahili", proficiency: "conversational" }
  ],
  education: [
    {
      degree: "M.Ed",
      institution: "Global University",
      year: 2015
    }
  ],
  experience: [
    {
      title: "Education Consultant",
      organization: "UNESCO",
      country: "Kenya",
      startDate: "2018-01-01",
      endDate: "2020-12-31",
      description: "Led regional training initiatives."
    }
  ],
  certifications: ["Certified Trainer"],
  rating: 4.7,
  projectsCompleted: 12,
  yearsOfExperience: 9
};

describe("ExpertCard", () => {
  it("renders expert details and emits view profile", async () => {
    const onViewProfile = vi.fn();
    const user = userEvent.setup();

    render(<ExpertCard expert={mockExpert} onViewProfile={onViewProfile} />);

    expect(
      screen.getByRole("heading", { name: mockExpert.name })
    ).toBeInTheDocument();
    expect(screen.getByText("고급")).toBeInTheDocument();
    expect(screen.getByText("교육")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "프로필 보기" }));

    expect(onViewProfile).toHaveBeenCalledTimes(1);
    expect(onViewProfile).toHaveBeenCalledWith(mockExpert);
  });
});
