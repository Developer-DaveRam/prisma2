export class UserDTO {
  id?: number;
  uid!: String;
  name!: String;
  email!: String;
  password!: String;
  avathar!: String;
  bio!: String;
  gender!: String;
  language_id!: String;
  date_of_birth!: Date;
  created_at!: Date;
  status!: number;
  device_id!: String;
  device_token!: String;
  updated_at!: Date;
  gener_id!: String;
  s_delete!: number;
  notify_type!: String;
  oauth_provider!: String;
  otp!: number;
  otp_expirity!: Date;
  use_name_changed!: Date;
}




export class EmailVerification{
    type: number  = 1 |2
    email: string = '';
}