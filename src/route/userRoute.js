import { Router } from "express";
import { User } from "../schema/model.js";

export const userRoute = Router();

userRoute
  .route("/")
  // .get((req,res,next) => {
  //     res.json("This is first route get method from user!");
  // })

  // .post( (req,res,next) => {
  //     res.json(`User route -> Hello my name is ${req.body.name}! and and I live in ${req.body.address}`);
  // })

  // .patch( (req,res,next) => {
  //     res.json(`User route ->  Hello The name was update and the ${req.body.name} and the ${req.body.address}`);
  // })

  // .delete( (req,res,next) => {
  //     res.json("User route ->  This is first route delete method!");
  // })

  .post(async (req, res, next) => {
    try {
      let result = await User.create(req.body);

      res.status(200).json({
        sucess: true,
        message: "User created successfully",
        result: result,
      });
    } catch (error) {
      res.status(400).json({
        sucess: false,
        message: error.message,
      });
    }
  })

userRoute
  .route("/:id")
  .get(async (req,res,next) => {
    try {
        let result = await User.findById(req.params.id);
        res.status(200).json({
            sucess: true,
            message: "User read successfully",
            result: result,
        });
    } catch (error) {
    res.status(400).json({
      sucess: false,
      message: error.message,
    });
  }

});


