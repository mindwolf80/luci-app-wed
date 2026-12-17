# luci-app-wed

Adds a "Wireless Ethernet Dispatch" section with its own switch to LuCI's
Network > Firewall > General Settings, right under Routing/NAT Offloading.

- Setting: `wed.main.enabled` in `/etc/config/wed`
- `/etc/init.d/wed` writes it to `wed_enable=` in `/etc/modules.d/mt7915e`.
  The driver reads that while loading, so a change needs a reboot.
- The stock firewall view is loaded unmodified; removing the package restores
  the stock page and leaves the driver option as last set.

## Install

Only for routers that use the `mt7915e` Wi-Fi driver on a MediaTek SoC with WED
hardware. Download the `.apk` from the Releases page, then:

    scp -O luci-app-wed-*.apk root@192.168.1.1:/tmp/
    ssh root@192.168.1.1 'apk add --allow-untrusted /tmp/luci-app-wed-*.apk'

Installing keeps the driver's current WED setting. If Wi-Fi misbehaves after a
change, set `wed_enable=0` in `/etc/modules.d/mt7915e` and reboot.

## Build

Needs an OpenWrt 25.12 SDK with the LuCI feed installed. The package lands in
`dist/`.

    SDK=/path/to/sdk ./build.sh

## Tested on

GL.iNet Flint 2 (GL-MT6000), OpenWrt 25.12.6, with WED already on. Switching it
from this page followed by a reboot has not been tried on hardware yet.

## License

Apache-2.0
