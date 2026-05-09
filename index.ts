interface User {
  type: "user";
  name: string;
  age: number;
  occupation: string;
}

interface Admin {
  type: "admin";
  name: string;
  age: number;
  role: string;
}

type Person = User | Admin;

const persons: Person[] = [
  { type: "user", name: "Alice", age: 25, occupation: "Software Engineer" },
  { type: "user", name: "Faith", age: 30, occupation: "System Administrator" },
  { type: "admin", name: "Tappi", age: 35, role: "Program Manager" },
];

function filterPersons(
  persons: Person[],
  personType: "user",
  criteria: Partial<Omit<User, "type">>,
): User[];

function filterPersons(
  persons: Person[],
  personType: "admin",
  criteria: Partial<Omit<Admin, "type">>,
): Admin[];

function filterPersons(
  persons: Person[],
  personType: "user" | "admin",
  criteria: Partial<Omit<User, "type">> | Partial<Omit<Admin, "type">>,
): User[] | Admin[] {
  return persons
    .filter((person): person is any => person.type === personType)
    .filter((person) => {
      return (Object.keys(criteria) as (keyof typeof criteria)[]).every(
        (key) => {
          const personValue = person[key];
          const criteriaValue = criteria[key];
          if (
            typeof personValue === "string" &&
            typeof criteriaValue === "string"
          ) {
            return personValue
              .toLowerCase()
              .includes(criteriaValue.toLowerCase());
          } // partial match for strings
          return personValue === criteriaValue; // exact match for non-string values
        },
      );
    });
}

const users = filterPersons(persons, "user", { occupation: "Engineer" });
const admins = filterPersons(persons, "admin", { role: "Program" });

console.log(users);
console.log(admins);

// PS :  My understanding of Partial<T> is that it makes all properties of T optional. e.g

// Without Partial — all fields are REQUIRED
// const user: User = {
//   name: 'Alice',  // required
//   age: 25,        // required
//   occupation: 'Engineer' // required
// }

// With Partial — all fields become OPTIONAL
// type PartialUser = Partial<User>
// This is equivalent to:
// {
//   name?: string; // optional
//   age?: number; // optional
//   occupation?: string; // optional
// }

// const partialUser: PartialUser = {
//   name: "Alice", // age and occupation are now optional
// };
