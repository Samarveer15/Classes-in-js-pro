class Parent {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayInfo() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
    static createChild(name, age, school) {
        return new Child(name, age, school);
    }
}
class Child extends Parent {
    constructor(name, age, school) {
        super(name, age);
        this.school = school;
    }
    displayInfo() {
        super.displayInfo();
        console.log(`School: ${this.school}`);
    }
}

const child = Parent.createChild("John", 10, "ABC Elementary");
child.displayInfo();
