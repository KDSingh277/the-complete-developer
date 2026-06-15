// Listing 2-23

import { FetchError } from "node-fetch";
import { routeHello, routeAPINames } from "./routes.js";
import express from "express";

const server = express();

/** @type {number} */
const port = 3000;

server.get("/hello", function (req, res) {
    const response = routeHello(req, res);

    res.status(200);
    res.send(response.message.toUpperCase());
});

server.get("/api/names/:limit", async function (req, res) {
    let response = {names: "", length: 0};
    try {
        response = await routeAPINames(req, res);
    } catch (err) {
        if (err instanceof FetchError)
            console.log(err.message);
    }
    res.send(response.names);
});

server.listen(port, function () {
    console.log("Listening on " + port.toFixed());
});