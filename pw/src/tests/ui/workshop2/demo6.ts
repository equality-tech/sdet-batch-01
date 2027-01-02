// let mp = new Map<string, string | number>();

// mp.set("fname", "basheer");
// mp.set("lname", "mohammad");
// mp.set("city", "hyd");
// mp.set("prof", "sdet");
// mp.set("phone", 4545456);

// console.log(mp);

// let rec1: Record<string, string | number> = {
//     fname: "basheer",
//     lname: "mohammad",
//     city: "hyd",
//     phone: "12334"
// }

// rec1["fname"] = "srini"
// console.log(rec1);
// console.log(rec1["fname"]);

// type student = {fname: string, lname: string, city: string, phone: number, age?: number, profession: "sdet" | "qa" | "testerr"}
// const rec2:student = {
//     fname: "basheer",
//     lname: "mohammad",
//     city: "hyd",
//     phone: 13344,
//     profession: "sdet",    
// }
// console.log(rec2);

interface iStudent {
    fname: string, lname: string, city: string, phone: number, age?: number, profession: "sdet" | "qa" | "testerr",
    bark(): void
}

interface badStudent extends iStudent {
}

class Basheer implements iStudent {
    fname!: string;
    lname!: string;
    city!: string;
    phone!: number;
    age?: number | undefined;
    profession!: "sdet" | "qa" | "testerr";
    bark(): void {
        console.log("this is implemented by basheer");
    }
}

const rec3: iStudent = {
    fname: "basheer",
    lname: "mohammad",
    city: "hyd",
    phone: 13344,
    profession: "sdet",
    bark: function (): void {
        throw new Error("Function not implemented.");
    }
}
console.log(rec3);
