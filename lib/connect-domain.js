var domain = require('domain');

module.exports = function () {
	return function domainMiddleware(req, res, next) {
		var reqDomain = domain.create();
		var errorHandled = false;

		reqDomain.on('error', function (err) {
			// Domain#dispose() was removed in Node.js >= 0.11, so only the
			// first error is forwarded and subsequent errors are ignored.
			if (errorHandled) {
				return;
			}
			errorHandled = true;
			next(err);
		});

		reqDomain.run(next);
	};
};
