/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["invoicejavier/invoices/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
