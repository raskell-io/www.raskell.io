---
title: "Freeing disk space on Void Linux: cache, orphans, kernels"
url: https://raskell.io/articles/disk-space-void-linux-maintenance/
author: Raffael Schneider
date: 2024-05-01
updated: 2026-12-22
description: "Three commands took my Void Linux root partition from 85 to 33 percent full: xbps-remove -O for the cache, -o for orphans, and vkpurge for old kernels."
tags: [operating-systems, linux]
---

# Freeing disk space on Void Linux: cache, orphans, kernels

## In short

My Void Linux root partition had quietly filled to 85 percent after almost two years of use, and I wanted a fix without babysitting the system. Running xbps-remove -O to clean obsolete packages from the cache freed almost half of the used space on its own. Removing orphaned dependencies with xbps-remove -o and purging old kernels with vkpurge freed more, though keeping an old kernel around is a sensible safety net. The root partition dropped to 33 percent, and the episode renewed my faith in Void: simple, well-documented utilities whose answers a single search can find.

If your Void Linux root partition is filling up, three commands usually fix it:

```bash
# xbps-remove -yO     # remove outdated packages from the cache
# xbps-remove -yo     # remove orphaned dependencies
# vkpurge rm all      # remove old kernels (never the running one)
```

Together they took my root partition from 85 percent full to 33 percent. The rest of this page explains what each one does and when to be careful.

## Monday morning surprise

I spend most of my time doing things with my computer rather than configuring my Linux distribution, Void Linux (the same machine that runs the OpenBSD guests from [my OpenBSD journey](https://raskell.io/articles/my-openbsd-journey-getting-it-virtualized-with-libvirt-1/)). So I tend not to think about Void at all until something stops working. Almost two years after switching from Arch to Void, I had not run into a single major problem and felt I had made the right decision.

Out of curiosity I checked whether the 250 GB solid-state disk would be enough, and there came the surprise:

```bash
$ df -H
Filesystem      Size  Used Avail Use% Mounted on
devtmpfs        8.4G     0  8.4G   0% /dev
tmpfs           8.4G  1.9M  8.4G   1% /dev/shm
tmpfs           8.4G  1.4M  8.4G   1% /run
/dev/nvme0n1p3  138G  117G   21G  85% /
efivarfs        158k   85k   69k  56% /sys/firmware/efi/efivars
cgroup          8.4G     0  8.4G   0% /sys/fs/cgroup
/dev/nvme0n1p4  366G   34G  332G  10% /home
/dev/nvme0n1p1  536M  152k  536M   1% /boot/efi
tmpfs           8.4G   25k  8.4G   1% /tmp
```

The root partition was far fuller than it had any reason to be. Had I missed something? Was Void not what I was looking for after all? I do not enjoy babysitting my operating system.

## The fix

A quick search led me to a blog post by a fellow engineer in China who had faced the same problem and written up the solution. I was annoyed enough to copy the three commands without much thought about side effects. Looking back, all of it was in the man page of `xbps-remove`, and you should read what each command does before you run it.

### 1. Cleaning the package cache

```bash
# xbps-remove -yO
```

The [man page](https://man.voidlinux.org/xbps-remove.1) says that `-O` *"cleans cache directory removing outdated binary packages."* Every update leaves the previous version of each package in the cache, and nothing removes it unless you ask. This step alone freed almost half of the used space on my root partition. Given twice, as `-OO`, it also removes cached packages that are not installed at all.

### 2. Removing orphaned packages

```bash
# xbps-remove -yo
```

The same [man page](https://man.voidlinux.org/xbps-remove.1) says that `-o` *"removes installed package orphans that were installed automatically (as dependencies) and are not currently dependencies of any installed package."* These are libraries that something you uninstalled once needed. The `-y` in both commands answers yes to every question, so leave it out the first time if you want to see the list before anything is removed.

### 3. Purging old kernels

Void ships its own small tools next to the package manager, and one of them is `vkpurge`, a [shell script](https://github.com/void-linux/void-packages/blob/master/srcpkgs/base-files/files/vkpurge) that removes old kernels. Kernel updates install the new version beside the old ones, and each one keeps its modules under `/usr/lib/modules`, which adds up.

See first what it would remove:

```bash
# vkpurge list
```

The list never contains the kernel you are running, nor a kernel that an installed package still owns. Then remove them:

```bash
# vkpurge rm all
```

It deletes each listed kernel with its configuration, its System.map, and its modules, and it runs the kernel hooks in `/etc/kernel.d`, which on most systems update the boot loader. This step is optional: an older kernel to fall back on is useful when an update goes wrong. You can also remove one version at a time with `vkpurge rm <version>`.

## Result

```bash
$ df -H
Filesystem      Size  Used Avail Use% Mounted on
...
/dev/nvme0n1p3  138G   45G   93G  33% /
...
```

From 117 GB used to 45 GB, without breaking anything.

## Why I still like Void

Why write this up if another engineer already had? Because it shows what I enjoy about Void as my everyday distribution. It keeps things simple: a few well-documented tools, and a problem like this one is solved with a single search and a man page. I remember distributions that took many searches and much more trial and error to fix simple things.

Now back to my Monday morning.

## References and further reading

- [Void Linux](https://voidlinux.org/) - Official project site
- [Void Linux Handbook: XBPS](https://docs.voidlinux.org/xbps/index.html) - Official documentation for the XBPS package manager
- [xbps-remove(1) man page](https://man.voidlinux.org/xbps-remove.1) - Manual page for package removal and cache cleaning
- [vkpurge source](https://github.com/void-linux/void-packages/blob/master/srcpkgs/base-files/files/vkpurge) - Shell script for purging old kernels on Void Linux
- [Void Linux FAQ](https://docs.voidlinux.org/about/faq.html) - Common questions about running and maintaining Void

The painting in the header image is *Seaside* by Aleksandr Deyneka.
