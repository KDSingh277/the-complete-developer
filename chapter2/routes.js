// Listing 2-22

import fetch, { FetchError } from "node-fetch";

/**
 * @typedef {Object} APIUser
 * @property {number} id
 * @property {string} name
 */

/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {{ message: string }}
 */
const routeHello = (req, res) => {
    res.setHeader("X-Textbook-Example", 123);
    return { message: "Hello World!" };
};

/**
 * @param {import("express").Request<{limit: string}>} req
 * @param {import("express").Response} res
 * @returns {Promise<{length: number, names: string}>}
 */
const routeAPINames = async (req, res) => {
    const url = "https://www.usemodernfullstack.dev/api/v1/users";

    /** @type {APIUser[]} */
    let data;

    const response = await fetch(url);
    data = /** @type {APIUser[]} */  (await response.json());

    const max = parseInt(req.params.limit, 10);
    const names = data
        .slice(0, max)
        .map((item) => `id: ${item.id}, name: ${item.name}`)
        .join("<br>");

    return { length: names.length, names: names };
};

export { routeHello, routeAPINames };
