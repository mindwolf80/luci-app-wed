# luci-app-wed

Adds a "Wireless Ethernet Dispatch" section with its own switch to LuCI's
Network > Firewall > General Settings, right under Routing/NAT Offloading.

- Setting: `wed.main.enabled` in `/etc/config/wed`
- `/etc/init.d/wed` writes it to `wed_enable=` in `/etc/modules.d/mt7915e`.
  The driver reads that while loading, so a change needs a reboot.
- The stock firewall view is loaded unmodified; removing the package restores
  the stock page and leaves the driver option as last set.
