'user strict'

//Create an object that describes a car (manufacturer, model, year of release, average speed) and the following methods for working with this object:
//A method that displays the car info 
//A method for counting a time frame necessary to cover a given distance with the average speed. Note that every 4 hours the driver has to take a 1-hour break.
const car = {
    manufacturer: 'BMW',
    model: 'X5',
    year: '2018',
    averageSpeed: '60',
    carinfo() {
        console.log(`manufacturer: ${this.manufacturer}`);
        console.log(`model: ${this.model}`);
        console.log(`year: ${this.year}`);
        console.log(`averageSpeed: ${this.averageSpeed}`);
    },
    countingTime(distance) {
        let drivingTime = distance / this.averageSpeed;
        let breaks = Math.floor(drivingTime / 4);
        let totalTime = drivingTime + breaks;

        return totalTime;
    },
}
console.log(car.countingTime(500), 'hours');
car.carinfo();


//Create an object that describes time (hours, minutes, seconds), and the following methods for working with this object: 
//A method for displaying the time. 
//A method for changing the time by a given amount of seconds. 
//A method for changing the time by a given amount of minutes.  
//A method for changing the time by a given amount of hours. 


const time = {
    hours: '12',
    minutes: '30',
    seconds: '40',

    timeshow() {
        console.log(`hours: ${this.hours}`);
        console.log(`minutes: ${this.minutes}`);
        console.log(`seconds: ${this.seconds}`);
    },


    normalize() {
        if (this.seconds >= 60 || this.seconds < 0) {
            this.minutes += Math.floor(this.seconds / 60);
            this.seconds = ((this.seconds % 60) + 60) % 60;
        }
        if (this.minutes >= 60 || this.minutes < 0) {
            this.hours += Math.floor(this.minutes / 60);
            this.minutes = ((this.minutes % 60) + 60) % 60;
        }

        this.hours = ((this.hours % 24) + 24) % 24;
    }

changeseconds(sec) {
        this.seconds += sec;
        this.normalize();
    },

    changeminutes(min) {
        this.minutes += min;
        this.normalize();
    },

    changehours(h) {
        this.hours += h;
        this.normalize();
    }

}

time.timeshow();
time.changeseconds(120);
time.timeshow();
time.changeminutes(-20);
time.timeshow();
time.changeseconds(10);