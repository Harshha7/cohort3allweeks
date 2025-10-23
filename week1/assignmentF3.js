function greet(user){
	if (user.gender==="male"){
		if(user.age>=18){
			return "hi mr."+user.name+" your age is "+user.age+" you are allowed to vote";
		}else{
			return "hi mr."+user.name+" your age is "+user.age+" you are not allowed to vote";		
		}
	}else{
		if(user.age>=18){
			return "hi ms."+user.name+" your age is "+user.age+" you are allowed to vote";
		}else{
			return "hi ms."+user.name+" your age is "+user.age+" you are not allowed to vote";
	}

}
}
user = {
	name:"hash",
	age:24,
	gender:"male"
}

let result = greet(user);
console.log(result)
