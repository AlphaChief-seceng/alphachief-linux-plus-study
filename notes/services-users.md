---
layout: default
title: Services and User Management
---

# Services and User Management <span class="pct">20%</span>

## systemd

```bash
systemctl enable --now nginx   # start now AND at every boot
systemctl status nginx
systemctl restart nginx
systemctl daemon-reload        # after editing or adding a unit file
systemctl mask nginx           # make it impossible to start
systemctl list-units --failed
```

Your own unit files go in `/etc/systemd/system/`. Override a vendor unit with `systemctl edit name` instead of editing `/usr/lib/systemd/system/`.

## Users and groups

```bash
useradd -m -s /bin/bash alice
passwd alice
usermod -aG wheel alice   # -a appends; without it you REPLACE all groups
id alice
chage -l alice            # password ageing info
chage -M 90 alice         # max 90 days between changes
userdel -r alice          # -r removes the home directory too
```

Files: `/etc/passwd` (accounts), `/etc/shadow` (password hashes, ageing), `/etc/group`.

## Scheduling

Cron fields: **minute hour day-of-month month day-of-week**.

```
30 2 * * 1   /usr/local/bin/backup.sh   # 02:30 every Monday
*/15 * * * * /usr/local/bin/check.sh    # every 15 minutes
```

Edit with `crontab -e`. List with `crontab -l`. systemd timers (`systemctl list-timers`) are the modern alternative. `at` runs a job once.

## Processes and signals

| Signal | Number | Meaning |
|---|---|---|
| SIGHUP | 1 | Reload config (for many daemons) |
| SIGINT | 2 | Ctrl+C |
| SIGKILL | 9 | Kill now, cannot be caught |
| SIGTERM | 15 | Ask nicely to stop (default for `kill`) |

`ps aux`, `top`/`htop`, `pgrep`, `pkill`, `nice -n 10 cmd`, `renice`. Jobs: `bg`, `fg`, `jobs`, `nohup`.

## Logs

```bash
journalctl -u sshd          # one service
journalctl -b -p err        # errors since this boot
journalctl -f               # follow live
```
