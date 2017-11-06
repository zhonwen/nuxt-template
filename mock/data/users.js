if (process.env.NODE_ENV === 'clean') {
  module.exports = []
  return
}

var util = require("../util")

// fake libs
var faker = require('faker')
var chance = require('chance').Chance()

// datas
var users = []

for (var i = 0; i < faker.random.number(); i++) {
  var user = util.NewObject({
    "uid": faker.random.number(),
    "nickname": faker.name.firstName(),
    "email": faker.internet.email(),
    "name": faker.internet.userName(),
    "prestige": faker.random.number(),
    "point": faker.random.number(),
    "avatar": faker.internet.avatar(),
    "role": chance.integer({min: 1, max: 3}),
    "is_banned": false,
    // "remark": faker.random.word(),
    "questions_count": chance.integer({min: 0, max: 10}),
    "answers_count": chance.integer({min: 0, max: 10}),
    "posts_count": chance.integer({min: 0, max: 10}),
    "follow_posts_count": chance.integer({min: 0, max: 10}),
    "favor_posts":[],
    "favor_goods": []
  })
  users.push(user)
}

console.log("users", users.length)

module.exports = users
