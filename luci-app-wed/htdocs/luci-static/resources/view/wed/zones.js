'use strict';
'require view';
'require form';
'require fs';
'require uci';

/* Adds a Wireless Ethernet Dispatch section to the stock firewall page, right
 * under Routing/NAT Offloading. The stock view is loaded as is; only the
 * moment it adds its zone list is used to slip this section in first. */

function addSection(map, running) {
	const s = map.section(form.NamedSection, 'main', 'wed', _('Wireless Ethernet Dispatch'),
		_('Passes hardware offloaded traffic straight to the Wi-Fi chip without using the CPU. Requires hardware flow offloading. Changes take effect after a reboot.'));
	s.uciconfig = 'wed';
	s.addremove = false;

	let o = s.option(form.Flag, 'enabled', _('Enable WED'));
	o.rmempty = false;

	o = s.option(form.DummyValue, '_running', _('Status'));
	o.cfgvalue = function() {
		const wanted = uci.get('wed', 'main', 'enabled') == '1';
		const fw = uci.sections('firewall', 'defaults')[0] || {};

		if (wanted != running)
			return wanted ? _('Off, turns on after a reboot') : _('On, turns off after a reboot');

		if (running && !(fw.flow_offloading == '1' && fw.flow_offloading_hw == '1'))
			return _('On, but idle until hardware flow offloading is selected');

		return running ? _('On') : _('Off');
	};
}

return view.extend({
	__init__() {
		return Promise.all([
			L.resolveDefault(fs.trimmed('/sys/module/mt7915e/parameters/wed_enable'), ''),
			L.resolveDefault(uci.load('wed'), null)
		]).then(([ state ]) => {
			const stock = form.Map.prototype.section;

			/* no supported driver, or no permission to see it: stock page */
			if (/^[YN01]$/.test(state) && uci.get('wed', 'main')) {
				form.Map.prototype.section = function(cls, type, ...args) {
					if (this.config == 'firewall' && cls === form.GridSection && type == 'zone') {
						form.Map.prototype.section = stock;
						this.chain('wed');
						addSection(this, /^[Y1]$/.test(state));
					}

					return stock.call(this, cls, type, ...args);
				};
			}

			return L.require('view.firewall.zones');
		}).catch((err) => L.error(err));
	}
});
