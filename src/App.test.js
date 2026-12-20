import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import store from "./Store/store";
import App from "./App";

test("shows current experience and links to the resume and featured projects", () => {
  render(<Provider store={store}><App /></Provider>);
  expect(screen.getByRole("heading", { name: "Software Engineer I" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /view my resume/i })).toHaveAttribute("href", "/Harshit-Saxena-Resume.pdf");
  for (const [title, repo] of [["Trainlytix", "Trainlytix-1"], ["SimplyFly", "simply_fly"]]) {
    expect(screen.getByRole("link", { name: title + " on GitHub" }))
      .toHaveAttribute("href", "https://github.com/harsh-na/" + repo);
  }
  for (const link of screen.getByRole("navigation").querySelectorAll("a")) {
    expect(document.getElementById(link.hash.slice(1))).toBeInTheDocument();
  }
});
