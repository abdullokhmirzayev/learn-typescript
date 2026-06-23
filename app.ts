// unknown - istalgan turdagi qiymat berish mumkun lekin uni tekshirmasdan ishlashi mumkun emas
// any - istalgan turdagi qiymat berish mumkun

// let value: unknown = 'Hello'
// let result: string = value as string
// console.log(result.toUpperCase())

// let value2: unknown = 2.122222
// let result2: number = value2 as number
// console.log(result2.toFixed(2))

// let person: unknown = {
// 	name: 'John',
// 	age: 30,
// }

// if (typeof person === 'object') {
// 	const obj = person as { name: string; age: number }
// 	console.log(obj.name)
// 	console.log(obj.age)
// }

// ############# void funsiyada hech qanday qiymat qaytarmaydi (return. bo'lishi mumkun)
// ############# never - function hech qachon tugamaydi yokida xatolik yuz beradi

// 1. yechim
// function throwError(message: string): never {
// 	throw new Error(message)
// }

// async function fetchData(url: string) {
// 	try {
// 		const response = await fetch(url)
// 		if (!response.ok) {
// 			throwError('Network response was not ok')
// 		}
// 		const data = await response.json()
// 		console.log(data)
// 	} catch (error) {
// 		throwError('Filed to fetch data')
// 	}
// }
// fetchData('https://jsonplaceholder.typicode.com/users')

// 2. yechim
// infinity loop => never do this in real project
// natija to'xtovsiz chiqadi.....
// function infinityLoop(): never {
// 	while (true) {
// 		console.log('infinity loop')
// 	}
// }

// infinityLoop()

// ############# null - Qiymat yo'q yoke bo'sh, qo'lda o'zimiz berishimiz kerak #############
// ############# undefined - O'zgaruvchiga qiymat berilmagan                    #############

// 1. yechim
// let x: null = null
// console.log(x)

// 2. yechim
// function logger(msg: string | null): void {
// 	if (msg !== null) {
// 		console.log(msg.toUpperCase())
// 	}

// 	console.log('No message here')
// }

// logger(null)
// logger('Hello World')

// 3. yechim
// let username: string | null = null
// ?? - Nullish coalescing operator - null va undefined tekshiradi.
// let showusername = username ?? 'Guest'
// console.log(showusername)

// type Casting (type assertion) => turi bilan ishlash, o'zgartirish
// type guards - turi bilan tekshirish
// asserts (tasdiqlash)

// ############# type Casting #############
// let message: any = 'Hello World'
// console.log(message)

// // Angle backet syntax
// let strLength1: string = <string>message
// // let strLength1: number = (<string>message).length
// console.log(strLength1.length)

// message = 10.21332
// // as syntax
// let numToFix: string = message as string
// console.log(numToFix)

// ############# type guards #############

// 1.
// function loger(message: unknown) {
// 	if (typeof message === 'string') {
// 		console.log(message.toUpperCase())
// 	} else {
// 		return message
// 	}
// }

// 2.
// class Dog {
// 	bark(): void {
// 		console.log('Woof')
// 	}
// }
// class Cat {
// 	meow(): void {
// 		console.log('Meow')
// 	}
// }
// function makeSound(animal: Dog | Cat): void {
// 	if (animal instanceof Dog) {
// 		animal.bark()
// 	} else {
// 		animal.meow()
// 	}
// }
// makeSound(new Dog())
// makeSound(new Cat())

// 3.
// type Car = { speed: number }
// type Plane = { altitude: number }

// function getInfo(vehicle: Car | Plane) {
// 	if ('speed' in vehicle) {
// 		console.log(`Speed: ${vehicle.speed} km/h`)
// 	} else if ('altitude' in vehicle) {
// 		console.log(`Altitude: ${vehicle.altitude} meters`)
// 	}
// }

// getInfo({ speed: 100 })
// getInfo({ altitude: 1000 })

// type assertion => aniq bir type ekanini tekshirish.
// let value: unknown = 'Hello world'

// if (typeof value === 'string') {
// 	console.log(value.length)
// }

// function throwError(message: string): never {
// 	throw new Error(message)
// }

// function isNumber(value: unknown): asserts value is number {
// 	if (typeof value !== 'number') {
// 		throwError('value is not a number')
// 	}
// }

// const age: unknown = '25'

// isNumber(age)
// console.log(age + 10)

// ############# Amalyot interface #############

// type
// enum Role {
// 	ADMIN,
// 	STUDENT,
// }

// interface IUser {
// 	id: number
// 	name: string
// 	role: Role
// 	courseId?: number[]
// }

// interface ICourse {
// 	id: number
// 	title: string
// 	description: string
// 	students: IUser[]
// }

// // Role checking

// function isAdmin(user: IUser): user is IUser & { role: Role.ADMIN } {
// 	return user.role === Role.ADMIN
// }

// // Courses list
// const courses: ICourse[] = []

// // add course
// function addCourse(user: IUser, course: ICourse) {
// 	if (isAdmin(user)) {
// 		courses.push(course)
// 		console.log(`Course added ${course.title}`)
// 	} else {
// 		console.log('Only admin can add course')
// 	}
// }

// // Enroll student
// function enrollStudent(user: IUser, courseId: number) {
// 	const course = courses.find(course => course.id === courseId)

// 	if (!course) {
// 		console.log('Course not found')
// 		return
// 	}

// 	if (user.role === Role.STUDENT) {
// 		course.students.push(user)
// 		console.log(`Student enrolled ${user.name}`)
// 	} else {
// 		console.log('Only student can enroll')
// 	}
// }

// // students list
// function listStudent(user: IUser, courseId: number) {
// 	if (!isAdmin(user)) {
// 		console.log('Only admin can list students')
// 		return
// 	}

// 	const course = courses.find(course => course.id === courseId)
// 	if (!course) {
// 		console.log('Course not found')
// 		return
// 	}

// 	console.log(
// 		`Students in ${course.title} : ${course.students.map(c => c.name).join(', ')}`,
// 	)
// }

// // courses list
// // function getCourses(admin: IUser, userID: IUser) {
// // 	if (!isAdmin(admin)) {
// // 		console.log('Only admin can list courses')
// // 		return
// // 	}
// // }

// // addUser

// function addUser(admin: IUser, user: IUser) {
// 	if (!isAdmin(admin)) {
// 		console.log('Only admin can add user')
// 		return
// 	}
// 	students.push(user)
// 	console.log(`User added ${user.name}`)
// }

// // data
// const admin: IUser = { id: 1, name: 'admin', role: Role.ADMIN }

// const students: IUser[] = []

// const student1: IUser = { id: 2, name: 'Ali', role: Role.STUDENT, courseId: [] }
// const student2: IUser = { id: 3, name: 'Bob', role: Role.STUDENT, courseId: [] }

// const course: ICourse = {
// 	id: 1,
// 	title: 'Math',
// 	description: 'Math course',
// 	students: [],
// }

// // call functions

// addCourse(admin, course)
// enrollStudent(student1, course.id)
// enrollStudent(student2, course.id)
// listStudent(admin, course.id)
// addUser(admin, student1)
// console.log(courses)

// ############# #20. Create class #############

// class Car {
// 	name: string
// 	year: Date
// 	constructor(name: string, year: Date) {
// 		this.name = name
// 		this.year = year
// 	}
// }

// const toyota = new Car('Toyota', new Date('2001-01-01'))
// const bmw = new Car('BMW M5', new Date('2004-09-01'))

// console.log(toyota)
// console.log(bmw)

// ############# #21. Constructor #############

// 1. yechim
// class Car {
// 	name: string
// 	year: Date
// 	isCar: boolean
// 	constructor(name: string = 'Unknown', year: Date = new Date()) {
// 		this.name = name
// 		this.year = year
// 		this.isCar = true
// 	}
// }

// const toyota = new Car('Toyota', new Date('2024-09-01'))

// 2. yechim
// class Car {
// 	name: string // ! => not null
// 	year: Date
// 	isCar: boolean

// 	constructor(name: string, year: Date)
// 	constructor(data: { name: string; year: Date })

// 	constructor(nameOrData: string | { name: string; year: Date }, year?: Date) {
// 		// this.name = name
// 		// this.year = year
// 		// this.isCar = true

// 		if (typeof nameOrData === 'string') {
// 			this.name = nameOrData
// 			this.year = year!
// 		} else if (typeof nameOrData === 'object') {
// 			this.name = nameOrData.name
// 			this.year = nameOrData.year
// 		}
// 	}
// }

// const toyota = new Car('Toyota', new Date('2001-01-01'))
// console.log(toyota)
// const bmw = new Car(	)
// console.log(bmw)
// bmw.name = 'BMW M5'
// bmw.year = new Date('2004-09-01')
// console.log(bmw)

// ############# #22. Methods #############

// 1. yechim
// class Person {
// 	name: string
// 	constructor(name: string) {
// 		this.name = name
// 	}

// 	greeting(age: number): string {
// 		return `Hello, I'm a ${this.name}, I'm ${age} years old`
// 	}
// }

// const user1 = new Person('Ali')
// console.log(user1)
// const data = user1.greeting(34)
// console.log(data)

// 2. yechim
// enum Status {
// 	Pending,
// 	Approved,
// 	Rejected,
// }

// enum Provider {
// 	Payme,
// 	Click,
// 	Uzum,
// }

// class Payment {
// 	id: number
// 	status: Status
// 	createdAt: Date
// 	updatedAt: Date

// 	constructor(id: Provider) {
// 		this.id = id
// 		this.status = Status.Pending
// 		this.createdAt = new Date()
// 		this.updatedAt = new Date()
// 	}

// 	getLifeTime(): number {
// 		return new Date().getTime() - this.createdAt.getTime()
// 	}

// 	rejectPayment(): void {
// 		if (this.status === Status.Approved) {
// 			throw new Error('Payment is already approved')
// 		}
// 		this.status = Status.Rejected
// 		this.updatedAt = new Date()
// 	}
// }

// const payment = new Payment(Provider.Payme)
// payment.status = Status.Approved
// setTimeout(() => {
// 	payment.rejectPayment()
// 	console.log(payment)

// 	const duration = payment.getLifeTime()
// 	console.log(duration)
// 	console.log(payment)
// }, 1000)

// ############# #23. Overload methods #############

// 1. yechim

// enum Status {
// 	Pending,
// 	Approved,
// 	Rejected,
// }

// enum Provider {
// 	Payme,
// 	Click,
// 	Uzum,
// }

// class Payment {
// 	id: number
// 	status: Status
// 	createdAt: Date
// 	updatedAt: Date
// 	providers: string[]

// 	constructor(id: Provider) {
// 		this.id = id
// 		this.status = Status.Pending
// 		this.createdAt = new Date()
// 		this.updatedAt = new Date()
// 		this.providers = []
// 	}

// 	getLifeTime(): number {
// 		return new Date().getTime() - this.createdAt.getTime()
// 	}

// 	rejectPayment(): void {
// 		if (this.status === Status.Approved) {
// 			throw new Error('Payment is already approved')
// 		}
// 		this.status = Status.Rejected
// 		this.updatedAt = new Date()
// 	}

// 	getProviders(provider: string): void
// 	getProviders(providers: string[]): void
// 	getProviders(providerOrproviders: string | string[]) {
// 		if (typeof providerOrproviders === 'string') {
// 			this.providers.push(providerOrproviders)
// 		} else {
// 			this.providers = this.providers.concat(providerOrproviders)
// 		}
// 	}
// }

// const payment = new Payment(Provider.Payme)
// payment.getProviders('Payme')
// console.log(payment.providers)

// payment.getProviders(['Payme', 'Click'])
// console.log(payment.providers)

// ################### #24. Getter & Setter ###################

// 1. yechim

// class Employee {
// 	private _salary: number

// 	set salary(num: number) {
// 		this._salary = num * 100
// 	}

// 	get salary(): number {
// 		return this._salary
// 	}
// }

// const john = new Employee()
// john.salary = 20

// const salary = john.salary
// console.log(salary)

// Encapsulation (Ma'lumotlarni yashirish)
// Validation (Tekshirish)
// Calculation (hisoblash)

// ############# #25. Implements #############

// 1. yechim
// interface IUser {
// 	logger(): void
// }

// class User implements IUser {
// 	logger(): void {
// 		console.log('User logger')
// 	}
// }

// 2. yechim
// interface Drivable {
// 	startEngine(): void
// 	drive(speed: number): void
// 	model: string
// }

// interface Flyable {
// 	fly(speed: number): void
// }

// class Car implements Drivable, Flyable {
// 	model: string
// 	startEngine(): void {
// 		console.log('Engine started.')
// 	}

// 	drive(speed: number): void {
// 		console.log(`${this.model}: driving at ${speed} km/hr`)
// 	}
// 	fly(speed: number): void {
// 		console.log(`${this.model}: flying at ${speed} km/hr`)
// 	}
// }

// const toyota = new Car()
// toyota.startEngine()
// toyota.drive(100)
