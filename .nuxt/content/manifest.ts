export const checksums = {
  "blog": "v3.5.0--Yy6Uct84VOa4QL-jsyhKwX5har2i14Cp-o1XUsoNlv8"
}
export const checksumsStructure = {
  "blog": "UlVhtwnLpklx_d7pROft7q9DeO3E9693kx_IK9F4c9Y"
}

export const tables = {
  "blog": "_content_blog",
  "info": "_content_info"
}

export default {
  "blog": {
    "type": "page",
    "fields": {
      "id": "string",
      "title": "string",
      "body": "json",
      "date": "string",
      "description": "string",
      "extension": "string",
      "meta": "json",
      "navigation": "json",
      "path": "string",
      "seo": "json",
      "stem": "string"
    }
  },
  "info": {
    "type": "data",
    "fields": {}
  }
}