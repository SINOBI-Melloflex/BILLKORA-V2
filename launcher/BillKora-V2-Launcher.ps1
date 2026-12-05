Add-Type -AssemblyName System.Windows.Forms,System.Drawing
$root = Split-Path -Parent ([Diagnostics.Process]::GetCurrentProcess().MainModule.FileName)
Set-Location $root
$Port = 4050
$ico = Join-Path $root 'billkora2.ico'
$profileDir = Join-Path $root '.profile'
$script:watch = $false; $script:seen = $false; $script:t0 = Get-Date
function Up { try { $c = New-Object Net.Sockets.TcpClient; $a = $c.BeginConnect('127.0.0.1',$Port,$null,$null); $ok = $a.AsyncWaitHandle.WaitOne(300); $r = ($ok -and $c.Connected); $c.Close(); $r } catch { $false } }
$browser = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Google\Chrome\Application\chrome.exe","${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
function OpenApp {
  if ($browser) {
    Start-Process $browser -ArgumentList "--app=http://localhost:$Port","--user-data-dir=`"$root\.profile`"","--window-size=1366,820" | Out-Null
    $script:watch = $true; $script:seen = $false; $script:t0 = Get-Date
  } else { Start-Process "http://localhost:$Port" | Out-Null }
}
function WinAlive {
  try {
    $procs = Get-CimInstance Win32_Process -Filter "Name='msedge.exe' OR Name='chrome.exe'" -ErrorAction Stop
    foreach ($x in $procs) {
      $c = [string]$x.CommandLine
      if ($c.IndexOf($profileDir,[StringComparison]::OrdinalIgnoreCase) -ge 0 -and $c.Contains('--app=') -and -not $c.Contains('--type=')) {
        $gp = Get-Process -Id $x.ProcessId -ErrorAction SilentlyContinue
        if ($gp -and $gp.MainWindowHandle -ne 0) { return $true }
      }
    }
    return $false
  } catch { return $true }
}
$node = Join-Path $root 'runtime\node.exe'
if (-not (Test-Path $node)) { $node = (Get-Command node -ErrorAction SilentlyContinue).Source }
if (-not $node) { [Windows.Forms.MessageBox]::Show('BillKora V2 runtime is missing. Please run BillKora V2 Setup again.','BillKora V2') | Out-Null; exit }
if (Up) { OpenApp | Out-Null; exit }
$srv = Start-Process $node -ArgumentList 'server.js' -WorkingDirectory $root -WindowStyle Hidden -PassThru
for ($i=0; $i -lt 60 -and -not (Up); $i++) { Start-Sleep -Milliseconds 250 }
if (-not (Up)) { [Windows.Forms.MessageBox]::Show('BillKora V2 could not start. Please run BillKora V2 Setup again to repair it.','BillKora V2') | Out-Null; exit }
function Ask {
  $f = New-Object Windows.Forms.Form; $f.Text='BillKora V2'; $f.Size='400,170'; $f.StartPosition='CenterScreen'
  $f.FormBorderStyle='FixedDialog'; $f.MaximizeBox=$false; $f.MinimizeBox=$false; $f.TopMost=$true
  $l = New-Object Windows.Forms.Label; $l.Text='Closing BillKora V2 - what do you want to do?'; $l.AutoSize=$true; $l.Location='20,20'
  $b1 = New-Object Windows.Forms.Button; $b1.Text='Run in Background'; $b1.Size='160,36'; $b1.Location='20,60'; $b1.DialogResult='Yes'
  $b2 = New-Object Windows.Forms.Button; $b2.Text='Close Permanently'; $b2.Size='160,36'; $b2.Location='200,60'; $b2.DialogResult='No'
  $f.Controls.AddRange(@($l,$b1,$b2)); "$($f.ShowDialog())"
}
function QuitApp {
  $tray.Visible = $false
  if ($srv -and -not $srv.HasExited) { Stop-Process -Id $srv.Id -Force }
  [Windows.Forms.Application]::Exit()
}
OpenApp
$tray = New-Object Windows.Forms.NotifyIcon
if (Test-Path $ico) { $tray.Icon = New-Object Drawing.Icon($ico) }
$tray.Text = 'BillKora V2 (running)'; $tray.Visible = $true
$menu = New-Object Windows.Forms.ContextMenuStrip
$mi1 = $menu.Items.Add('Open BillKora V2'); $mi1.add_Click({ OpenApp })
$mi2 = $menu.Items.Add('Exit BillKora V2'); $mi2.add_Click({ QuitApp })
$tray.ContextMenuStrip = $menu
$tray.add_DoubleClick({ OpenApp })
$timer = New-Object Windows.Forms.Timer; $timer.Interval = 2000
$timer.add_Tick({
  if (-not $script:watch) { return }
  if (WinAlive) { $script:seen = $true; return }
  if ((-not $script:seen) -and (((Get-Date) - $script:t0).TotalSeconds -lt 30)) { return }
  $script:watch = $false; $timer.Stop()
  if ((Ask) -eq 'No') { QuitApp } else { $timer.Start() }
})
$timer.Start()
[Windows.Forms.Application]::Run()
