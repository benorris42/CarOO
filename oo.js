class Vehicle {
    constructor(make, model, year){
        this.make = make;
        this.model = model;
        this.year = year;
    }
    honk(){
        return "Beep";
    }
    toString(){
        return `This vehicle is a ${this.year} ${this.make} ${this.model}.`;
    }
}
class Car extends Vehicle{
    constructor(make, model, year){
        super(make, model, year);
        this.numWheels = 4;
    }
    toString(){
        return `This car is a ${this.year} ${this.make} ${this.model}.`;
    }
}
class Motorcycle extends Vehicle{
    constructor(make, model, year){
        super(make, model, year);
        this.numWheels = 2;
    }
    toString(){
        return `This motorcycle is a ${this.year} ${this.make} ${this.model}.`;
    }
    revEngine(){
        return 'VROOM!!!';
    }
}
class Garage {
    constructor(cap){
        this.capacity = cap;
        this.vehicles = [];
    }
    add(vehicle){
        if(vehicle instanceof Vehicle){
            return this.vehicles.length < this.capacity ? this.vehicles.push(vehicle) : "Sorry, we're full.";
        }
        else {
            return 'Only vehicles are allowed in here!'
        }
    }
    remove(vehicle){
        let indexToRemove = this.vehicles.indexOf(vehicle);
        return indexToRemove !== -1 ? this.vehicles.splice(indexToRemove) : 'Vehicle is not in garage!'
    }
}