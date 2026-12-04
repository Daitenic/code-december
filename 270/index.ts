type User = { title: string; age: number; hobby: string[] };

function createUser(title: string, age: number, hobby: string[]): User {
  return { title, age, hobby };
}

const createUserV2 = (title: string, age: number, hobby: string[]): User => {
  return { title, age, hobby };
};

// ------

function logUser(user: User): void {
  console.log(`USER: ${user.title}, ${user.age}, ${user.hobby.join("|")}`);
}

const user1: User = createUser("Nick", 15, []);
const user2: User = createUser("Max", 15, []);
const user3: User = createUser("Ivan", 15, []);

logUser(user1);
logUser(user2);
logUser(user3);
