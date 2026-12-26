---
layout: page
title: CURIE
description: Configurable UCIe for Rapid Integration and Exploration, an open-source, synthesizable SystemC UCIe 2.0 controller
importance: 0
category: work
related_publications: false
---

**Tambe Lab, Stanford University &middot; 2026** &middot; [🎤 ISCA 2026 Cryptolets Tutorial talk](https://cryptolets.org/blog/2026/cryptolets-tutorial-isca2026/#speaker2)

Chiplet-based systems let individual subsystems, such as a CPU and an accelerator, scale independently within their own die-area budgets. Exploring these systems needs an interconnect model that is both fast enough for system exploration and close enough to silicon to be a basis for implementation.

**CURIE** is the first open-source<sup>\*</sup> SystemC UCIe 2.0 digital controller that is synthesizable through an HLS flow. It supports the *Streaming protocol* with the *Raw* flit format, configurable datapath widths, and **application-defined packet layouts**, which separate protocol semantics from the UCIe transport stack (Protocol Layer, D2D Adapter, PHY). Chiplets with different custom protocols can therefore share a common transport infrastructure.

(<sup>\*</sup> We plan to open-source the repository following publication of this work. Until then, access is available by request.)

**My contributions**

- Designed and implemented the **Protocol Layer**, the top layer of the UCIe stack that interfaces with the custom die logic.
- Integrated the top-level controller and led specification-driven verification, including cycle-accuracy validation against synthesized RTL.
- Contributed to a system-level case study connecting a CVA6 host CPU and a FlexASR accelerator over a CURIE link.

**Results**

- Demonstrated interoperability (link bring-up and data exchange) with an independently developed UCIe controller.
- **3.0–4.0× faster** native SystemC simulation than equivalent RTL, enabling fast multi-chiplet co-simulation and design-space exploration.
- Comparing monolithic and disaggregated designs across hardware configurations and LSTM sequence lengths, the extra accelerator parallelism permitted by disaggregation cut end-to-end time by **20.8%** on the most compute-bound workload.
- Synthesized in TSMC 16 nm FinFET (Catapult HLS, Design Compiler, PowerPro; 0.8 V): **38,888.9 µm<sup>2</sup>**, **19.44 mW**, 16 lanes at 4 GT/s (8 GB/s) across three clock domains (500 MHz / 800 MHz / 2 GHz).

I co-presented this work with Prof. Thierry Tambe at the Cryptolets Tutorial, ISCA 2026. A paper is in preparation.
