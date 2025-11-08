'use strict';
const { access } = require('node:fs');
const { STATUS_CODES } = require('node:http');

const APP_PREFIX = 'I_NOTES';

const RESPONSE_MAPPING = {
    ok: {
        success: true,
        httpStatusCode: 200,
        customStatusCode: `${APP_PREFIX}_2000`,
        displayMessage: 'Completed',
        responseMessage: STATUS_CODES[200]
    },
    error: {
        success: false,
        httpStatusCode: 200,
        customStatusCode: `${APP_PREFIX}_2000`,
        displayMessage: 'Error Occured',
        responseMessage: STATUS_CODES[200]
    },
    unauthorized: {
        success: false,
        httpStatusCode: 401,
        customStatusCode: `${APP_PREFIX}_4000`,
        displayMessage: 'Unauthorized',
        responseMessage: STATUS_CODES[401]
    },
    accessDenied: {
        success: false,
        httpStatusCode: 400,
        customStatusCode: `${APP_PREFIX}_4101`,
        displayMessage: 'Dont have permission to access this',
        responseMessage: 'Insufficient Privillages'
    }
}

module.exports = {
    RESPONSE_MAPPING,
};