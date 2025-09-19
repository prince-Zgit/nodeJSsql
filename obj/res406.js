// obj/res406.js
class Res406 {
    constructor(res) {
        this.res = res;
    }

    prepare(session) {
        this.session = session;
    }

    execute() {
        this.res.status(406).json({ message: "Not Acceptable", session: this.session });
    }
}

module.exports = Res406;
