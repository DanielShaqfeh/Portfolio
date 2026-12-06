// Smoothly scrolls to a section without changing the address bar, which always stays on the home URL.
export function goToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
