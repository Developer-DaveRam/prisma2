import { PrismaClient } from "src/generated/prisma";
import { ResponseBuilder } from "src/helper/helper";
import type { UserDTO } from "src/model/userModel";

const db = new PrismaClient();
export class userService {
  async getAllUsers() {
    const users = await db.user.findMany();
    return users;
  }

  async emailVerification({
    email,
    type,
  }: {
    email: string;
    type: number | string;
  }) {
    const typeP = Number(type);
    const existing = await db.user.findUnique({ where: { email } });

    if (typeP === 1 && existing) {
      return ResponseBuilder.failure("Email Already Registered", [
        "Use New Email",
      ]);
    }

    if (typeP === 2 && !existing) {
      return ResponseBuilder.failure("Email not Registered", [
        "Use the Registered Email",
      ]);
    }

    const otp = Math.floor(1000 + Math.random() * 9000);
    const expiry = new Date(Date.now() + 3 * 60 * 1000);

    try {
      if (typeP === 1) {
        try {
          await db.sigup.upsert({
            where: { email },
            update: {
              code: otp,
              expires_at: expiry,
            },
            create: {
              email,
              code: otp,
              expires_at: expiry,
            },
          });

          return ResponseBuilder.success("Email Verification Success", [
            otp,
            expiry,
          ]);
        } catch (error) {
          console.log("error", error);
        }
      }

      if (typeP === 2) {
        console.log("Updating user OTP...");
        try {
          await db.user.update({
            where: { email },
            data: {
              otp,
              otp_expirity: expiry,
            },
          });
          return ResponseBuilder.success("Email Verification Success", [
            otp,
            expiry,
          ]);
        } catch (error) {
          console.log("error", error);
        }
      }

      return ResponseBuilder.failure("Invalid type value", [
        "Must be 1 (signup) or 2 (login)",
      ]);
    } catch (error) {
      console.error("OTP operation failed:", error);
      return ResponseBuilder.failure("Internal Error", ["Try Again Later"]);
    }
  }

  async createUser({
    email,
    password,
    gener_id,
    language_id,
    name,
    date_of_birth,
  }: {
    email: string;
    password: string;
    gener_id: string;
    language_id: string;
    name: string;
    date_of_birth: string;
  }): Promise<any> {
    try {
      const craete = new Date(Date.now() + 15 * 60 * 1000);
      const users = await db.user.create({
        data: {
          email,
          password,
          gener_id,
          language_id,
          name,
          date_of_birth,
          otp_expirity: craete,
        },
      });
    } catch (error) {
      console.log("error", error);
    }
  }

  async register(body: {
    email: string;
    password: string;
    name: string;
    otp: number;
    date_of_birth:string
  }): Promise<any> {
    try {
      const { email, password, name, otp,date_of_birth } = body;
      if (!email) return ResponseBuilder.failure("Email is required", []);
      if (!otp) return ResponseBuilder.failure("Otp ", []);

      const exist = await db.sigup.findUnique({ where: { email } });
      const existing = await db.user.findUnique({ where: { email } });
      
      if(existing){
        return ResponseBuilder.failure("User Alredy Exist",[])
      }

      if (!exist) {
        return ResponseBuilder.failure("otp is not sent to this email", []);
      }

      const now = new Date();
      const expires = new Date(exist.expires_at);

      // if (now > expires) {
      //   return ResponseBuilder.failure("Otp expires", []);
      // }

      const create = await db.user.create({data: {
          email,
          password,
          name,
          date_of_birth
        },
      });
      console.log('create', create) 
    } catch (error) {
      return ResponseBuilder.failure("error",[error])
    }
  }

  
}
