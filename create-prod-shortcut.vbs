Set oWS = WScript.CreateObject("WScript.Shell")
sLinkFile = oWS.SpecialFolders("Desktop") & "\SuperPOS.lnk"
Set oLink = oWS.CreateShortcut(sLinkFile)
oLink.TargetPath = "C:\Users\kce\Music\pos\pos-system\dist\win-unpacked\SuperPOS.exe"
oLink.WorkingDirectory = "C:\Users\kce\Music\pos\pos-system\dist\win-unpacked"
oLink.Description = "Supermarket POS System"
oLink.Save
