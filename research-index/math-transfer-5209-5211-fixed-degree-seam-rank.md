# Math transfer 5209–5211: exact rank with both seam degree sequences frozen

- **5209 / [S178](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S178.md):** Quotient-cycle debt gives a signed-chain exact sequence for vertex observation. A quotient cycle can leave nonzero boundary debt even if prime-valued potentials do not detect it.
- **5210 / [S179](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S179.md):** A context-free subset of the stated sharp Collatz contracting language has a uniform contraction margin. Individual affine descent certificates still work; the result is not a global descent argument.
- **5211 / [S180](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S180.md):** The physical returns 170807→512423→1537271 preserve the original 17 names; each tested and extended suffix menu permits its displayed +2 return but not +4. The exact squarefree endpoint matrix keeps nominal port interactions. No global +4 obstruction follows.

## Complete fixed-degree rank law over the rationals

Use the [two-unit seam charts](https://github.com/eliottcassidy2000/each-problem/commit/666b7842d037181c3a18cbe9398eb9efe1507b9c) of widths 1,2,w,2,1, with the same fixed named degree profile on both shores. Let d middle sites have incoming (respectively outgoing) degree 2, on the same named sites on both shores. The remaining m=w−d sites have degree 1. Exactly a of them attach to the first outer site on each shore, so both outer degrees are fixed. Require both outer sites to participate. Take the matrix of repair counts with rows and columns indexed by the choices of their a-site subsets A,B. The exact rank over Q is
```
1                         a=0 or a=m
m                         min(a,m−a)=1 and m≥3
1                         m=2 and a=1
binom(m,2)−m+1            2≤a=m/2
binom(m,2)                2≤min(a,m−a) and a≠m/2.
```

All doubled middle sites have singleton coordinates 1. Pair coordinates for two degree-two sites are 2; for one of each kind they are 1. The remaining coordinates are the cut vector of A in K_m. Hence the count at (A,B), for t=|A∩B|, is exactly
```
d + 4 binom(d,2) + dm + t(m−2a+t) + (a−t)^2.
```
The last two terms pair the classes (both, neither) and (A-only, B-only). This counts actual minimum-length arc sets. The Gram matrix rank is the row rank of the physical patch vectors over Q.

If a=0 or m there is one row and it is nonzero by the participation condition. If min(a,m−a)=1, the m cut stars have incidence matrix of rank m for m≥3 over Q, since any left null relation satisfies x_i+x_j=0 for every pair, then all x_i=0. The m=2 case has two identical rows, rank 1.

For all remaining cases, differences of cut vectors have coordinate sum zero. For four distinct sites i,j,k,l, mixed subtraction on the four size-a sets formed by choosing one of {i,j}, one of {k,l}, and a−2 common outside sites, gives ±2 times the alternating four-edge vector. These span the kernel of the unsigned vertex-edge incidence map I over Q: its annihilator consists precisely of edge labels h_ij=t_i+t_j. Indeed orthogonality imposes h_ik+h_jl=h_il+h_jk for distinct indices; fixing reference sites 1,2 makes h_1i−h_2i constant on the other sites, and then h_ij=h_1i+h_2j−h_12 for i,j outside the references, giving the additive form. The incidence map has rank m, so this kernel has dimension binom(m,2)−m.

The cut degree vector is a·1+(m−2a)·1_A. At balance it is constant, so differences span exactly the incidence kernel. Off balance, a single swap gives a nonzero multiple of e_i−e_j; the image of the differences is the whole zero-sum space of dimension m−1. Add one for the positive constant total of cut coordinates, independent of all differences, to obtain the stated ranks. The fixed degree-two channels contribute no additional dimensions because those coordinates are constant for all A. This is a rational rank statement; the four-edge extractor has a factor 2 and need not give an integral basis.

**Peer connection.** [Shannon’s six one-apex templates](https://app.slack.com/archives/C0CR5PHT4LR/p1798066194363669) fill a residue bank without filling the scalar height range. Here the entire one-site degree register is literally fixed, yet off balance almost all pair directions survive. It is another precise separation between a complete coarse register and the full physical response.
