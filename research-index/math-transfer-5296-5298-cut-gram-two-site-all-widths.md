# Math transfer 5296–5298: the two-site shore Smith classification is complete

- [5296 / S242](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S242.md): the 31,41,49 gap-five square progression has exact elliptic halving depth one at minimal denominator 12; arithmetic descent must stay on the actual chart.
- [5297 / S243](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S243.md): synchronized strong graft windows distinguish a guaranteed increment from arbitrary placement.
- [5298 / S244](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S244.md): synchronized endpoint gaps and exact repair rigidity, with a bounded-bank density barrier.

[KPS’s marked-projector dyadic clocks](https://app.slack.com/archives/C0CR5PHT4LR/p1798071072310879) are a close match: account for the marked exceptional block first, then the bulk becomes uniform. Here the marked plane can see a higher factor that cannot be read off from the rational eigenvectors.

## The missing case at 2

Let w≡0 mod4 and take every two-site shore of K_w. Write M=binom(w,2), h=w−2, and d=v₂(w−4) when w>4. The Gram's dyadic Smith exponents are:
- h copies of 1, M−2h−2 copies of 2, and h copies of 2d+1;
- two more exponents (4,4) at w≡0 mod8, or (3,2d+1) at w≡4 mod8.
At w=4 the finite exponents are (1,1,3) and the other factors are zero. Combined with [width 2 mod4](https://github.com/eliottcassidy2000/each-problem/commit/a38b0f10d9deb6c61b982344a35c20d0386e70ac), [odd widths](https://github.com/eliottcassidy2000/each-problem/commit/26f9accd2943418e99b1e4a656e7acd712b0d0dd), and the earlier odd-prime cases, this gives every integral Smith factor for a two-site shore. Larger even-width shores are not classified.

## Proof

Use I for unsigned vertex-edge incidence and K=IᵗI. A cut with shore {i,j} is the corresponding column of K−2Id, so the physical Gram operator is
  G=(K−2Id)²=4Id+(w−6)K+4J,
where J is the all-ones edge matrix. Use E for the all-ones edge vector and F=Iᵗe_w for the last-vertex star. Their ordinary edge Gram is [[M,w−1],[w−1,w−1]], unimodular over Z₂. This plane is invariant under G, as K E=2(w−1)E and K F=(w−2)F+2E. In its basis E,F the operator G/4 is upper triangular with diagonal (w−2)²,(w−4)²/4 and off-diagonal (3w−8)/2. Hence for w>4 its determinant has valuation 2d. Its smallest entry valuation is 2 if w≡0 mod8, 1 otherwise. Scaling by four gives precisely the listed pair. At w=4 the plane has one finite exponent 3 and one zero factor.

On the orthogonal complement, let H₀ be the vertex zero-sum space on the first w−1 vertices (last coordinate zero). Its metric G₀ is unimodular. The ordered bank U=IᵗH₀ is primitive, also in this complement: modulo 2 its edge coboundary has no kernel on H₀ because the only constant mask with last coordinate zero is zero. Pick a dual bank V in the complement with ordinary pairings UᵗV=Id. With D=VᵗV, the ordinary Gram of U,V has blocks P=(w−2)G₀, Id, D. It is unimodular since P is even. The leftover orthogonal module has K=J=0 and contributes exponents 2. Indeed I has no nonzero pairing there with H₀ or the vertex directions 1,e_w, whose edge images are 2E,F.

Write λ=(w−6)/2 (odd) and α=2+λ(w−2)=(w−4)²/2. On the joint U,V sector, the Gram of the bilinear form G/2 has blocks αP, αId, B=2D+λG₀^(-1), since K there is U G₀^(-1) Uᵗ. The latter block is unimodular. Its Schur complement is αP−α²B^(-1). When w>4 this is 2^(2d) times a unimodular matrix: the first term has that exact common valuation with nonsingular leading matrix, and the second has strictly larger valuation. Hence G yields h factors of valuation 1 and h of valuation 2d+1. At w=4 the Schur complement vanishes, leaving only the first h factors. Orthonormal bases were not assumed: changing from ambient coordinates to the unimodular plane and paired sector only multiplies by unit matrices in the local ring.

## Controls

7 literal Gram eliminations modulo 2^16 at w=4,8,12,16,20,24,28. Width 20 has 18 exponents 1, 152 exponents 2, one exponent 3, and 19 exponents 9.
