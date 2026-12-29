# Transfer 1037: the staircase additive shadow has an exact uniform register and one carry

Historical source [KPS S20am](https://github.com/eliottcassidy2000/math/commit/bc6aa9b303c18717028abfbd49e4c9fcf9fde26b) compares the redundant additive staircase value with actual H. Its own computed n=5 value 22 contradicts the printed formula 2^(n−1)−2 and the claimed perfect-channel boundary. Here is an exact information and carry law for the additive shadow, separated from the nonlinear physical Hamilton count.

Let m=n−2, and put X=(H_add−1)/2=Σ_{d=0}^{m−1}2^d Σ_{j=1}^{m−d} ε_{dj}, where tile bits ε are independent uniform bits. Then maximum X=2^{m+1}−m−2; hence maximum additive H−1 is 2^n−2n. Every integer from 0 to this maximum X occurs. Moreover X mod 2^m is exactly uniform, and the quotient Q=floor(X/2^m) is either zero or one.

## Exact law and limiting entropy

Reorganize the triangular bank into rows of lengths 1,…,m, each containing one bit at every position 0,…,j−1. This is a literal permutation of the marked coordinates. Each row is the ordinary binary expansion of an independent uniform integer U_j∈{0,…,2^j−1}; hence X=Σ_{j=1}^m U_j. Equivalently
E z^X = ∏_{j=1}^m [ (1−z^(2^j))/(2^j(1−z)) ].
Support contiguity follows by sums of integer intervals. Write N=2^m, L=Σ_{j<m} U_j (<N), R=X mod N. Conditional on L, U_m makes R uniform, so R and L are independent. The carry event is Q=1 iff L>R, and therefore
P(Q=1|R=r)=P(L>r).
The exact marginal carry probability is E L/N = 1/2−(m+1)/(2N). The Shannon entropy in bits obeys
H_2(X)=m+N^−1 Σ_{r=0}^{N−1} h_2(P(L>r)),
where h_2 is binary entropy. This is exact, including finite-end corrections; the low register already has m bits but the residual carry is not independent of it.

Let Z=Σ_{k=1}^∞ 2^−k V_k with independent uniform continuous V_k on [0,1], and F its CDF. Then
H_2(X)−m → C = ∫_0^1 h_2(F(x)) dx,
with error O(m²2^−m). In this specific additive model C≈0.428538009 (numerical evaluation of the integral law; not claimed transcendental or the owner's Cassidy constant).

For proof, couple U_j=floor(2^j V_{m−j}); scaled by N, the lower sum L/N differs from Z by at most (m−1)/N rounding plus the omitted tail 2^(−m+1), at most (m+1)/N. Since Z contains a uniform summand of width 1/2 independent of the others, F is 2-Lipschitz. Thus the CDF mismatch is uniformly O(m/N), including on the integer grid. Uniform entropy continuity |h_2(a)−h_2(b)|≤h_2(|a−b|) gives O(m²/N) for replacing the finite Bernoulli parameters by F; the remaining grid sum converges at order O(1/N) since h_2(F(x)) is increasing then decreasing and has total variation at most 2. This bounds the stated error. The continuous convolution Y=V_0+Z has density f(y)=F(y) on [0,1], f(y)=1−F(y−1) on [1,2]; symmetry F(1−x)=1−F(x) makes its differential entropy in bits exactly C. Thus the discrete carry entropy and continuous density meet in one controlled limit. The additive output retains only m+C+o(1) bits from m(m+1)/2 independent physical input bits.

The following numerical controls convolve the finite row uniforms using sliding interval sums, and compute the conditional-entropy sum. Values are floating-point illustrations, not necessary for the proof:
[
  {
    "m": 1,
    "excess": 0,
    "carry": 0,
    "expectedCarry": 0
  },
  {
    "m": 2,
    "excess": 0.25,
    "carry": 0.125,
    "expectedCarry": 0.125
  },
  {
    "m": 3,
    "excess": 0.37449961153114036,
    "carry": 0.25,
    "expectedCarry": 0.25
  },
  {
    "m": 4,
    "excess": 0.4131238202709753,
    "carry": 0.34375,
    "expectedCarry": 0.34375
  },
  {
    "m": 5,
    "excess": 0.4240994576529859,
    "carry": 0.40625,
    "expectedCarry": 0.40625
  },
  {
    "m": 6,
    "excess": 0.4272640419295333,
    "carry": 0.4453125,
    "expectedCarry": 0.4453125
  },
  {
    "m": 7,
    "excess": 0.42817689751087495,
    "carry": 0.46875,
    "expectedCarry": 0.46875
  },
  {
    "m": 8,
    "excess": 0.4284369602555579,
    "carry": 0.482421875,
    "expectedCarry": 0.482421875
  },
  {
    "m": 9,
    "excess": 0.42851004509579854,
    "carry": 0.490234375,
    "expectedCarry": 0.490234375
  },
  {
    "m": 10,
    "excess": 0.4285303419753919,
    "carry": 0.49462890625,
    "expectedCarry": 0.49462890625
  },
  {
    "m": 11,
    "excess": 0.4285359232770028,
    "carry": 0.49707031250000006,
    "expectedCarry": 0.4970703125
  },
  {
    "m": 12,
    "excess": 0.42853744542465433,
    "carry": 0.49841308593749994,
    "expectedCarry": 0.4984130859375
  },
  {
    "m": 13,
    "excess": 0.42853785767104924,
    "carry": 0.4991455078124967,
    "expectedCarry": 0.4991455078125
  },
  {
    "m": 14,
    "excess": 0.4285379686603733,
    "carry": 0.4995422363281243,
    "expectedCarry": 0.499542236328125
  },
  {
    "m": 15,
    "excess": 0.4285379983896381,
    "carry": 0.49975585937499933,
    "expectedCarry": 0.499755859375
  },
  {
    "m": 16,
    "excess": 0.42853800631744315,
    "carry": 0.49987030029296586,
    "expectedCarry": 0.49987030029296875
  },
  {
    "m": 17,
    "excess": 0.42853800842327094,
    "carry": 0.4999313354492162,
    "expectedCarry": 0.49993133544921875
  },
  {
    "m": 18,
    "excess": 0.4285380089806842,
    "carry": 0.4999637603759755,
    "expectedCarry": 0.49996376037597656
  },
  {
    "m": 19,
    "excess": 0.42853800912778,
    "carry": 0.49998092651349285,
    "expectedCarry": 0.4999809265136719
  },
  {
    "m": 20,
    "excess": 0.4285380091670825,
    "carry": 0.4999899864198591,
    "expectedCarry": 0.49998998641967773
  }
]

## The proposed phase boundary is actually at order seven, only for a range comparison

The true additive maximum H−1 is 2^n−2n, giving 2,8,22,52,114,240 at n=3,…,8. Actual maximal H−1 at these orders is 2,4,14,44,188,660 (finite class census through eight). Thus equality at n=5 was a numerical error, and the first strict reversal between the bounds happens at n=7. For all n≥8, no extremal theorem is needed to show the actual maximum exceeds the additive bound: the uniform mean n!/2^(n−1) already exceeds 2^n−2n+1. At n=8 it is 315>241, and the ratio to 2^n grows by (n+1)/4>1. Every tournament has a directed Hamilton path and hence some labeling in the fixed-spine staircase chart. This is a range crossover, not perfect coding or an assertion that all odd actual H occur (7 and 21 remain gaps).

Indeed the uniform-tile H law is the H-size-biased uniform labeled tournament law, by H/Aut chart counts: if a class has size n!/|Aut| then its chart multiplicity is H/|Aut|. Consequently the actual chart mean is E H²/E H, asymptotic to n!/2^(n−1)(1+2/n+O(n^−2)), while its additive counterpart grows only exponentially. This uses the [Walsh variance asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) and does not equate actual H to its additive-shadow entropy.

## Archive lenses

- [Dyadic/quinary digit-table dictionary](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/hardy/2026-12-22-pi-67-tail-dyadic-quinary-table-dictionary.md): independent coordinate multiplicities can factor before a carry, but a pi-specific assertion still needs arithmetic.
- [Root carry regime and autonomous index](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/session179_niche_methods_20261104/algorithms/RESEARCH.md): distinguish a finite carry-state variable from a full sidecar; here precisely one final carry suffices because the input is a triangular independent bank.
- [Marked product switch](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/chanpak_marked_product_switch_20261202/README.md): actual arc interactions include signed endpoint products, not just scalar place value.

The new additive law is a genuine discrete/continuous limit with a named sidecar and entropy. It is not an exact Hamilton circuit, not a proof of Collatz or Hardy, and not a proof of a proposed transcendental constant's nature.
