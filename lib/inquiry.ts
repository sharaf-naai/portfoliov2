export const limits = { name: 120, email: 254, project: 5000 };

export function invalidField({ name, email, project }: Record<string, unknown>) {
  if (typeof name !== "string" || !name.trim() || name.length > limits.name || /[\r\n\0]/.test(name)) return "name";
  if (typeof email !== "string" || email.length > limits.email ||
    !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(email) ||
    email.startsWith(".") || email.includes("..") || email.includes(".@")) return "email";
  if (typeof project !== "string" || !project.trim() || project.length > limits.project || project.includes("\0")) return "project";
}
