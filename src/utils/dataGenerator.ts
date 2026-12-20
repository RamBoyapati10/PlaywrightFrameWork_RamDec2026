export function uniqueToken(prefix = 'qa'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function syntheticUser(prefix = 'qa') {
  const token = uniqueToken(prefix);
  return {
    name: `QA ${token}`,
    email: `${token}@example.com`,
    password: 'SyntheticPass123!',
  };
}
