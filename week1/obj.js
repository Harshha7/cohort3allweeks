function greet(user){
	return "hi my name is "+user.name+" "+"and my age is "+user.age;
}
user = {
	name:"hash",
	age:24
};
let result = greet(user);
console.log(result)
