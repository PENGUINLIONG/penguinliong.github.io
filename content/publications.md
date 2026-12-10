### [MeshOctave: Vertex Split-and-Rewire Cascades for Native Mesh Generation](https://arxiv.org/abs/2609.38985) <span class="meta">arXiv · 2026</span>

<p class="teaser"><a href="https://arxiv.org/abs/2609.38985"><img src="assets/teasers/meshoctave.webp" alt="MeshOctave teaser: meshes refined across dyadic split-and-rewire levels" width="480" height="288" loading="lazy"></a></p>

<p class="authors">Junkai Lin, Tianhao Zhao, Hang Long, Huipeng Guo, Jielei Zhang, Youjia Zhang, Jiale Xu, Wenbing Li, <span class="me">Rendong Liang</span>, Jozef Hladký, Matthias Nießner, Yuanming Hu, Wei Yang</p>

A coarse-to-fine diffusion framework for native mesh generation. Instead of collapsing meshes down a simplification hierarchy and inverting it sequentially, MeshOctave defines scales through dyadic spatial-grid resolutions and learns per-face *split-and-rewire* operations, so generation stays parallel while still producing compact meshes with artist-style topology.

### [SeamFlow: Structure-Aware Flow Matching on Edge Probabilities for Artist-Like UV Unwrapping](https://arxiv.org/abs/2609.04751) <span class="meta">SIGGRAPH Asia · 2026</span> <a class="meta" href="https://doi.org/10.1145/3829340.3842329">DOI</a>

<p class="teaser"><a href="https://arxiv.org/abs/2609.04751"><img src="assets/teasers/seamflow.webp" alt="SeamFlow teaser: seam probability flow on 3D shapes" width="480" height="270" loading="lazy"></a></p>

<p class="authors">Yuming Zhao, Zangyueyang Xian, Qijian Zhang, <span class="me">Rendong Liang</span>, Qin Jia, Ying He, Junhui Hou</p>

Reformulates 3D surface cutting as continuous flow matching over edge probabilities, producing UV seam layouts that are both semantically coherent and remarkably low-distortion.

### [Meshy T2: Fast Native Mesh Generation with Flow Matching](https://arxiv.org/abs/2607.28675) <span class="meta">arXiv · 2026</span>

<p class="teaser"><a href="https://arxiv.org/abs/2607.28675"><img src="assets/teasers/meshy-t2.webp" alt="Meshy T2 teaser: generated native meshes of characters and props" width="480" height="360" loading="lazy"></a></p>

<p class="authors">Jiale Xu, <span class="me">Rendong Liang</span>, Yuhao Long, Siyuan Shen, Zangyueyang Xian, Xiaofei Wu, Zeyi Xu, Yuanming Hu</p>

An image-to-mesh framework built on flow matching. A vertex-set VAE decodes vertices, edge connectivity and face winding order in a single pass, and a two-stage coarse-to-fine cascade generates artist-style meshes in a median of six seconds with a controllable face budget.

### [LATO.2: Factorized 3D Mesh Generation with Vertex and Topology Flow](https://arxiv.org/abs/2607.10623) <span class="meta">arXiv · 2026</span>

<p class="teaser"><a href="https://arxiv.org/abs/2607.10623"><img src="assets/teasers/lato2.webp" alt="LATO.2 teaser: vertex flow and topology flow results" width="480" height="281" loading="lazy"></a></p>

<p class="authors">Hang Long, Tianhao Zhao, Junkai Lin, Youjia Zhang, Huipeng Guo, <span class="me">Rendong Liang</span>, Jiale Xu, Jozef Hladký, Matthias Nießner, Yuanming Hu, Wei Yang</p>

Factorizes topology-aware mesh generation into a vertex flow followed by a connectivity flow over a shared coarse voxel scaffold. The factorization enables part-wise generation at higher resolution and topology-adaptive editing of existing meshes.

### [Romou: Rapidly Generate High-Performance Tensor Kernels for Mobile GPUs](https://doi.org/10.1145/3495243.3517020) <span class="meta">MobiCom · 2022</span>

<p class="teaser"><a href="https://doi.org/10.1145/3495243.3517020"><img src="assets/teasers/romou.webp" alt="Romou teaser: Adreno 630 and Mali G76 architecture overviews from the paper" width="480" height="256" loading="lazy"></a></p>

<p class="authors"><span class="me">Rendong Liang</span>, Ting Cao, Jicheng Wen, Manni Wang, Yang Wang, Jianhua Zou, Yunxin Liu</p>

On-device DNN inference needs kernels that fit each mobile GPU, but the diversity of the hardware makes generated kernels slow and hand-tuning hopeless. Romou first profiles the device to expose its hardware constraints, then rapidly generates tensor kernels that respect them — pruning up to 99% of the search space and reaching up to 14.7× average speedup on convolution over state-of-the-art generated kernels.
