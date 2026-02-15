Set oWS = WScript.CreateObject("WScript.Shell")
sLinkFile = "C:\Users\kce\OneDrive\Desktop\Supermarket POS.lnk"
Set oLink = oWS.CreateShortcut(sLinkFile)
oLink.TargetPath = "c:\Users\kce\Music\pos\pos-system\run-pos.bat"
oLink.WorkingDirectory = "c:\Users\kce\Music\pos\pos-system"
oLink.Save
