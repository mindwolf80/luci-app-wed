#
# This is free software, licensed under the Apache License, Version 2.0 .
#

include $(TOPDIR)/rules.mk

LUCI_TITLE:=Wireless Ethernet Dispatch switch for the LuCI firewall page
LUCI_DEPENDS:=+luci-base +luci-app-firewall
LUCI_PKGARCH:=all
LUCI_MAINTAINER:=mindwolf80 <175895365+mindwolf80@users.noreply.github.com>
LUCI_URL:=https://github.com/mindwolf80/luci-app-wed

PKG_VERSION:=1.0.0
PKG_RELEASE:=2
PKG_LICENSE:=Apache-2.0

define Package/luci-app-wed/conffiles
/etc/config/wed
endef

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature
