'use strict';

const Middleware = require('../Base/Middleware');

/**
 * @module cerberus-mvc/Middleware/Cors
 * @class Cors
 * @extends Middleware
 * @description Middleware class providing cors patching to outgoing response
 * @author Paul Smith (ulsmith) <p@ulsmith.net> <pa.ulsmith.net>
 * @copyright 2020 Paul Smith (ulsmith) all rights reserved
 * @license MIT
 */
class Cors extends Middleware {

	/**
	 * @public @static @method corsHeaders
	 * @description Build CORS headers when the request origin is on the allow list
	 * @param {String} origin The request Origin header
	 * @param {String} corsList Comma separated allow list from CMVC_CORS_LIST
	 * @return {Object} CORS headers, or an empty object when the origin is not allowed
	 */
	static corsHeaders(origin, corsList) {
		if (!origin || !corsList) return {};

		const allowed = String(corsList).split(',').map((item) => item.trim()).filter((item) => item);
		if (!allowed.includes(origin)) return {};

		return {
			'Access-Control-Allow-Origin': origin,
			'Access-Control-Allow-Credentials': 'true',
			'Access-Control-Allow-Headers': 'Accept, Cache-Control, Content-Type, Content-Length, Authorization, Pragma, Expires, Api-Key, Accept-Encoding',
			'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS, PATCH',
			'Access-Control-Expose-Headers': 'Cache-Control, Content-Type, Authorization, Pragma, Expires',
			'Vary': 'Origin'
		};
	}

    /**
	 * @public @method out
	 * @description Invoke middleware for outgoing response
     * @param {Object} response The outgoing response to API Gateway
     * @param {Object} context The lambda context
     */
	out(response) {
		// update headers on way back out, for all requests that are not options (handled by API gateway directly)
		response.headers = response.headers || {};

		const origin = this.$client && this.$client.origin;
		const cors = Cors.corsHeaders(origin, this.$environment && this.$environment.CMVC_CORS_LIST);

		if (!cors['Access-Control-Allow-Origin']) {
			delete response.headers['Access-Control-Allow-Origin'];
			delete response.headers['Access-Control-Allow-Credentials'];
			delete response.headers['Access-Control-Allow-Headers'];
			delete response.headers['Access-Control-Allow-Methods'];
			delete response.headers['Access-Control-Expose-Headers'];
			return response;
		}

		Object.assign(response.headers, cors);
		return response;
	}
}

module.exports = Cors;
