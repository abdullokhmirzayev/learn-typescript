// unknown - istalgan turdagi qiymat berish mumkun lekin uni tekshirmasdan ishlashi mumkun emas
// any - istalgan turdagi qiymat berish mumkun
class Car {
    constructor(model) {
        this.model = model;
    }
    startEngine() {
        console.log('Engine started.');
    }
    drive(speed) {
        console.log(`${this.model}: driving at ${speed} km/hr`);
    }
}
const toyota = new Car('Toyota');
toyota.startEngine();
toyota.drive(100);
export {};
