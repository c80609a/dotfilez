// KWin 6 remembers one virtual desktop per activity and switches to it right before it emits
// currentActivityChanged. This script sends the user back to the desktop they were on before that switch.

// The script keeps the activity id that KWin last announced through currentActivityChanged.
let announcedActivity = workspace.currentActivity;
// The script keeps the desktop that KWin left when KWin restored the remembered desktop of the new activity.
let desktopBeforeRestore = null;

// KWin already reports the new activity in workspace.currentActivity while it restores the remembered
// desktop, so a desktop change during an unannounced activity change is KWin's restore, not the user's.
workspace.currentDesktopChanged.connect(function (previous) {
    if (workspace.currentActivity !== announcedActivity) {
        desktopBeforeRestore = previous;
    }
});

// The script returns the user to the desktop they had before the activity switch.
workspace.currentActivityChanged.connect(function () {
    announcedActivity = workspace.currentActivity;
    if (desktopBeforeRestore) {
        const desktop = desktopBeforeRestore;
        desktopBeforeRestore = null;
        workspace.currentDesktop = desktop;
    }
});
