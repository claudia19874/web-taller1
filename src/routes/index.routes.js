import { Router } from 'express';
import teamsRouter from '../modules/teams/teams.routes.js';
import rutasJuegos from '../modules/juegos/juegos.routes.js';

const indexRouter = Router();

// Ruta teams 
indexRouter.use("/teams", teamsRouter);

// Ruta de los juegos
indexRouter.use("/juegos", rutasJuegos); 

export default indexRouter;