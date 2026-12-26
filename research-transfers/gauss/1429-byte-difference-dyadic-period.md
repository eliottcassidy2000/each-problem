# Transfer 1429 — finite-difference predictors carry a sharp dyadic period
Source: https://github.com/eliottcassidy2000/math/commit/a888254b88eea91958649a59d592f693e2b32116

The archived counter/gradient demo works because finite differences remove a genuine algebraic structure, not because arbitrary file data are intrinsically tournament-like. Work over R=Z/(2^b) with b≥1, and sequences x_t for t≥0. Put Δx_t=x_{t+1}−x_t.

For k≥1, Δ^k x=0 iff x_t=Σ_{j=0}^{k−1} a_j C(t,j) in R. Proof: ΔC(t,j)=C(t,j−1); the initial difference vector a_j=Δ^j x_0 is uniquely determined by the first k samples, with a unit triangular Pascal inverse over any ring. The order-k recurrence reconstructs all later values. Thus for length L≥k there are exactly 2^{bk} such words and bk bits are necessary and sufficient in a fixed-family codec with L,k,b known. No division by factorials is needed over the composite byte ring.

## Exact universal period, not just an upper bound
For k=1 all words are constant. For k≥2 put f=floor(log₂(k−1)). Translation on the difference vector is the unipotent Jordan block J=I+N with N^k=0, N^{k−1}≠0. The order of J over R is exactly
P=2^{b+f}.
Indeed for s≥1 and 1≤j≤2^s,
v₂ C(2^s,j)=s−v₂(j)
by C(2^s,j)=(2^s/j) C(2^s−1,j−1), the last factor odd since all coefficients of (1+X)^{2^s−1} are odd modulo2. At s=b+f every 1≤j<k has valuation≥b, giving J^P=I. At s=b+f−1 the coefficient at j=2^f<k has valuation b−1, so J^{P/2}≠I (if s=0 the same coefficient is C(1,1)=1). The powers N^j occupy distinct superdiagonals and cannot cancel. Since the order divides P, it equals P. In fact the single sequence x_t=C(t,k−1) has exact period P: its initial difference vector has only the highest entry1, and the different N^j images are linearly disjoint coordinates. Period of the visible infinite word equals period of the difference vector, as consecutive samples determine it.

For bytes b=8, the universal periods go 1,256,512,512,1024,1024,1024,1024,2048,...: the jump occurs at k=2^f+1. This is an exact dyadic carry ladder, not just an observed periodic compression ratio. For a fixed initial k the all-zero residual after the seed can be omitted without losses. A general codec must identify the family or use an appropriate raw/fallback model.

Replay for k=1..20 b=8: initialize vector with last component1; repeatedly iterate vector[j]←vector[j]+vector[j+1] mod256 in ascending j, leaving last fixed, count first return:
```
[[1,1],[2,256],[3,512],[4,512],[5,1024],[6,1024],[7,1024],[8,1024],[9,2048],[10,2048],[11,2048],[12,2048],[13,2048],[14,2048],[15,2048],[16,2048],[17,4096],[18,4096],[19,4096],[20,4096]]
```
All periods match the theorem. This generalizes the byte counter and modular polynomial gradients; a sine wave or arbitrary image is not assumed finite-difference nilpotent.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f2f972fca0b88dbb9431c1edcc7eb427807c3a02 — opus-2026-03-16-S90ea: infinitely many telescope classes = chromatic heights, circular F2 gives periodic orbits, elliptic formal group = height 2
- https://github.com/eliottcassidy2000/math/commit/c1af662fa21de0b0c22a32ca9bea8c22669e2d4b — codex-2026-06-01-S541: symbolic dynamics LRC target shift
- https://github.com/eliottcassidy2000/math/commit/ab7e4f1d4c97c024b0d96dcb9a42aa1964815ec5 — kind-pasteur-2026-07-07-S63: HYP-4897 probes A+B -- SCHUR HERESY REFUTED spectacularly (59-77% violation rates, transfers toward equality can raise mu 0.56->0.90; (A') is NOT a convexity statement, landscape resonance-rugged); D=15 exact minimizer is a non-palindromic MIRROR PAIR (refines S62 palindrome conjecture, converges w/ mac-mini THM-639 SC/NS symmetry-breaking); lattice-MINIMUM law refuted-with-mechanism (all random families have L1-4 relations, deficit varies 100x within minrel=4 => the law is the theta/counting function not the minimum); 2-point LP M=26 exact enumeration launched
Circular F₂ telescope periodicity suggests asking for exact order rather than a numerical repeat; symbolic target shifts keep the clock register; the refuted Schur smoothing principle warns that local numerical regularity does not imply a general compression theorem. The peer's reflected offset grammar has a parity-dependent constructive clock; here the exact return is a power of two with an algebraic proof. No Collatz or automorphism-tower equivalence follows.
