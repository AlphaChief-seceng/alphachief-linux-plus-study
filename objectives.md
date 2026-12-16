---
layout: default
title: Exam objectives
---

# Exam objectives

XK0-006 has five domains. The percentage is roughly how much of the exam each one is worth, so spend your time in the same proportion.

| Domain | Weight | Notes |
|---|---|---|
| 1. System Management | 23% | [Notes]({{ '/notes/system-management/' | relative_url }}) |
| 2. Services and User Management | 20% | [Notes]({{ '/notes/services-users/' | relative_url }}) |
| 3. Security | 18% | [Notes]({{ '/notes/security/' | relative_url }}) |
| 4. Automation, Orchestration, and Scripting | 17% | [Notes]({{ '/notes/automation/' | relative_url }}) |
| 5. Troubleshooting | 22% | [Notes]({{ '/notes/troubleshooting/' | relative_url }}) |

> The official objectives PDF is the source of truth. Download it free from CompTIA (see [Resources]({{ '/resources/' | relative_url }})) and tick items off as you study.

## What each domain covers

### System Management
Boot process and GRUB, kernel modules and parameters, storage (partitions, LVM, RAID, filesystems), mounting and `/etc/fstab`, networking config, package management, files and directories, archiving and compression, containers and virtualization basics.

### Services and User Management
Users, groups and passwords, `systemd` units and targets, scheduling with `cron` and timers, process management and signals, logging with `journalctl`, common network services.

### Security
File permissions, special bits and ACLs, SSH hardening, firewalls (`firewalld`, `ufw`, `nftables`), SELinux and AppArmor, PAM, encryption (LUKS, GPG), certificates, least privilege with `sudo`.

### Automation, Orchestration, and Scripting
Bash scripting (variables, tests, loops, exit codes), Git, infrastructure as code ideas (Ansible, idempotence), containers and orchestration concepts, basic Python awareness, AI-assisted automation awareness.

### Troubleshooting
Reading symptoms and logs, CPU, memory and disk problems (load, `iowait`, OOM, full disks, inodes), network problems (DNS, routes, ports), boot and service failures, permission problems.
