const express=require('express')
const {todos} =require('../data/todoapp.json')
const {todomodel} = require('../model')

const {getalltodo,gettodobyid,createtodo,updatetodobyid, deletetodobyid} 
= require('../controller/todo-controller')

const router=express.Router()

//  route:/todo
// method:get
// description:get all the list of todo in the system
//access:public
//parameters:none

router.get('/',getalltodo)

//  route:/:id
// method:get
// description:get a todo by their id
//access:public
//parameters:id

router.get('/:id',gettodobyid)

// route:/
// method:post
// description:create/register a new todo
// access:public
// parameters:none

router.post('/',createtodo)

// route:/id
// method:put
// description:updating todo by id
// access:public
// parameters:id

router.put('/:id',updatetodobyid)


// route:/id
// method:Delete
// description:delete user by id
// access:public
// parameters:id

router.delete('/:id',deletetodobyid)

module.exports=router