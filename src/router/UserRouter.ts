import express from "express";
import { UserController } from "src/controller/userController";

const userRouter = express.Router();

const controllerUser = new UserController();

userRouter.post(
  "/sendOtp",
  //#swagger.tags = ['User']
  // #swagger.parameters['email'] = { in: 'formData', type: 'string', required: true }
  // #swagger.parameters['type'] = { in: 'formData', type: 'number', required: true }
  controllerUser.sendOTP
);

userRouter.post("/create",
  //#swagger.tags = ['User']
  //#swagger.parameters["email"]  = {in :'formData',type:'string',required:true}
  //#swagger.parameters['password'] = {in:'formData',type:'string',required:true}
  //#swagger.parameters['name']  = {in :'formData' , types:'string',required:true}
  //#swagger.parameters['otp'] = {in:'formData',types:'string',requried:true}
  //#swagger.parameters['date_of_birth'] = {in:'formData',types:'string',requried:true}
controllerUser.createUser)

export default userRouter;
