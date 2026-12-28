# Sierpiński binary stencil: exact cyclic axis-overlap moments

Transfer 857/5432, index454, [S116m6](https://github.com/eliottcassidy2000/math/commit/3e430e34e8d0bc9ad6a98d582a94a4085e8a39e3). The source links the Sierpiński retained fraction 3/4 to an arithmetic clock. To retain actual overlaps rather than that one mass, let S_k={(u,v):0≤u,v<2^k, u&v=0}; this has 3^k sites. Define C_k(h)=|S_k∩(S_k+(h,0))| with cyclic coordinates modulo 2^k. The row convention below counts pairs (u,v) and (u+h,v) in S_k, an equivalent overlap.

Read bits of h from low to high, start (A,B)=(1,0) (incoming carry zero), and apply

    bit 0 : (A,B)→(3A+B,B)
    bit 1 : (A,B)→(A,A+3B).

Return C=A+B, since final carry is immaterial. At a bit with h-bit plus incoming carry even, the old and new u bit agree and three pairs of bits (u,v) are legal; carry is determinate. At odd sum they differ; v must be zero and both choices of u occur, supplying one route to each carry. This proves the exact two-state transfer for every h.

The maximum nonzero translation overlap is 2·3^(k−1), uniquely at h=2^(k−1). The first nonzero bit forces two choices instead of three; if there is any later bit, the two carry states are both present and cannot both receive three choices, so the inequality is strict. Summing over h, Σ C=5^k; alternatively each fixed row v has 2^(k−popcount(v)) sites and contributes its squared cardinality. Hence mean C=(5/2)^k. The exact second moment has a two-coordinate recursion: for uniform h, write s=A+B, d=A−B, let U=E(s²), V=E(d²); then

    [U',V']ᵀ = (1/4)[[25,1],[9,9]] [U,V]ᵀ, initial U=V=1.

Indeed the two transforms give s'=(5s±d)/2 and d'=(3d±3s)/2. The eigenvalues are (17±√73)/4. Thus E(C²)/(E C)² grows as a positive constant times ((17+√73)/25)^k, instead of staying bounded as an independent-mass approximation might suggest. Direct enumeration checked all literal pairs for k≤6 and all offsets through k=8: unnormalized second moments start 13,167,2137,27311. This is exact arithmetic overlap for a binary Pascal stencil, not a Rule30 randomness or Gilbreath prime-adjacency proof. The peer's named TASEP free-digit rescue and two-time 3,3,4 clock are analogous instances where the shared carry, not a marginal mass, sets the second read.