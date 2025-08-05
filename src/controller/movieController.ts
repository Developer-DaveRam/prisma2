import type { RequestHandler } from "express";
import { ResponseBuilder } from "src/helper/helper";
import { MovieService } from "src/service/movieService";

export class movieController {
  private movieService = new MovieService();

  createActor: RequestHandler = async (req, res) => {
    try {
      const file = req.file?.filename;
      const actor = req.body.actorName;
      const create = await this.movieService.createActor(actor, file);
      return res.status(200).json([create]);
    } catch (error) {
      return res.status(400).json(error);
    }
  };

  createCast: RequestHandler = async (req, res) => {
    const create = await this.movieService.createCast(req.body);
    return res.status(200).json(create);
  };

  createCrew: RequestHandler = async (req, res) => {
    try {
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      const file = files["crew"]?.[0];

      const create = await this.movieService.crewData({
        name: req.body.name,
        designation: req.body.designation,
        image: file?.filename || "",
      });

      return res.status(200).json(create);
    } catch (error: any) {
      return res.status(500).json({
        message: "Crew creation failed",
        status: 0,
        error: error?.message || error,
        data: [],
      });
    }
  };

  createGener: RequestHandler = async (req, res) => {
    const { gener } = req.body;
    const create = await this.movieService.createGener(gener);
    return res.status(200).json(create);
  };

  createLanguage: RequestHandler = async (req, res) => {
    const { name } = req.body;
    const create = await this.movieService.createLanguage(name);
    return res.status(200).json(create);
  };

  createStream: RequestHandler = async (req, res) => {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const file = files["streaming"]?.[0];
    const create = await this.movieService.createStream({
      streaming_platform: req.body.streaming_platform,
      image: file?.filename || "",
    });
    return res.status(200).json(create);
  };

  createMovie: RequestHandler = async (req, res) => {
    const file = req.files as { [fieldname: string]: Express.Multer.File[] };
    const thumbnail = file["thumbnail"]?.[0];
    console.log("thumbnail", thumbnail);
    const data = {
      ...req.body,
      thumbnail_image: thumbnail?.filename || "",
    };
    const create = await this.movieService.createMovie(data);
    return res.status(200).json(create);
  };

  getAllMovie: RequestHandler = async (req, res) => {
    const result = await this.movieService.getAllMovies();
    res.status(200).json(result);
  };
  getMovieById:RequestHandler=async(req,res)=>{
        //#swagger.tags = ['Movie']

    // const id = Number(req.params.id)
    const id = Number(req.query.id)
    const data = await this.movieService.getMovieById(id) 
    return res.status(200).json(data)
  }
}
