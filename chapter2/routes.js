// Listing 2-22

import fetch from "node-fetch";

/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {string}
 */
const routeHello = (req, res) => "Hello World!";

/**
 * @typedef {Object} APIUser
 * @property {number} id
 * @property {string} name
 */

/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<string>}
 */
const routeAPINames = async (req, res) => {
    const url = "https://www.usemodernfullstack.dev/api/v1/users";
    
    /** @type {APIUser[]} */
    let data;

    try {
        const response = await fetch(url);
        data = /** @type {APIUser[]} */ (await response.json());
    } catch (err) {
        return String(err);
    }
    const names = data
        .map((item) => `id: ${item.id}, name: ${item.name}`)

        .join("<br>");
    return names;
};

export { routeHello, routeAPINames };
