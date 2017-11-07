var ObjectID = require("bson-objectid")
var faker = require('faker')
var moment = require('moment')

module.exports = {
  NewObject: function (extend) {
    var base = {}
    base.id = ObjectID().toString()
    // base.created_at = faker.date.past()
    // base.updated_at = faker.date.between(base.created_at, new Date())
    base.created_at = moment(faker.date.past()).format()
    base.updated_at = moment(faker.date.between(base.created_at, new Date())).format()
    return Object.assign(base, extend)
  }
}
