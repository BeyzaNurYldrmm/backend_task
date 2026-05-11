const enumm = require('../config/enum');
class response {
    constructor(status, message, data) {
        this.status = status;
        this.message = message;
        this.data = data;
    }

    static success(code, data) {
        return new response(code, "success", data);
    }

    static error(error) {
        if (error instanceof Error) {
            return {
                code: error.code,
                error: {
                    message: error.message,
                    description: error.description
                }
            };
        }

        return {
            code: enumm.HTTP_CODES.INTERNAL_SERVER_ERROR,
            error: {
                message: 'Internal Server Error',
                description: error.message || 'An unexpected error occurred'
            }
        };
    }
}

module.exports = response;