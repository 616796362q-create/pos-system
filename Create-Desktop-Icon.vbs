Set WshShell = WScript.CreateObject("WScript.Shell")
strDesktop = WshShell.SpecialFolders("Desktop")
Set oShellLink = WshShell.CreateShortcut(strDesktop & "\SuperPOS.lnk")
oShellLink.TargetPath = "c:\Users\kce\Music\pos\pos-system\START-APP.bat"
oShellLink.WindowStyle = 1
oShellLink.IconLocation = "shell32.dll, 3"
oShellLink.Description = "Launch SuperPOS System"
oShellLink.WorkingDirectory = "c:\Users\kce\Music\pos\pos-system"
oShellLink.Save
