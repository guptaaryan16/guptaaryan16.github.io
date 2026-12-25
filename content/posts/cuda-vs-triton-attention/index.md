---
title: "Notes on Writing Attention in CUDA vs. Triton"
date: 2026-12-25
draft: true
summary: "Draft blueprint for comparing memory access patterns, tiling, and launch ergonomics across cuda-attention and attention-triton."
description: "A practical engineering comparison of implementing attention kernels in CUDA and Triton."
tags: ["cuda", "triton", "inference", "gpu"]
---

## Why Write Attention from Scratch

Brief note on what you wanted to understand better when starting `cuda-attention` and `attention-triton` (shared memory tiling, online softmax, warp scheduling, or arithmetic intensity).

## Mental Model & Memory Layout

Walk through the memory hierarchy (HBM → SRAM / shared memory → registers) and link your diagram from `./images/`.

## CUDA Implementation

Share the trickiest kernel snippet and explain block/thread indexing choices.

```cuda
// Paste key kernel snippet from guptaaryan16/cuda-attention
```

## Triton Implementation

Compare how Triton expresses the same tiled loop with `tl.program_id` and block pointers.

```python
# Paste key kernel snippet from guptaaryan16/attention-triton
```

## Benchmarks

Record GPU model, PyTorch/CUDA/Triton versions, sequence lengths, dtypes (`fp16` / `bf16`), and measured ms or TFLOP/s.

## What Surprised Me

Two or three honest takeaways you'd tell someone starting GPU kernel engineering.
