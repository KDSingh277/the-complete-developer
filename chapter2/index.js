// Listing 2-23

import { routeHello, routeAPINames } from "./routes.js";
import express from "express";

const server = express();

/** @type {number} */
const port = "3000";

server.get("/hello", function (req, res) {
    const response = routeHello(req, res);

    res.status("200");
    res.send(response.toUpperCase());
});

server.get("/api/names/:limit", async function (req, res) {    let response;
    try {
        response = await routeAPINames(req, res);
    } catch (err) {
        console.log(err.message);
    }
    res.send(response.join("<br>"));
});

server.listen(port, function () {
    console.log("Listening on " + port.toFixed());
});
