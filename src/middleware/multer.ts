  import multer from "multer";
  import path from "path";
  import fs from "fs";

  const ensureDirExists = (dir: string) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  };

  const movieFieldToPath: Record<string, string> = {
    thumbnail: "./uploads/movies/thumbnail",
    trailer: "./uploads/movies/trailer",
    streaming: "./uploads/movies/streamingplatforms",
    actor: "./uploads/movies/actor",
    crew: "./uploads/movies/crew",
  };


  const userFieldToPath: Record<string | "", string> = {
    video: "./uploads/user/video",
    audio: "./uploads/user/audio",
    avatar: "./uploads/user/avatar",
  };

  [...Object.values(movieFieldToPath), ...Object.values(userFieldToPath)].forEach(
    ensureDirExists
  );


  const generateFilename = (file: Express.Multer.File) => {
    const ext = path.extname(file.originalname);
    return `${Math.round(Math.random() * 1e9)}${ext}`;
  };


  const movieStorage = multer.diskStorage({
    destination: function (req, file, cb) {
      const folder = movieFieldToPath[file.fieldname];
      if (folder) {
        cb(null, folder);
      } else {
        cb(new Error(`Invalid movie field name: ${file.fieldname}`), "");
      }
    },
    filename: function (req, file, cb) {
      cb(null, generateFilename(file));
    },
  });


  const userStorage = multer.diskStorage({
    destination: function (req, file, cb) {
      const folder = userFieldToPath[file.fieldname];
      if (folder) {
        cb(null, folder);
      } else {
        cb(new Error(`Invalid user field name: ${file.fieldname}`), "");
      }
    },
    filename: function (req, file, cb) {
      cb(null, generateFilename(file));
    },
  });


  export const uploadMovieFiles = multer({
    storage: movieStorage,
    limits: {
      fileSize: 100 * 1024 * 1024,
    },
  }).fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "trailer", maxCount: 1 },
    { name: "streaming", maxCount: 1 },
    { name: "actor", maxCount: 1 },
    { name: "crew", maxCount: 1 },
  ]);

  export const userFilesUpload = multer({
    storage: userStorage,
    limits: {
      fileSize: 100 * 1024 * 1024,
    },
  }).fields([
    { name: "video", maxCount: 1 },
    { name: "audio", maxCount: 1 },
    { name: "avatar", maxCount: 1 },
  ]);
