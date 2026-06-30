$target = "GitHub - https://api.github.com/rahibhende-collab"
$sig = '[DllImport("advapi32.dll", EntryPoint="CredDeleteW", CharSet=CharSet.Unicode, SetLastError=true)] public static extern bool CredDelete(string target, int type, int reservedFlag);'
$CredDelete = Add-Type -MemberDefinition $sig -Name 'AdvApi32' -Namespace 'PInvoke' -PassThru
$result = $CredDelete::CredDelete($target, 1, 0)
Write-Output "Deleted: $result"
cmdkey /list | Select-String -Pattern "github" -CaseSensitive:$false
