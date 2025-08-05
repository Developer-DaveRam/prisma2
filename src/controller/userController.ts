import type { RequestHandler } from "express";
import { ResponseBuilder } from "src/helper/helper";
import { userService } from "src/service/userService";
export class UserController {
  public userService = new userService();

  sendOTP: RequestHandler = async (req, res) => {
   
    try {
      console.log('req.body', req.body)
      const otp = await this.userService.emailVerification(req.body);
      return res.status(200).json({data:otp})
    } catch (error) {
      return res
        .status(400)
        .json({ status: 0, message: "Error", data: [], error: error });
    }
  };

createUser:RequestHandler  =async(req,res)=>{
  const create = await this.userService.register(req.body)
  return res.status(200).json(create)
}

}
