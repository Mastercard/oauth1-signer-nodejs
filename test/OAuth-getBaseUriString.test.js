const assert = require("assert");
const OAuth = require("../src/OAuth");
const getBaseUriString = require("../src/OAuth").getBaseUriString;

describe("OAuth Signer", function() {
	describe("#getBaseUriString()", function() {
		const href="HTTPS://SANDBOX.api.mastercard.com/merchantid/v1/merchantid?MerchantId=GOOGLE%20LTD%20ADWORDS%20%28CC%40GOOGLE.COM%29&Format=XML&Type=ExactMatch&Format=JSON";
		const baseUri = getBaseUriString(href);

		it("Creates a normalized URL", function() {
			assert.equal(baseUri, "https://sandbox.api.mastercard.com/merchantid/v1/merchantid");
		});

		it("Removes the default HTTPS port", function() {
			assert.equal(getBaseUriString("https://api.mastercard.com:443/service?foo=bar"), "https://api.mastercard.com/service");
		});

		it("Removes the default HTTP port", function() {
			assert.equal(getBaseUriString("http://api.mastercard.com:80/service"), "http://api.mastercard.com/service");
		});

		it("Keeps a port that is not the default for the scheme", function() {
			assert.equal(getBaseUriString("https://api.mastercard.com:8443/service"), "https://api.mastercard.com:8443/service");
			assert.equal(getBaseUriString("https://api.mastercard.com:80/service"), "https://api.mastercard.com:80/service");
			assert.equal(getBaseUriString("http://api.mastercard.com:443/service"), "http://api.mastercard.com:443/service");
		});

		it("Supports RFC examples", function() {
			assert.equal(getBaseUriString("HTTP://EXAMPLE.COM:80/r%20v/X?id=123"), "http://example.com/r%20v/X");
			assert.equal(getBaseUriString("https://www.example.net:8080/?q=1"), "https://www.example.net:8080/");
		});
	});
});
