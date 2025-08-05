import { PrismaClient } from "src/generated/prisma";
import { ResponseBuilder, type ResponseFormat } from "src/helper/helper";
import type {
  ActorData,
  CastData,
  CrewData,
  Movie,
  Stream,
} from "src/model/movieModel";

const db = new PrismaClient();

export class MovieService {
  async createActor(actor_name: string, actor_image: any): Promise<any> {
    try {
      const create = await db.actor_data.create({
        data: {
          actor_name,
          actor_image,
        },
      });
      const actorDto: ActorData = {
        actor_name: create.actor_name,
        actoImage: create.actor_image ?? undefined,
      };

      return ResponseBuilder.success("sucess", [actorDto]);
    } catch (error) {
      return ResponseBuilder.failure("error", [error]);
    }
  }
  async createCast(data: CastData): Promise<ResponseFormat> {
    try {
      const creat = await db.cast_data.create({
        data: {
          actor_data_id: Number(data.actor_data_id),
          charector_name: data.charector_name,
        },
      });

      let DTO: CastData = {
        actor_data_id: creat.actor_data_id,
        charector_name: creat.charector_name,
      };

      return ResponseBuilder.success("saved", [DTO]);
    } catch (error) {
      return ResponseBuilder.failure("error", [error]);
    }
  }

  async crewData(data: CrewData): Promise<ResponseFormat> {
    try {
      const create = await db.crew_data.create({
        data: {
          name: data.name,
          designation: data.designation,
          image: data.image,
        },
      });

      let DTO: CrewData = {
        name: create.name,
        designation: create.designation,
        image: create.image,
      };
      return ResponseBuilder.success("added", [DTO]);
    } catch (error) {
      return ResponseBuilder.failure("ero", [error]);
    }
  }

  async createGener(name: string): Promise<ResponseFormat> {
    try {
      const create = await db.gener.create({
        data: {
          name,
        },
      });
      const isCreated = create ? 1 : 0;
      console.log("create", isCreated);
      return ResponseBuilder.success("sucess", [create]);
    } catch (error) {
      return ResponseBuilder.failure("error", [error]);
    }
  }

  async createLanguage(name: string): Promise<ResponseFormat> {
    try {
      const create = await db.language.create({
        data: {
          name,
        },
      });
      let result = create ? 1 : 0;
      return ResponseBuilder.success("Added Language", [create]);
    } catch (error) {
      return ResponseBuilder.failure("error", [error]);
    }
  }

  async createStream(data: Stream): Promise<ResponseFormat> {
    try {
      const create = await db.streaming.create({
        data: {
          streaming_platform: data.streaming_platform,
          image: data.image,
        },
      });
      return ResponseBuilder.success("Stream added", [create]);
    } catch (error) {
      return ResponseBuilder.failure("error", [error]);
    }
  }

  async createMovie(data: Movie): Promise<ResponseFormat> {
    try {
      // const create = await db.movie.create({
      //   data:{
      //     title : data.title,
      //     ratting : data.ratting,
      //     release_date : data.release_date,
      //     description : data.description,
      //     country : data.country,
      //     thumbnail_image : data.thumbnail_image,
      //     trailer_path : data.trailer_path,
      //     year : data.year,
      //     youtube_link : data.youtube_link,

      //     //Reletionship
      //     cast_data_id:{
      //      connect: data.cast_data_id
      //      .split(",").map((id)=>({id:Number(id)}))
      //     },

      //     crew_data: {
      //     connect: data.cast_data_id
      //       .split(",")
      //       .map((id) => ({ id: Number(id) })),
      //   },
      //   gener:{
      //     connect: data.gener_id.split(",").map((id)=>({id:Number(id)}))
      //   },
      //   language:{
      //     connect : data.language_id.split(",").map((id)=>({id:Number(id)}))
      //   },
      //   streaming:{
      //     connect: data.streaming_id.split(",").map((id)=>({id:Number(id)}))
      //   }
      //   }
      // })

      const createMovieData: any = {
        title: data.title,
        ratting: Number(data.ratting),
        release_date: data.release_date,
        description: data.description,
        country: data.country,
        thumbnail_image: data.thumbnail_image,
        trailer_path: data.trailer_path,
        year: data.year,
      };

      if (data.youtube_link) {
        createMovieData.youtube_link = data.youtube_link;
      }

      if (data.streaming_id) {
        const streamingIds = data.streaming_id
          .split(",")
          .map((id) => ({ id: Number(id) }));

        console.log("streamingIds", streamingIds);
        createMovieData.streaming = {
          connect: streamingIds,
        };
      }

      if (data.cast_data_id) {
        const castIds = data.cast_data_id
          .split(",")
          .map((id) => ({ id: Number(id) }));

        createMovieData.cast_data_id = {
          connect: castIds,
        };
      }

      if (data.crew_id) {
        createMovieData.crew_data = {
          connect: data.crew_id.split(",").map((id) => ({ id: Number(id) })),
        };
      }

      if (data.gener_id) {
        console.log("typeof data.gener", typeof data.gener_id);
        createMovieData.gener = {
          connect: data.gener_id.split(",").map((id) => ({ id: Number(id) })),
        };
      }

      if (data.language_id) {
        console.log("typeof data.language_id", typeof data.language_id);
        createMovieData.language = {
          connect: data.language_id
            .split(",")
            .map((id) => ({ id: Number(id) })),
        };
      }

      const create = await db.movie.create({ data: createMovieData });
      return ResponseBuilder.success("Added", [create]);
    } catch (error) {
      return ResponseBuilder.failure("error", [error]);
    }
  }

  async getAllMovies(): Promise<ResponseFormat> {
    try {
      const movies = await db.movie.findMany({
        include: {
          crew_data: {
            select: {
              name: true,
              image: true,
              designation: true,
            },
          },
          gener: {
            select: {
              name: true,
            },
          },
          language: {
            select: {
              name: true,
            },
          },
          streaming: {
            select: {
              streaming_platform: true,
              image: true,
            },
          },
          cast_data_id: {
            select: {
              charector_name: true,
              actor_data: {
                select: {
                  actor_name: true,
                  actor_image: true,
                },
              },
            },
          },
        },
      });

      return ResponseBuilder.success("Fetched movies", movies);
    } catch (error) {
      return ResponseBuilder.failure("Error fetching movies", [error]);
    }
  }

  async getMovieById(id:number):Promise<ResponseFormat>{
    try {
      const data = await db.movie.findUnique({
        where:{id},
        include:{
          cast_data_id : {
            include:{
              actor_data :{
                select:{
                  id:true,
                  actor_name:true,
                  actor_image:true
                }
              }
              
            }
          },

          crew_data:{
            select:{
              name:true,
              image:true
            }
          },
          gener:{
            select:{
              name:true,
              
            }
          },
          language:{
            select:{
              id:true,
              name:true
            }
          },
          streaming:{
            select:{
              streaming_platform:true,
              image:true
            }
          }
        }
      })
      return ResponseBuilder.success("Movie Data is obtained",[data])
    } catch (error) {
      return ResponseBuilder.failure("error in movie Data",[error])
    }
  }
}
