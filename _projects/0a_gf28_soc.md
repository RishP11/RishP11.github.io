---
layout: page
title: GF28 CIM SoC
description: A RISC-V SoC platform with an emerging-memory compute-in-memory macro, taped out in GlobalFoundries 28 nm
importance: 0
category: work
related_publications: false
---

**Tambe Lab, Stanford University &middot; 2026**

I built a modular, RISC-V-based System-on-Chip (SoC) platform to host and evaluate the ML accelerators we develop. The platform combines open-source processors, network-on-chip, and peripheral IP with custom interconnect bridges and SRAM controllers that I designed.

The first implementation targets the GlobalFoundries 28SLPe process and evaluates a new gain-cell/FeFET-based **compute-in-memory (CIM) macro**.

- **CIM integration:** Working with the postdoc who designed the macro, I studied the interface requirements of the analog macro and designed a programmable digital controller that connects it to the SoC bus and software.
- **Memory subsystem:** Designed a custom AXI-based SRAM controller.
- **Clocking:** Ported an existing digitally-controlled oscillator (DCO) for internal clock generation to the target standard-cell library and verified it in simulation.
- **Verification and hand-off:** Verified the integrated design at the system level through mixed-signal simulation, then synthesized the complete 2 mm x 2 mm design and handed it off for physical design.

The project covered the full set of mixed-signal integration problems: analog-digital interfaces, bus protocols and transactions, clock-domain crossings, and the bare-metal software needed to exercise the hardware.

**Tools and skills:** SystemVerilog, AXI, RTL integration and verification, Cadence Xcelium and Spectre AMS Designer, Synopsys Design Compiler, Cadence Virtuoso, SoC-level bare-metal software bring-up and testing.
