---
layout: default
title: Security
---

# Security <span class="pct">18%</span>

## Permissions

`r=4 w=2 x=1`. Owner, group, others. `chmod 640 file` gives `rw-r-----`.

| Special bit | Number | On a file | On a directory |
|---|---|---|---|
| SUID | 4000 | Runs as the file's owner | (no effect) |
| SGID | 2000 | Runs as the file's group | New files inherit the directory's group |
| Sticky | 1000 | (no effect) | Only the owner can delete their files (like `/tmp`) |

`chmod 2770 /shared` → SGID shared folder. `umask 022` → new files 644, new dirs 755.

ACLs for "one extra user" cases: `setfacl -m u:bob:rw file`, check with `getfacl file`.

## SSH hardening

In `/etc/ssh/sshd_config`:

```
PermitRootLogin no
PasswordAuthentication no   # only after key login works!
```

Then `systemctl restart sshd`. Keys: `ssh-keygen`, `ssh-copy-id user@host`.

## Firewalls

```bash
firewall-cmd --add-service=https --permanent
firewall-cmd --reload
firewall-cmd --list-all
ufw allow 22/tcp     # Debian/Ubuntu alternative
```

Without `--permanent`, a firewalld rule is lost on reload or reboot.

## SELinux

```bash
getenforce                  # Enforcing / Permissive / Disabled
setenforce 0                # permissive until reboot
ls -Z /var/www/html         # show contexts
restorecon -Rv /var/www     # fix contexts to policy default
setsebool -P httpd_can_network_connect on
```

## PAM and accounts

Lock out after failed logins with `pam_faillock` (`faillock --user alice` to view, `--reset` to clear). Lock an account with `usermod -L` or `passwd -l`.

## Encryption

Disk: LUKS via `cryptsetup luksFormat` and `cryptsetup open`. Files: `gpg -c file` (symmetric) or `gpg -e -r user file`.
