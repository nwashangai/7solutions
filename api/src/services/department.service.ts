
import type {
  DepartmentSummary,
  DepartmentSummaries,
  User
} from "../types/user";

interface DepartmentAccumulator {
  male: number;
  female: number;
  minAge: number;
  maxAge: number;
  hair: Record<string, number>;
  addressUser: Record<string, string>;
}

export function transformUsersByDepartment(
  users: User[]
): DepartmentSummaries {
  const departments = new Map<
    string,
    DepartmentAccumulator
  >();

  for (const user of users) {
    const department = user.company.department;

    let summary = departments.get(department);

    if (!summary) {
      summary = {
        male: 0,
        female: 0,
        minAge: Infinity,
        maxAge: -Infinity,
        hair: {},
        addressUser: {}
      };

      departments.set(department, summary);
    }

    if (user.gender === "male") {
      summary.male++;
    } else if (user.gender === "female") {
      summary.female++;
    }

    summary.minAge = Math.min(summary.minAge, user.age);
    summary.maxAge = Math.max(summary.maxAge, user.age);

    const hairColor = user.hair.color;

    summary.hair[hairColor] =
      (summary.hair[hairColor] ?? 0) + 1;

    const fullName = `${user.firstName}${user.lastName}`;

    summary.addressUser[fullName] =
      user.address.postalCode;
  }

  return Object.fromEntries(
    Array.from(departments, ([department, summary]) => [
      department,
      {
        male: summary.male,
        female: summary.female,
        ageRange: `${summary.minAge}-${summary.maxAge}`,
        hair: summary.hair,
        addressUser: summary.addressUser
      }
    ])
  );
}

export function transformUsersForDepartment(
  users: User[],
  department: string
): DepartmentSummary | undefined {
  const departmentUsers = users.filter(
    (user) => user.company.department === department
  );

  return transformUsersByDepartment(departmentUsers)[department];
}

