import express from "express";
import { movieController } from "src/controller/movieController";
import { uploadMovieFiles } from "src/middleware/multer";

const movieRouter = express.Router();

const controllerMovie = new movieController();

movieRouter.post(
  "/createActor",
  //#swagger.tags = ['Movie']
  //#swagger.parameters['actor_image'] = {in :'formData',type:'file',required:true}
  //#swagger.parameters['actorName'] = {in :'formData',type:'string',required:true}
  uploadMovieFiles,
  controllerMovie.createActor
);

movieRouter.post(
  "/castData",
  //#swagger.tags = ['Movie']
  //#swagger.parameters['actor_data_id'] = {in :'formData',type:'number'}
  //#swagger.parameters['charector_name'] = {in :'formData',type:'string'}
  controllerMovie.createCast
);

movieRouter.post(
  "/crewData",
  //#swagger.tags = ['Movie']
  //#swagger.parameters['name'] = {in :'formData',type:'string'}
  //#swagger.parameters['designation'] = {in :'formData',type:'string'}
  //#swagger.parameters['crew'] = {in:'formData',type:'file'}
  uploadMovieFiles,
  controllerMovie.createCrew
);

movieRouter.post(
  "/createGener",
  //#swagger.tags = ['Movie']
  //#swagger.parameters['gener'] = {in :'formData',type:'string'}
  controllerMovie.createGener
);

movieRouter.post(
  "/createLanguage",
  //#swagger.tags = ['Movie']
  //#swagger.parameters['name'] = {in:'formData',type : 'string'}
  controllerMovie.createLanguage
);

movieRouter.post(
  "/createStream",
  //#swagger.tags = ['Movie']
  //#swagger.parameters['streaming_platform'] = {in:'formData',type : 'string'}
  //#swagger.parameters['streaming'] = {in:'formData',type :'file'}
  uploadMovieFiles,
  controllerMovie.createStream
);

movieRouter.post(
  "/createMovie",
  // #swagger.tags = ['Movie']
  // #swagger.consumes = ['multipart/form-data']
  // #swagger.summary = 'Create a new movie entry'
  // #swagger.parameters['title'] = { in: 'formData', type: 'string', required: true }
  // #swagger.parameters['ratting'] = { in: 'formData', type: 'number', required: true }
  // #swagger.parameters['cast_data_id'] = { in: 'formData', type: 'string', description: 'Comma-separated cast IDs' }
  // #swagger.parameters['crew_id'] = { in: 'formData', type: 'string', description: 'Comma-separated crew IDs' }
  // #swagger.parameters['gener_id'] = { in: 'formData', type: 'string', description: 'Comma-separated genre IDs' }
  // #swagger.parameters['language_id'] = { in: 'formData', type: 'string', description: 'Comma-separated language IDs' }
  // #swagger.parameters['release_date'] = { in: 'formData', type: 'string' }
  // #swagger.parameters['description'] = { in: 'formData', type: 'string' }
  // #swagger.parameters['country'] = { in: 'formData', type: 'string' }
  // #swagger.parameters['thumbnail'] = { in: 'formData', type: 'file', description: 'Thumbnail image file' }
  // #swagger.parameters['trailer_path'] = { in: 'formData', type: 'string' }
  // #swagger.parameters['year'] = { in: 'formData', type: 'string' }
  // #swagger.parameters['streaming_id'] = { in: 'formData', type: 'string', description: 'Comma-separated streaming platform IDs', required: false }
  // #swagger.parameters['youtube_link'] = { in: 'formData', type: 'string', required: false }
  // #swagger.parameters['status'] = { in: 'formData', type: 'integer', required: false }
  //
  // #swagger.responses[200] = {   description: 'Movie created successfully',   schema: {     id: 1,     title: 'Sample Movie',     ratting: 5,     release_date: '2025-01-01',     description: 'A movie about something...',     country: 'USA',     thumbnail_image: 'thumb.jpg',     trailer_path: 'trailer.mp4',     year: '2025',     youtube_link: 'https://youtube.com/watch?v=example',     status: 1,     created_at: '2025-08-05T00:00:00Z',     updated_at: '2025-08-05T00:00:00Z'   } }

  uploadMovieFiles,
  controllerMovie.createMovie
);

movieRouter.get("/allmoive",
    //#swagger.tags = ['Movie']
    controllerMovie.getAllMovie  
)

movieRouter.get("/getMoviByid"
    ,
    //#swagger.tags = ['Movie']
  //#swagger.description = 'Get Movie by ID using query param'

// #swagger.parameters['id'] = {      in: 'query',      description: 'ID of the movie',      required: true,      type: 'integer'    }

    controllerMovie.getMovieById)

export default movieRouter;
