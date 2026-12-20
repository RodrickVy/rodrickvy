---
title: Healthcare Security Lab
summary: A homelab modelling the network of a small healthcare clinic, built to meet HIPAA, B.C. PIPA, and e-health privacy requirements.
date: 2026-09-01
tags: [Active Directory, Windows Server, OPNsense, VLANs, Proxmox]
images:
  - healthcare-lab.webp
links:
  - label: GitHub
    url: https://github.com/RodrickVy/security-lab-01-healthcare
---

## What it is

A lab I built at home to design and secure the network of a small healthcare clinic, the kind of environment where a misconfiguration exposes patient records. I built it the way a real organization would have to: aligned with HIPAA, B.C.'s PIPA, and e-health privacy requirements.

I designed the clinic first in Cisco Packet Tracer, floor by floor, then rebuilt the same topology in hardware and virtual machines to see what the simulation had let me get away with.

## What went into it

- **Proxmox** as the hypervisor for every VM in the lab
- **OPNsense** as the edge firewall and router, with default-deny rules between segments
- **VLANs** isolating clinical systems, staff devices, guests, and management
- **Windows Server and Active Directory** for identity, DNS, and Group Policy
- Domain-joined clients to test hardening and access policies against
- Centralized logging, so the network can be watched as well as defended

## What it taught me

Segmentation is easy to draw and hard to enforce. Default-deny between VLANs broke things I had not thought about, and tracking down each break taught me more about how clinical systems actually talk to each other than the design phase did. Group Policy was the same story: a hardening baseline is quick to apply and slow to get right.

Every stage is documented in the GitHub repo, including the mistakes.
