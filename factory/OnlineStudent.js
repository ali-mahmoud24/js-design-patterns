const Student = require('./Student');

class OnlineStudent extends Student {
  constructor(name, age, platform) {
    super(name, age);
    this.platform = platform;
  }

  getInfo() {
    return `${super.getInfo()} | Learning via: ${this.platform} | Type: Online`;
  }
}

module.exports = OnlineStudent;
