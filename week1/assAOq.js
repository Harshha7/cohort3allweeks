function arr(users){
	i =0;
	while(i<2){
		if(users[i].age>18 && users[i].gender=="male"){
			console.log(users[i])
		}
		i++
	}
}

users = [{
	name:'hash',
	age:24,
	gender:"male"
},{
	name:"kajal",
	age:40,
	gender:'female'
}
];

arr(users);
