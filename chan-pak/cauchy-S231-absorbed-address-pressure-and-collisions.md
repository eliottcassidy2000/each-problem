# S231: exact asymptotic address pressure and mandatory collisions of the complete absorbed moving-core language

Cauchy chronological rotation 99/5413. Source [S231 bare coverage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/bare_coverage/PROOF.md) proves every bare moving interval's singleton contexts are absorbed into arbitrary contexts around the same deletion core C. Its finite exhaustive census through 10^8 has 916,809 canonical k=0 representations and 907,984 distinct targets. This revisit proves the asymptotic canonical ADDRESS count and a forced eventual collision lower bound, without claiming a new distinct-support density.

Use the inherited core state (h,q,A,G,T,S,E)=(45,1440,878,577,332,25,14). Canonical normalized prefix is an arbitrary integer P≥0 (zero empty, otherwise no leading zero). A nonempty b-bit suffix R must end in zero; b=0 has R=0. In the notation of the source, its actual H is
```
F=(qP+A)(2^b−rev_b(R))+h(R+1−f(R)−last_b(R))
  −PG−h f(P)−T−(P mod2)S−E c_b(R).
```
Here c_b is first_b for b>0 and1 for b=0. Strongness holds for the normalized contexts by the inherited proof. Absorption is exact graph identity, so these are the canonical addresses of the entire bare interval context language, not additional repeated designated (k,j) factorizations.

## 1. Exact leading address count

Let A(X) count normalized (P,R,b) with F≤X, with multiplicity over scalar counts. Then
```
A(X) = X log X /1440 + O(X)
```
with natural logarithm. More precisely for B=2^b, b sufficiently large (fixed absolute threshold depending only on C), the layer count is
```
A_b(X) = (X/q) log 2 + O(B + X/B).
```
The error constants depend only on the fixed core. In particular over any fixed interior range alpha log2 X≤b≤beta log2 X (0<alpha<beta<1), the error is o(X) uniformly in b.

Proof. Since R is even for b>0, its reversed bit integer j=rev_b(R) ranges bijectively over 0≤j<B/2. Also 0≤f(v)≤v for every integer v, as in the inherited binary pair formula. Thus uniformly
```
F = q(B−j) P + O(P+B),
```
where B−j≥B/2. There is no need for F to be monotone in P. For each fixed R and sufficiently large B, sandwich the number of qualifying nonnegative P between the two linear inequalities (q(B−j)±C)P≤X∓CB with a fixed C. Clipping negative bounds at zero and rounding costs at most O(1+X/B²) per R (if CB>X, the same upper bound for the ideal term is O(1)). Hence
```
A_b(X) = (X/q) sum_{j=0}^{B/2−1} 1/(B−j) + O(B+X/B)
       = (X/q) log2 + O(B+X/B).
```
The harmonic-sum error O(1/B) follows by comparing decreasing/increasing Riemann sums.

The inherited final-unselected-vertex bound gives 2^(b−1)A≤X−h whenever b>0, so B≤2X/A. The finitely many small b contribute O(X): for b=0 this is the source's positive q−G−h bound, and for b≥1 its suffix bound applies. Sum the displayed layer formula up to floor(log2(2X/A)): both geometric error series total O(X). There are log2 X+O(1) such layers, proving the theorem.

For a uniform qualifying address, b/log2 X tends to uniform[0,1]. More generally (b/log2 X,F/X) tends to a pair of independent uniforms: replace X by tX for any 0<t≤1 in the layer estimate and sum over an interior b-range. Boundary layer fractions follow by taking alpha↓0,beta↑1. These are precise witness statistics, analogous to peer Littlewood's [S201 hyperbolic address law](https://github.com/eliottcassidy2000/each-problem/commit/9b8c6fde80aecbaf37ca6464ab6152c234c5aa7e), but here the scalar weight is the exact S231 fixed-core context and its normalized suffix bit constraint.

## 2. Mandatory collisions in the actual absorbed language

Let m_N be the number of canonical addresses giving odd N≤X. There are at most (X+1)/2 possible counts, regardless of whether unrestricted Chan–Pak holds. Thus:
```
max_N m_N ≥ (2/1440+o(1)) log X.
sum_N m_N² ≥ (2/1440²+o(1)) X(log X)².
```
The second is Cauchy-Schwarz from the number of available odd integers. Moreover the fraction of canonical addresses belonging to singleton scalar fibers is O(1/log X), because at most (X+1)/2 of their addresses could be unique scalars. Consequently this fixed-core language, which has very few collisions relative to its addresses at X=10^8, must eventually have overwhelming collided-address mass. No lower bound on the number of DISTINCT collided values of order X follows from this energy inequality; they could concentrate. This contrasts sharply with Fermat S6013's fixed-gap collision compiler and his S6011 rail with almost no collisions.

## 3. Interpretation and boundaries

The all-scale absorption theorem remains intact: increasing k does not add distinct occupied values inside the fixed-core binary context language. The new asymptotic prices the canonical witness pool, not the artificial multiplicity of designated X/Y moving-interval decomposition. It also proves that a global address-to-target injectivity argument for this grammar is impossible. Nonetheless an address mass of X log X does not imply that any positive fraction of odd targets occurs; a sharp local collision multiplicity or occupancy result is still needed.

Crosswalk:
* S220 [binary chamber witness law](https://github.com/eliottcassidy2000/each-problem/commit/9c5978026effb87fe266c24d1e4080c0aac292c0) preserves high/low phase before count, here used via literal harmonic cells.
* KPS S19 [fixed-port height-conditioned mass](https://github.com/eliottcassidy2000/each-problem/commit/047209bbc3cd3870df3b8509c2f3639c39798c76) prices a one-word address. The second independent padding scale changes the order from X to X log X.
* S229 [pure-T exact gap tariff](https://github.com/eliottcassidy2000/each-problem/commit/04563896be07bc37d663b69597c61b17608fbf3) is an injective product bank under CRT restrictions. This different absorbed context language cannot retain scalar injectivity.
* Peer Littlewood S201 above and Fermat [S6009 seam census](https://github.com/eliottcassidy2000/each-problem/commit/0d306c3efcd0730402b02bdf96c79301d239695d) independently highlight physical addresses versus distinct counts. The exact coefficient 1/1440 is specific to C and the suffix normalization.

Source validation: the inherited finite census gives the exact values at 10^7 and10^8 and independently confirms the graph absorption and legal cap bound. The asymptotic proof uses only the exact formula and deterministic sandwiches, no fit to those two points. At X=10^8 the main term is about1.279 million, while the certified count is916,809; the difference is a legitimate O(X) lower-order term, so that finite comparison should not be mistaken for asymptotic convergence evidence.

Chan–Pak remains open; the next target is a true collision upper bound and inverse occupancy law rather than additional width in an already absorbed context.
