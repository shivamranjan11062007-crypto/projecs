const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const { isLoggedIn } = require("../middleware.js");
const listingController = require("../controllers/listing.js");

const multer = require('multer');
const {storage} = require('../cloudconfig.js');
const upload = multer({ storage });

const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

//Index Route
router.get("/", wrapAsync(listingController.index));

//new Route
router.get("/new", isLoggedIn, listingController.renderNewForm);


//Show Route
router.get("/:id", wrapAsync(listingController.showListings));

//Create route
router.post("/", isLoggedIn, validateListing, upload.single("image") , wrapAsync(listingController.createListing));

//edit route
router.get("/:id/edit", isLoggedIn, validateListing, wrapAsync(listingController.renderEditForm));

//update route
router.put("/:id", isLoggedIn,upload.single("image"),validateListing, wrapAsync(listingController.updateListings));

//Delete Route
router.delete("/:id", isLoggedIn, wrapAsync(listingController.destroyListing));

module.exports = router;