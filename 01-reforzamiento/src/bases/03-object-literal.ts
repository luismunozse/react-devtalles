interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address: {
        postalCode: string;
        city: string;
    }
}

const ironman: Person = {
    firstName: "Tony Stark",
    lastName: "",
    age: 0,
    address: {
        postalCode: 'ABC-123',
        city: 'New York'
    }
};

/* const spiderman = structuredClone(ironman);

spiderman.firstName = 'Peter';
spiderman.lastName = 'Parker';
spiderman.age = 22;
spiderman.address.city = 'Lima';

console.log(ironman,spiderman) */

console.log(ironman);

