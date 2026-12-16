---
layout: default
title: Cheat sheet
---

# Command cheat sheet

The commands most likely to appear on the exam, grouped by job. Try each one in a lab VM at least once.

| Job | Command |
|---|---|
| List disks and partitions | `lsblk`, `blkid`, `fdisk -l` |
| Mount everything in fstab | `mount -a` |
| Grow LV and filesystem together | `lvextend -r -L +5G /dev/vg/lv` |
| Grow ext4 / XFS | `resize2fs /dev/...` / `xfs_growfs /mount` |
| Disk usage | `df -h`, `df -i` (inodes), `du -sh dir` |
| Kernel setting, persistent | file in `/etc/sysctl.d/`, then `sysctl --system` |
| Load / remove module | `modprobe name` / `modprobe -r name` |
| Start service now and at boot | `systemctl enable --now name` |
| Reload unit files | `systemctl daemon-reload` |
| Service logs | `journalctl -u name`, `journalctl -xe` |
| Add user to a group | `usermod -aG group user` |
| Password ageing | `chage -l user`, `chage -M 90 user` |
| Which package owns a file | `dnf provides`, `rpm -qf`, `dpkg -S` |
| Create / extract tar.gz | `tar -czvf a.tar.gz dir` / `tar -xzvf a.tar.gz` |
| Permissions | `chmod 640 f`, `chmod u+x f`, `chown user:group f` |
| ACLs | `setfacl -m u:bob:rw f`, `getfacl f` |
| SELinux | `getenforce`, `restorecon -Rv`, `setsebool -P` |
| Firewall | `firewall-cmd --add-service=x --permanent && firewall-cmd --reload` |
| Listening ports | `ss -tulpn` |
| IP / routes | `ip addr`, `ip route`, `nmcli con show` |
| DNS lookup | `dig`, `host`, `nslookup` |
| Open but deleted files | `lsof +L1` |
| Kill a process | `kill PID` (TERM), `kill -9 PID` (KILL), `kill -HUP PID` (reload) |
| Last exit code | `echo $?` |
| Run container with port | `podman run -d -p 8080:80 image` |

## Trick question checklist

- `usermod -G` without `-a` **removes** the user from other groups.
- `sysctl -w`, `modprobe`, `ip addr add`, `setenforce` and `firewall-cmd` without `--permanent` are all **lost on reboot**.
- After editing a unit file: `daemon-reload`. After editing `/etc/default/grub`: regenerate `grub.cfg`.
- XFS can grow but **never shrink**.
- `-p 8080:80` is **host:container**.
