//1. via constsructor
//2. literal
// const obj={

//     name:"sanika",
//     email:"sanikaure@gmail.com",
//     pass:"ssnika123",
//     address:"abc street,nanded",
//     phone:68796587

//     arr:[1,2,3,4,5],
//     user:{
//         name:"xyz",
//         email:{
//             useremail:"user@gmail.com"
//         }
//     }
// }

// data.fun=function(){
//     console.log(The users email is:${this.user})

// }
    
    


//     console.log(data["email']);


const data={}

data.fname="sanika"
data.lname="ure"

data.payment=function(){
    console.log("26000");
}

data.fname="aditi"

Object.freeze(data)

data.frame="divya"

console.log(data.fname);

const obj1={
    rollno:15,
    ispass:true
}
    
const obj2={
    rollno:20,
    ispass:false
}

const obj3=Object.assign({},obj1,obj2)
console.log(ob3);

console.log(Object.values(data));

const data1=[
    {
        name:"sanika",
        age:20
    },
    {
        name:"pratiksha",
        age:22
    },
    {
        name:"siya",
        age:23
    }

]
    

