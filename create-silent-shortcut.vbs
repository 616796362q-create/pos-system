Set oWS = WScript.CreateObject("WScript.Shell")
sLinkFile = "C:\Users\kce\OneDrive\Desktop\Supermarket POS System.lnk"
Set oLink = oWS.CreateShortcut(sLinkFile)
' Target the silent VBScript instead of the batch file
oLink.TargetPath = "wscript.exe"
oLink.Arguments = """c:\Users\kce\Music\pos\pos-system\launch-silent.vbs"""
oLink.WorkingDirectory = "c:\Users\kce\Music\pos\pos-system"
' Use the favicon as the icon
oLink.IconLocation = "c:\Users\kce\Music\pos\pos-system\frontend\src\app\favicon.ico"
oLink.Save
