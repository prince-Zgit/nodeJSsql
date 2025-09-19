// obj/rawView.js
class RawView {
    constructor(res) {
        this.res = res;
    }

    prepare(data) {
        this.data = data;
    }

    execute() {
        this.res.json(this.data);
    }
}

module.exports = RawView;
