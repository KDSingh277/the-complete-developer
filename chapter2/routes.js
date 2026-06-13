// Listing 2-22

import fetch from "node-fetch";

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
 * @returns {Promise<string>}
 */
const routeAPINames = async (req, res) => {
    const url = "https://www.usemodernfullstack.dev/api/v1/users";
    
    /** @type {APIUser[]} */
    let data;

    try {
        const response = await fetch(url);
        data =  await response.json();
    } catch (err) {
        return err;
    }

    const max = req.params.max.toFixed(0);

    const names = data
        .slice(0, max)
        .map((item) => `id: ${item.userId}, name: ${item.fullName}`)
        .join("<br>");

    return names.length;
};

export { routeHello, routeAPINames };
