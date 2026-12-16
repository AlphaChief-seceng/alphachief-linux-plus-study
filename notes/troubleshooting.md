---
layout: default
title: Troubleshooting
---

# Troubleshooting <span class="pct">22%</span>

## Disk

| Symptom | Likely cause | Check |
|---|---|---|
| "No space left" but `df -h` shows free space | Out of **inodes** (lots of tiny files) | `df -i` |
| Deleted a huge file, space not freed | A process still has it open | `lsof +L1`, restart that process |
| Disk full | Big logs or files | <code>du -sh /var/* &#124; sort -h</code> |

## Memory and CPU

- `free -h` for memory, `uptime` for load average (compare to CPU count from `nproc`).
- High `wa` (**iowait**) in `top` or `vmstat 1` means the CPU is waiting on disk, not busy computing. Check with `iostat`.
- Processes killed at random? Look for the **OOM killer**: `journalctl -k | grep -i oom` or `dmesg`.

## Network

Work up the layers:

```bash
ip link                 # is the interface up?
ip addr                 # does it have an address?
ip route                # is there a default route?
ping 8.8.8.8            # can we reach the internet by IP?
dig example.com         # does DNS work? (also: nslookup, host)
ss -tulpn               # what is listening on which port?
```

Ping by IP works but by name fails → DNS problem (check `/etc/resolv.conf`).

## Services and boot

```bash
systemctl status name       # why did it fail?
journalctl -xeu name        # detailed logs for that unit
systemctl --failed
```

Did you edit a unit file? Run `systemctl daemon-reload`. New kernel won't boot? Pick the older one in GRUB.

## Permissions

"Permission denied" even though `ls -l` looks right → check SELinux (`ls -Z`, `ausearch -m avc`), ACLs (`getfacl`), and the execute bit on every parent directory.
