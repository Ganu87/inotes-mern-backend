'use strict';

const { RESPONSE_MAPPING } = require('../constants/responseObj');

const responseObjectV1 = ({
    //responseType = RESPONSE_MAPPING.ok,
    type = 'ok',
    message = '',
    data = {},
    errors = []
} = {}) => {

    const responseType = RESPONSE_MAPPING[type]||RESPONSE_MAPPING.ok;
    console.log(responseType)
    const { success, displayMessage, httpStatusCode, customStatusCode, responseMessage } = responseType;

    return {
        success,
        httpStatusCode,
        customStatusCode,
        responseMessage,
        msg: message || displayMessage,
        data,
        errors
    }
};

module.exports = {
    responseObjectV1,
}