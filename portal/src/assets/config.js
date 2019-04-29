const Formal = {
    shareUrl: "https://h5.huoqingqing.com",
}
const Test = {
    shareUrl: "http://h5.moments.test.tianxiapai.com",
}
const url = () => {
    if (window.location.host.indexOf('192.168.200') >= 0
        || window.location.host.indexOf('localhost') >= 0
        || window.location.host.indexOf('moments.test.tianxiapai.com') >= 0) {
        return Test;
    }
    if (window.location.host.indexOf('huoqingqing.com') >= 0) {
        return Formal;
    }
}
export { Formal, Test, url }