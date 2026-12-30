import Middleware from '../Base/Middleware';
import Response from '../System/Response';

/**
 * @module cerberus-mvc/Middleware/Cors
 * @class Cors
 * @extends Middleware
 * @description Middleware class providing cors patching to outgoing response
 * @author Paul Smith (ulsmith) <p@ulsmith.net> <pa.ulsmith.net>
 * @copyright 2020 Paul Smith (ulsmith) all rights reserved
 * @license MIT
 */
export default class Cors<T> extends Middleware<T> {

	/**
	 * @public @static @method corsHeaders
	 * @description Build CORS headers when the request origin is on the allow list
	 * @param {String} origin The request Origin header
	 * @param {String} corsList Comma separated allow list from CMVC_CORS_LIST
	 * @return {Object} CORS headers, or an empty object when the origin is not allowed
	 */
	static corsHeaders(origin: string, corsList: string): { [key: string]: string };

    /**
	 * @public @method out
	 * @description Invoke middleware for outgoing response
     * @param {Object} response The outgoing response to API Gateway
     * @param {Object} context The lambda context
     */
	out(response: Response): Response;
}