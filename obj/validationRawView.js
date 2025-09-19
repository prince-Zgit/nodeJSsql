class ValidationRawView {
    constructor(res) {
        this.res = res;
        this.responseData = {};
    }

    prepare(errors) {
        this.responseData = {
            success: false,
            message: "Validation failed! Please Send Required Fields.",
            errors: errors
        };
    }

    execute() {
        this.res.status(406).json(this.responseData);
    }
}

module.exports = ValidationRawView;
