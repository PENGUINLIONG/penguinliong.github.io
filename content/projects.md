### [spirq](https://github.com/PENGUINLIONG/spirq-rs) <span class="meta">Rust · SPIR-V reflection</span>

A lightweight shader-reflection library for Vulkan. `spirq` parses SPIR-V binaries and assembly to answer the questions a graphics programmer actually has: which descriptor bindings does this shader use, what does it take in and produce at the pipeline boundary, and which specialization constants does it declare. It is deliberately tolerant of modules that stricter tools reject, ships as a family of crates, and includes a `shader-reflect` command-line tool so it can be used without writing a line of Rust. The `spirq` crates have since moved on as [spq](https://github.com/PENGUINLIONG/spq-rs).

### [ArchProbe](https://github.com/microsoft/ArchProbe) <span class="meta">C++ · GPU architecture</span>

A profiler that demystifies and quantifies mobile GPU architectures. ArchProbe probes hardware with a bag of timing tricks — warp size, peak GFLOPS, register file layout, cacheline sizes, memory bandwidth and cache hierarchy — and reports details that black-box benchmarks cannot. It was built at Microsoft Research Asia and introduced in our MobiCom '22 paper *Romou*, where the measurements it exposed guided a tensor-kernel compiler for mobile GPUs. The repository is now archived.

### [Taichi Runtime C-API](https://docs.taichi-lang.org/docs/taichi_core) <span class="meta">C · Taichi AOT</span>

I created the C API for Taichi's ahead-of-time runtime, which lets applications written in C or C++ load AOT-compiled Taichi kernels and launch them without a Python interpreter. It is the bridge that makes Taichi programs deployable inside native host applications.
