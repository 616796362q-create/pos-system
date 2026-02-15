Set WshShell = CreateObject("WScript.Shell")
' Start the POS system in the background without showing CMD window
WshShell.Run "npm run electron:dev", 0, false
