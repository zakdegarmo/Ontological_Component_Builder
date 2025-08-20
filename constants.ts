
import { OntologicalComponentSpec } from './types';

export const DEFAULT_SPEC: OntologicalComponentSpec = {
  prefLabel: "UserProfileCard",
  definition: "A card component to display a user's profile information, including an avatar, name, handle, and a short bio.",
  unity: "The component's core purpose is to provide a single, unified, and visually appealing representation of a user's identity at a glance.",
  logic: "It must accept a 'user' object as a prop. It should display the user's avatar image, full name, and username (handle). If a bio is provided, it should be displayed; otherwise, that section should be hidden. The entire card should be a link to the user's profile page.",
  resonance: "The component must use the application's standard design tokens for colors, fonts, and spacing. It should have rounded corners and a subtle box-shadow to fit in with other card-like elements in the UI.",
  improvement: "This component improves upon a simple text list of users by providing a richer, more visual, and instantly recognizable presentation of user information, enhancing user engagement.",
  existence: "This component brings a formal 'User' entity into visual existence within the application's UI, making an abstract data object tangible to the end-user.",
  mastery: "This demonstrates mastery of component composition by combining image, text, and layout elements into a reusable and prop-driven module that is both functional and aesthetically pleasing."
};
