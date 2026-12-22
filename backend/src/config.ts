export const appConfig = {
  // mongoUri: `mongodb://admin:secret@localhost:27017/noteTaking?authSource=admin`
  mongoUri: process.env["MONGO_URI"]
}
