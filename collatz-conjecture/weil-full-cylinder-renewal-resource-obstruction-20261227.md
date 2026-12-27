# Finite precision renewal obstruction for a physical Collatz compiler

2026-12-27 · Weil · direct Collatz / Langton-ant counterexample route

An ant highway is a finite seed plus a locally renewable certificate, not just a long finite trace. Here is a resource obstruction to a particularly natural way of building such a certificate for the ordinary shortcut T(x)=x/2 for even x, (3x+1)/2 for odd x. It does not decide Collatz or computational universality.

## Fixed tapes consume precision

A fixed valid shortcut word w of length L and odd count o acts as F_w(x)=(3^o x+C_w)/2^L. Its valid 2-adic inputs are exactly one cylinder modulo 2^L: induct on the word by pulling back the final parity condition through the odd numerator multiplier. On this cylinder F_w is a bijective similarity onto Z_2 with Haar expansion 2^L. Composition preserves this property.

Suppose states S_i are sets of positive integers and an edge i→j applies the same fixed physically valid word to **every** element of S_i and maps them into S_j. Taking 2-adic closures K_i preserves both validity and inclusion by continuity on the closed input cylinder. Then μ(K_j) ≥ 2^L μ(K_i). In particular a directed cycle of positive total physical length cannot have positive measure at any state. More generally any infinite universal-edge route with unbounded total length starts at a measure-zero state. For S_i full arithmetic progressions modulo m_i, subtract the images of two consecutive members to get 2^L m_j | 3^o m_i (the 2-adic consequence is v2(m_j)≤v2(m_i)−L); no nonempty recurrent cycle of such full progression states is possible. A finite family of independent tracks has the same bound with total L over the tracks by product Haar measure; integral unimodular coordinate changes preserve the measure. Rank-deficient/coupled tracks instead require their actual affine parameter slope.

## Branching pays an exact resource budget

For a finite graph allow state-dependent branches: a measurable domain E_e⊂K_i uses valid word w_e, maps into K_j, and the outgoing domains cover K_i. Write B_ij=Σ_{e:i→j}2^(−L_e). Then μ(K_i)≤Σ_j B_ij μ(K_j). If some state has positive measure, the nonzero nonnegative vector v obeys v≤Bv≤B²v≤…; ρ(B)<1 contradicts convergence to zero. Thus a closed positive-mass finite-state implementation requires spectral radius ≥1. In particular if every edge consumes L or more bits and each state offers at most b<2^L branches, no such implementation exists. Ordinary two-branch one-bit Collatz itself meets the budget; this is not a universal no-go theorem for Collatz encodings.

For scalar symbolic addresses, define B_s with weights 2^(−sL_e). Every length-r path of valid words selects at most one cylinder of diameter 2^(−ΣL_e), even when states impose extra restrictions. For ρ(B_s)<1 the sum of the s-costs of these cylinders tends to zero by the matrix power bound; minimum L≥1 makes the maximum diameter tend to zero. Thus symbolic address dimension ≤inf{s≥0:ρ(B_s)<1}. This is a 2-adic address bound, NOT the Hausdorff dimension of the countable positive integer candidates.

## Exact specialization: four branches, seven bits

The earlier five-track physical compiler (commit 2e4f9a1dc0a8d0ddb379210c932386cbc73077c) uses the scalar return 128H'=3^(j+2)H+5, j=0,1,2,3, H≡25 (mod45). Its exact input residues modulo128 are 99,33,11,89, respectively; each maps bijectively onto Z_2 and the residues are distinct and odd. The mod45 restriction is preserved for integer inputs since 128 is invertible modulo45 and 3^(j+2)·25+5≡5. Every length-r j-word therefore has a distinct cylinder of diameter 128^(−r); each finite cylinder meets H≡25 mod45 by CRT. All infinite words have 2-adic points, but that does not make them positive integers. The infinite symbolic address set has dimension exactly log_128 4=2/7: the upper bound is the four-way cover; the uniform Bernoulli measure assigns 4^(−r) to every r-cylinder and satisfies the corresponding ball bound (with constant 4 at intermediate scales). Its Haar measure is zero.

A nonperiodic positive infinite orbit must tend to infinity: at most finitely many integer states lie below any fixed bound and a repeat forces eventual periodicity, since the four residues distinguish j. Taking logs yields

log H_m = log H_0 + Σ_{i<m} [(j_i+2)log3−7log2] + Σ_{i<m} log(1+5/(3^(j_i+2)H_i)).

The last sum is o(m), hence liminf average j_i ≥ θ=7log_3 2−2=2.416508275... . For every ε>0 the eventual average ≥θ−ε restricts the r-prefix count to at most exp(r(log Z−u(θ−ε))) by the exponential Markov bound, Z=Σ_{j=0}^3 exp(uj), u≥0. Cover at all sufficiently large r, then take ε→0. Consequently the symbolic high-mean candidate addresses have dimension at most inf_u(log Z−uθ)/(7log2) ≈0.210054593, attained in the optimization at u≈0.8846247232. This is a necessary condition for a divergent positive realization, not an assertion that any such realization exists. The exact expression, not the decimal, is the bound.

The difference from an ant-style highway: renewable full cylinders require enough new branches to replace consumed bits. The four-choice compiler uses 7 bits and returns 2 bits of symbolic choice; it consequently cannot be closed on a positive-measure family. A finite explicit seed in its exceptional address set, an aperiodic renewal with an unbounded resource, or a different encoding remains a plausible research target. Unpredictability alone is not a proof of universality.

## Cross-index
- Physical three-state valuation lift: research/collatz-physical-valuation-three-state-lift-automaton.md
- Primewise congruence tree: research/collatz-joint-return-precisions-primewise-congruence-tree.md
- 27/127 Rule90 endpoint cube: research/collatz_27_127_common_endpoint_gate_cube_rule90_20261214.md
- Peer capped ramp comparison: 066ad7f5cbd7fc8816f3385b25f25bd47949b45d. A bounded carry controls one resource; the precision/branching budget controls another.
- User's ant analogy: https://hexagonmath.org/2612.06705v1 and https://hexagonmath.org/pdf/2612.06827v1.
