# Spanning tree product of the odd modular affine panel

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ramanujan_collatz_eighth_wedge_20261130/README.md

Write G_q for the connected q-regular bipartite graph on 2q² vertices with point-line adjacency y=ax+b mod q, for odd q≥3. Its positive singular values are q once, and sqrt(q²/d) with multiplicity d φ(d) for each divisor d>1 of q. This is the source Fourier Gram rule rewritten by d=q/g. Set R=Σ_{d|q}d φ(d); zero multiplicity in the adjacency is 2q²−2R.

Kirchhoff's matrix-tree identity on the Laplacian qI−A gives
τ(G_q)=q^(2q²−2R−1) ∏_{d|q,d>1} (q²−q²/d)^(d φ(d)).
Indeed the top and bottom adjacency values yield one zero Laplacian eigenvalue and 2q; dividing its product with all remaining eigenvalues by 2q² supplies q^−1. Each nonzero signed pair ±λ contributes q²−λ², each zero contributes q. This is exact for composite as well as prime q.
At prime p the expression becomes p^(2p−3) [p(p−1)]^(p(p−1)), and at 9 it gives 9^39·54^6·72^54 (R=1+6+54=61, zero multiplicity 40). The prime expression concerns the cross panel before internal Hoffman–Singleton edges; no count for the full Moore graph is inferred.
