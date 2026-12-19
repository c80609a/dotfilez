#!/bin/sh
# chezmoi runs this script after it writes the KWin script files, and runs it again only when this file changes.

# kwriteconfig6 turns on the "shareddesktopacrossactivities" KWin script in ~/.config/kwinrc.
kwriteconfig6 --file kwinrc --group Plugins --key shareddesktopacrossactivitiesEnabled true

# qdbus6 asks the running KWin to reload its config; without a Plasma session KWin loads the script at next login.
qdbus6 org.kde.KWin /KWin reconfigure >/dev/null 2>&1 || true
