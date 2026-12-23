export type ListItem = { label?: string; text: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: ListItem[] }
  | { type: "modules"; items: { title: string; points: string[] }[] };

export type Kind = "service" | "product" | "package";

export type Featured = {
  id: number;
  position: number;
  name: string;
  subtitle: string;
  url: string | null;
  image: string;
};

export type ProjectCategory = "higher" | "school" | "health" | "public" | "org" | "business";

export type Project = {
  id: number;
  position: number;
  name: string;
  url: string | null;
  image: string;
  category: ProjectCategory;
  description?: string;
};

export type Offering = {
  id: number;
  kind: Kind;
  slug: string;
  groupName: string;
  title: string;
  summary: string;
  image: string | null;
  blocks: Block[];
  position: number;
  homePosition: number | null;
};

export type Stat = { id: number; position: number; label: string; value: number };

export type ProjectPage = { items: Project[]; total: number; page: number; pageSize: number; hasMore: boolean };

/** Payload accepted by the admin create/update endpoints. */
export type ProjectInput = {
  name: string;
  url: string | null;
  image: string;
  category: ProjectCategory;
  position: number;
  description?: string;
};

export type AdminUser = { name: string; username: string; email?: string };
export type AdminSession = { token: string; user: AdminUser };

export type Enquiry = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  interest: string | null;
  message: string;
  createdAt: string;
};
