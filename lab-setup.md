---
layout: default
title: Build your virtual lab (Windows)
---

# Build your virtual lab on Windows

<p class="lead">Never set up a virtual machine before? Start here. Part 1 explains the ideas in plain English. Part 2 walks you through building a Linux lab on your Windows PC, click by click.</p>

> **Time needed:** about 60 to 90 minutes, most of it waiting for downloads and the install. **Cost:** free.

**Jump to:** [Part 1: VM primer](#part-1-virtual-machine-primer) · [Part 2: Step-by-step walkthrough](#part-2-step-by-step-walkthrough) · [Fixing common problems](#fixing-common-problems) · [Glossary](#glossary)

## Part 1: Virtual machine primer

### What is a virtual machine?

A **virtual machine (VM)** is a computer that runs as a program inside your real computer. It has its own (pretend) CPU, memory, hard drive and network card, and you install a full operating system on it, just like a real PC.

Think of it like a **fish tank in your living room**. The fish live in their own complete little world. If something goes wrong in the tank, your living room stays dry. In the same way, if you break Linux inside a VM (and you will, that's how you learn), your Windows computer is completely unaffected.

### Why we use VMs to study Linux+

- **Safe to break.** You can delete system files, mess up the bootloader or lock yourself out, then undo it in seconds.
- **No second computer needed.** You can run several Linux machines on one laptop.
- **It's on the exam.** Virtualization and containers are part of the System Management domain, so setting this up is studying.

### The key words

| Term | What it means | Fish tank version |
|---|---|---|
| **Host** | Your real computer and its operating system (Windows) | The living room |
| **Guest** | The operating system running inside the VM (Linux) | The fish |
| **Hypervisor** | The software that creates and runs VMs (we use VirtualBox) | The tank itself |
| **ISO file** | A single file that holds an operating system installer, like a digital install DVD | The bag the fish came home in |
| **Virtual disk** | A file on your PC that the VM uses as its hard drive (`.vdi` in VirtualBox) | The gravel and water |
| **Snapshot** | A saved point in time you can roll the VM back to | A photo you can magically restore |

### Two types of hypervisor

- **Type 1 ("bare metal")** runs directly on the hardware with no normal OS underneath. Used in data centers. Examples: VMware ESXi, KVM, Microsoft Hyper-V.
- **Type 2 ("hosted")** is an app you install on Windows, macOS or Linux. Great for labs. Examples: **VirtualBox**, VMware Workstation.

We use **VirtualBox** because it's free, works on Windows 10 and 11, and is the most common choice in classes. Expect a question on Type 1 vs Type 2 on the exam.

### Sharing your PC's resources

Everything the VM uses comes out of your real computer while the VM is running, and goes back when you shut it down.

- **Memory (RAM):** give the VM a slice and leave enough for Windows. If you have 8 GB total, give the VM 2 GB. With 16 GB, give it 4 GB.
- **CPU cores:** 2 is plenty for a Linux lab.
- **Disk:** the virtual disk is **dynamically allocated**, which means a "25 GB" disk only uses the space actually filled, often 5 to 8 GB at first.

### How the VM gets online (network modes)

| Mode | What it does | When to use it |
|---|---|---|
| **NAT** (default) | The VM shares your PC's internet connection. It can reach out, but other devices can't reach in. | Almost always. Start here. |
| **Bridged** | The VM joins your home network like a separate device, with its own IP address. | When another computer must reach the VM. Often blocked on school or work Wi-Fi. |
| **Host-only** | A private network between your PC and its VMs, with no internet. | Practicing networking between VMs. |
| **NAT Network** | Several VMs share internet AND can talk to each other. | Multi-VM labs (for example, a server and a client). |

### Why snapshots matter

Before any risky lab, take a snapshot. If you break the system, restore the snapshot and you're back where you were in seconds, no reinstall needed. Name them clearly, like `fresh-install` or `before-LVM-lab`.

### Which Linux should I install?

The exam covers two big families, and commands differ between them (`dnf` vs `apt`, `firewalld` vs `ufw`). Ideally build one of each:

- **Rocky Linux** (Red Hat family): free and nearly identical to Red Hat Enterprise Linux. This walkthrough uses it.
- **Ubuntu Server** or **Debian** (Debian family): the same steps work with small differences in the installer.

## Part 2: Step-by-step walkthrough

### Step 1: Check your computer

**You need:** Windows 10 or 11, at least **8 GB RAM** (16 GB is more comfortable), about **40 GB free disk space**, and a processor that supports **hardware virtualization** (almost all from the last 10 years do).

**Check virtualization is turned on:**

1. Press **Ctrl + Shift + Esc** to open Task Manager.
2. Click **Performance**, then **CPU**.
3. Look for **Virtualization: Enabled** in the bottom right.

If it says **Disabled**, you need to switch it on in your PC's firmware (BIOS/UEFI):

1. Go to **Settings → System → Recovery** (Windows 11) or **Settings → Update & Security → Recovery** (Windows 10).
2. Next to **Advanced startup**, click **Restart now**.
3. Choose **Troubleshoot → Advanced options → UEFI Firmware Settings → Restart**.
4. Find the setting (usually under *Advanced*, *CPU Configuration* or *Security*). It's called **Intel Virtualization Technology (VT-x)**, **Intel VT**, **SVM Mode** or **AMD-V**. Set it to **Enabled**.
5. Save and exit (often **F10**).

> **Why:** the hypervisor relies on special CPU features to run VMs at near-normal speed. Many PCs ship with them switched off.

> **ARM laptops:** if your laptop has a Qualcomm Snapdragon chip (check **Settings → System → About → Processor**), download the **ARM64 / aarch64** versions of VirtualBox and Linux instead of x86_64. Ask in class if you're unsure.

### Step 2: Install VirtualBox

1. Go to [virtualbox.org/wiki/Downloads](https://www.virtualbox.org/wiki/Downloads) and click **Windows hosts**.
2. Run the downloaded installer and accept the defaults.
3. It will warn that your **network will disconnect briefly**. That's normal: it's adding virtual network cards. Click **Yes**.
4. If it asks to install **device software** from Oracle, click **Install**.
5. If the installer says you need the **Microsoft Visual C++ Redistributable**, download it from Microsoft (search "Visual C++ Redistributable latest"), install it, then run the VirtualBox installer again.

> **Why:** VirtualBox is the hypervisor, the "tank" that will hold your Linux machines.

### Step 3: Download Linux

1. Go to [rockylinux.org/download](https://rockylinux.org/download).
2. Under **x86_64**, download the **Minimal** ISO (about 2 GB). Save it somewhere easy to find, like a `ISOs` folder in Documents.

> **Why Minimal?** It installs only the basics, with no desktop. Linux servers (and the exam) are command-line first, so this is the best practice. You'll install extra tools yourself, which is good practice too.

> **Note:** the newest Rocky release needs a fairly modern CPU. If the installer won't start in Step 5, download the previous major version (Rocky 9) instead. Everything in our notes works on both.

### Step 4: Create the virtual machine

1. Open **VirtualBox** and click **New**.
2. Fill in the first screen:
   - **Name:** `rocky-lab`
   - **ISO Image:** click the box and pick the Rocky ISO you downloaded. VirtualBox fills in the type and version for you.
   - Tick **Skip Unattended Installation**.
3. **Hardware:** set **Base Memory** to **2048 MB** (or 4096 if you have 16 GB RAM) and **Processors** to **2**.
4. **Virtual Hard disk:** choose **Create a Virtual Hard Disk Now** and set it to **25 GB**. Leave *Pre-allocate Full Size* **unticked**.
5. Click **Finish**.

> **Why skip unattended install?** VirtualBox can install Linux for you automatically, but doing it yourself teaches you partitions, users and networking, which are all exam topics.

**Optional but recommended: add practice disks for storage labs.** With the VM selected (and powered off), click **Settings → Storage**, click the **SATA controller**, then the small **Add hard disk** icon → **Create**. Make two 5 GB disks. Inside Linux they'll appear as `/dev/sdb` and `/dev/sdc`, ready for partitioning, LVM and RAID practice without touching your main disk.

### Step 5: Install Rocky Linux

1. Select `rocky-lab` and click **Start**. A window opens showing the VM's "screen".
2. Use the arrow keys to choose **Install Rocky Linux** and press **Enter**.
3. Pick your language and click **Continue**.
4. You're now at the **Installation Summary** hub. Visit each item marked with a warning:
   - **Installation Destination:** click it, make sure the 25 GB disk is ticked, leave **Automatic** selected, click **Done**.
   - **Network & Host Name:** switch the Ethernet connection **ON** (top right). Change the host name at the bottom to `rocky-lab` and click **Apply**, then **Done**.
   - **Root Password:** set one you'll remember. This is the all-powerful admin account.
   - **User Creation:** create your everyday account (for example `student`) and tick **Make this user administrator**. Click **Done**.
5. Click **Begin Installation**. Grab a coffee (5 to 15 minutes).
6. Click **Reboot System** when it finishes. If the installer starts again, close the VM, go to **Settings → Storage**, click the ISO under the optical drive and choose **Remove Disk from Virtual Drive**, then start the VM again.

> **Why "Make this user administrator"?** It adds you to the `wheel` group, which lets you run admin commands with `sudo`. Logging in as root every day is bad practice, and the exam expects you to know why.

**Mouse stuck inside the VM?** Press the **right Ctrl** key (the "Host key") to release it.

### Step 6: First login and update

Log in as `student` with your password. Nothing appears on screen as you type the password. That's normal on Linux. Then run:

```bash
sudo dnf update -y        # install all updates
sudo dnf install -y vim nano bash-completion tar lsof
ip addr                   # note your IP address
sudo reboot
```

> **Why update first?** It's the first thing you'd do on any real server, and it confirms networking works.

### Step 7: Take your first snapshot

1. Shut down the VM: `sudo poweroff`.
2. In VirtualBox, select `rocky-lab`, click the **menu icon (☰)** next to it → **Snapshots**.
3. Click **Take**, name it `fresh-install`, and add a note like *"Updated, nothing else changed"*.

Now if you ever wreck the system, select the snapshot and click **Restore**.

### Step 8 (optional): Connect from Windows with SSH

Typing in the VirtualBox window works, but connecting from a real terminal lets you copy and paste. It's also how you'll manage real servers.

1. With the VM **off**, go to **Settings → Network → Adapter 1 (NAT) → Advanced → Port Forwarding**.
2. Click the **+** icon and fill in: **Name** `ssh`, **Protocol** `TCP`, **Host Port** `2222`, **Guest Port** `22`. Click **OK**.
3. Start the VM. On Windows, open **Terminal** (or PowerShell) and run:

```powershell
ssh -p 2222 student@127.0.0.1
```

4. Type `yes` the first time to trust the VM's key, then enter your password.

> **Why port forwarding?** In NAT mode nothing can reach the VM from outside. This rule says "anything sent to port 2222 on my PC goes to port 22 (SSH) on the VM".

### Step 9: Build a second, Debian-family VM

Repeat Steps 4 to 7 with [Ubuntu Server](https://ubuntu.com/download/server) (choose the latest LTS) or [Debian](https://www.debian.org/distrib/). Name it `ubuntu-lab`. The installer looks different but asks the same questions: disk, network, user, password. On Ubuntu Server, tick **Install OpenSSH server** when asked. Use host port `2223` if you set up SSH forwarding.

Now you can try every command on both families and see the differences for yourself.

## Fixing common problems

| Problem | Fix |
|---|---|
| "VT-x is not available" or "AMD-V is disabled" | Turn on virtualization in the BIOS/UEFI (Step 1). |
| VM is very slow, or a green turtle icon appears in the VM's status bar | Windows' Hyper-V is in use (it's used by WSL, Docker Desktop and Memory Integrity). VirtualBox still works, just slower. Ask your instructor before turning those features off. |
| "Not enough memory" when starting | Close other apps, or lower the VM's memory to 2048 MB in **Settings → System**. |
| Black screen or the installer won't boot | Check the ISO is attached in **Settings → Storage**. For Rocky, try the previous version (see Step 3). |
| No internet inside the VM | Check **Settings → Network** is **NAT**, and that the connection was switched ON during install. Fix later with `nmcli con up enp0s3` (your name may differ, see `nmcli con show`). |
| The installer starts again after rebooting | Remove the ISO from the virtual drive (end of Step 5). |
| Forgot the password | Restore your snapshot, or practice the root password reset, which is a classic exam skill. |

## Glossary

- **BIOS/UEFI:** the firmware that starts your computer before Windows loads.
- **Guest Additions:** optional VirtualBox drivers for better screen size and shared clipboard. Not needed for server (no desktop) VMs.
- **Host key:** the key (right Ctrl by default) that frees your mouse and keyboard from the VM.
- **ISO:** a disk image file containing an operating system installer.
- **LTS:** Long Term Support, a release that gets updates for several years.
- **Port forwarding:** a rule that sends network traffic from one port on your PC to a port on the VM.
- **Snapshot:** a saved state of a VM you can roll back to.
- **`sudo`:** runs a single command as the administrator (root).
- **`wheel` group:** the Red Hat family's admin group. Members can use `sudo`. On Ubuntu it's called `sudo`.
