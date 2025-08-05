export type ResponseFormat = {
  status: 0 | 1;
  message: string;
  data: any[];
  error: any[];
};

export class ResponseBuilder {
  private status: 0 | 1;
  private message: string;
  private data: any[];
  private error: any[];

  constructor(
    status: 0 | 1 = 1,
    message: string = "",
    data: any[] = [],
    error: any[] = []
  ) {
    this.status = status;
    this.message = message;
    this.data = data;
    this.error = error;
  }

  build(): ResponseFormat {
    return {
      status: this.status,
      message: this.message,
      data: this.data,
      error: this.error,
    };
  }

  // ✅ Easy-to-use helpers:
  static success(message: string = "Success", data: any[] = []): ResponseFormat {
    return new ResponseBuilder(1, message, data, []).build();
  }

  static failure(message: string = "Failed", error: any[] = []): ResponseFormat {
    return new ResponseBuilder(0, message, [], error).build();
  }
}
