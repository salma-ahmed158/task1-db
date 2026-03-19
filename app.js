

const {MongoClient , ObjectId} = require("mongodb")
const url = "mongodb://localhost:27017"
const client = new MongoClient(url)
const dbName = "task-1"

async function addUser(){
    try{
      await client.connect()
      console.log("connected to db successfully!")
      const db = client.db(dbName)
      const users = db.collection("users" )
      const result = await users.insertOne({
        name : "salma",
        age : 22,
        city : "cairo"
      })
        
      console.log("Inserted Doc : " , result.insertedId)
        // await insertManyUsers(users)
        // await findUsers(users )
        //await limitUses(users) 
        //await findUser(users , "69bac4ca0a40076de1b1ebde")
          //  await countUsers(users)
          // await countUsers(users)
          // await updateUser(users , "69bac4ca0a40076de1b1ebde") 
          //  await updateManyUsers(users)
          // await deleteOneUser(users , "69babe9e588f8a5ab510d852")
        //  await  deleteMAnyUsers(users)
    }

    catch(err){
        console.log(err)
    }
    finally{
      await client.close()
    }

      

}

addUser()

async function  insertManyUsers(users) {
  const result = await users.insertMany([
    {
      name : "Amira",
      age : 25 ,
      city : "Ismaila"
    },
      {
      name : "arwa",
      age : 14 ,
      city : "cairo"
    },
      {
      name : "Ahmed",
      age : 45 ,
      city : "mansora"
    },
      {
      name : "mohamed",
      age : 27 ,
      city : "cairo"
    },
      {
      name : "omar",
      age : 25 ,
      city : "Ismaila"
    },  {
      name : "yasmin",
      age : 27 ,
      city : "awlad sakr"
    },  {
      name : "amira",
      age : 20 ,
      city : "cairo"
    },  {
      name : "nasma",
      age : 27 ,
      city : "Ismaila"
    },  {
      name : "mazen",
      age : 27 ,
      city : "cairo"
    },
      {
      name : "naglaa",
      age : 27 ,
      city : "Ismaila"
    },

  ])
  console.log("Inserted document : " , result.insertedCount)
} 


async function  findUsers(users ) {
  const user = await users.find({age : 27}).toArray()
  console.log("Users age 27 : " , user )
  
}

async function  limitUses(users) {
  const data = await users.find({age:27}).limit(3).toArray()
  console.log("limited users : " , data)

}

async function  findUser(users , id) 
{
  const founded = await users.findOne({_id : new ObjectId(id)})
  if(founded){
    console.log("Founded User is  : ", founded)
  }
  else{
    console.log("User not found")
  }
  
}
   
async function countUsers(users) {
  const result = await users.countDocuments({age : 27})
  console.log("Users with age = 27 : " , result)
  
}

async function  updateUser(users , id) 
{
  const result = await users.updateOne({_id : new ObjectId(id)},
{
  $set : {name : "arwa"}
 ,
   $inc : {age : 10}
 }
 

)
console.log("Modified user  : " , result.modifiedCount)
}

async function  updateManyUsers(users) {
  const result = await users.updateMany(
    {},
   { $inc : {age : 5}}
  )
  console.log("modified docs : " , result.modifiedCount)
}


async function  deleteOneUser(users , id) {
  const result =  await users.deleteOne({
    _id : new ObjectId(id)
  },)
  console.log("Deleted Docs : ", result.deletedCount)
  
}

async function deleteMAnyUsers(users) {
  const result = await users.deleteMany({
    name : "salma"
  })
  console.log("deleted docs : " , result.deletedCount)
  
}