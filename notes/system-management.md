---
layout: default
title: System Management
---

# System Management <span class="pct">23%</span>

## Runtime vs persistent changes

The exam loves asking whether a change survives a reboot. Rule of thumb: commands change the running system, files in `/etc` make it permanent.

| Setting | Right now (lost on reboot) | Persistent |
|---|---|---|
| Kernel parameter | `sysctl -w net.ipv4.ip_forward=1` | a file in `/etc/sysctl.d/`, then `sysctl --system` |
| Kernel module | `modprobe name` | a file in `/etc/modules-load.d/` |
| Block a module | `modprobe -r name` | `blacklist name` in `/etc/modprobe.d/` |
| Network address | `ip addr add 10.0.0.5/24 dev eth0` | `nmcli con mod ...` then `nmcli con up ...` |
| Boot options | edit at the GRUB menu with `e` | edit `/etc/default/grub`, then regenerate the config |

Regenerating GRUB config: `grub2-mkconfig -o /boot/grub2/grub.cfg` (RHEL family) or `update-grub` (Debian family).

## Boot process

Firmware (BIOS/UEFI) → bootloader (GRUB2) → kernel + initramfs → `systemd` (PID 1) → default target.

- `systemctl get-default`, `systemctl set-default multi-user.target`
- Rebuild initramfs: `dracut -f` (RHEL) or `update-initramfs -u` (Debian)
- Older kernel still installed? Pick it from the GRUB menu if a new one fails.

## Storage

```bash
lsblk                       # tree of disks, partitions, LVM, mount points
blkid                       # UUIDs and filesystem types
fdisk /dev/sdb              # MBR or GPT partitioning (gdisk / parted also)
mkfs.xfs /dev/sdb1          # make a filesystem
mount /dev/sdb1 /mnt/data   # mount now; add to /etc/fstab for boot
findmnt                     # what is mounted where
```

**LVM:** physical volume → volume group → logical volume.

```bash
pvcreate /dev/sdb1
vgcreate vgdata /dev/sdb1
lvcreate -n lvlogs -L 5G vgdata
lvextend -r -L +2G /dev/vgdata/lvlogs   # -r grows the filesystem too
```

Growing a filesystem by hand: **ext4 uses `resize2fs`**, **XFS uses `xfs_growfs`** (takes the mount point). XFS cannot shrink.

`/etc/fstab` fields: device (use `UUID=`), mount point, type, options, dump, fsck order. Test with `mount -a` before rebooting.

## Packages

| Task | RHEL family (`dnf`) | Debian family (`apt`) |
|---|---|---|
| Install | `dnf install pkg` | `apt install pkg` |
| Which package gives a file | `dnf provides /path/or/cmd` | `dpkg -S /path` (installed) |
| List installed | `rpm -qa` | `dpkg -l` |
| Files in a package | `rpm -ql pkg` | `dpkg -L pkg` |

## Archives

```bash
tar -czvf backup.tar.gz dir/   # c=create z=gzip v=verbose f=file
tar -xzvf backup.tar.gz        # x=extract
tar -tzvf backup.tar.gz        # t=list contents
tar -cJf  backup.tar.xz dir/   # J=xz, j=bzip2
```

`f` must come last because the file name follows it.

## Directory layout worth knowing

`/etc` config · `/var/log` logs · `/opt` add-on software · `/usr/local` locally built software · `/proc` and `/sys` live kernel info · `/tmp` temporary (sticky bit set).
