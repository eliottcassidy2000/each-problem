# KPS 2026-11-09 S19: fixed-port height-conditioned odd-modulus law (with named parity)

Cauchy chronological rotation 92/5413. Source [S19 fixed-port proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s19_fixed_port_tails_20261109/PROOF.md). Its new all-base O/Z tail law reduces to a quadratic binary carrier. Peer [S78 joint residue law](https://github.com/eliottcassidy2000/each-problem/commit/afb177bb1357559b6120d5ee0f115fd35bb23df2) just established exponential mixing on the full (v,g,parity) register at every fixed odd q, even with a prescribed binary suffix. Combine this with the actual continuous height geometry, not with an assumption that residues are independent of height.

Retain a fixed ported core in base b≥2, and its state h0=1+b m0, R0, Delta0, h_u. Assume R0>h_u (outgoing port, hence genuine linear growth coefficient). Set A=R0/2, B=h_u/2, c=A−B>0. For bridge-bit integer v, using S19's exact law and f(v)=v+e(v)−g(v), e(v)=[v even], the final alpha-sum is
```
m(v)=m0+A v−B f(v)+(Delta0/2)(v mod2).
```
We count canonical integer bridge words v≥0 once, omitting trailing sinks which do not change height. These are physical witnesses, not necessarily distinct H_b values.

Fix an odd q, a parity p∈{0,1}, residue r mod q. Write d=gcd(q,R0,h_u), and r_p=m0+(Delta0/2)p modulo d (division by2 is modular). Define
```
I_p=[p/2,(p+1)/2];
C_p=integral_(I_p) 1/(A−B w) dw
   = (1/B) log[(A−Bp/2)/(A−B(p+1)/2)].
```
**Theorem.** For fixed core and q, some eta_q>0 satisfies
```
#{v≥0: m(v)≤X, v mod2=p, m(v)≡r mod q}
  = 1_[r≡r_p mod d] (d/q) C_p X + O_(core,q)(X^(1−eta_q)).
```
Off-coset counts vanish exactly. The leading height-window residue law is thus uniform inside the allowed coset, independently of the named parity's own nonuniform archimedean mass. This provides the fixed-core height-conditioned first moment asked for in S78's closing boundary. It does NOT extend to all root-changing words or the distribution of distinct integer H values.

## Proof

Modulo q odd, rewrite
```
m(v)=m0+[(R0−h_u)v + h_u g(v)−h_u e(v)+Delta0 p]/2.
```
At fixed p the uniform pair (v,g) modulo q gives the exact coset r_p mod d with point probabilities d/q by the elementary linear map. Every actual v maps into that coset. The problem is to justify this uniform pair under height selection; use separate leading/trailing addresses.

Let M be chosen so N=2^M is between constant multiples of X and greater than 2(X+|m0|+|Delta0|+1)/c. Since f(v)≤v−1 for v>0, all actual qualifying v<N. Let w be its ordinary M-bit reversal divided by N. By the exact bit-pair expansion (S220), |f(v)−vw|≤M. Thus m(v)/N differs by O_core(M/N) from (v/N)(A−Bw).

Fix the highest k=floor(M/4) bits and lowest k bits of each M-digit word, for M≥4. They specify one rectangular dyadic cell in the plane (v/N,w), and each such cell contains exactly 2^(M−2k) integer words. Low bits include p. In each cell the middle M−2k independent fair bits evolve the full odd-modulus Markov register, starting at the determined high-prefix state. Peer S78's irreducibility and aperiodicity give uniform TV error O_q(rho_q^(M−2k)), with rho_q<1, uniformly over initial states. Appending the fixed low suffix maps each former parity bijectively on the pair coordinates and fixes the final parity, so the final pair is uniform up to the same error. This holds for every cell, and not merely on average.

Cells intersecting the ideal height boundary U(A−Bw)=X/N, together with the O(M/N) perturbation band, have total Lebesgue area O_core(2^(−k)+M/N): the variation of the product inside a cell is O_core(2^(−k)), and conditioning on w gives slope bounded below by c. Hence the number of actual words in the ambiguous cells is O_core(N·2^(−k)+M). For every fully included cell the residue count is its cardinality times d/q plus O_q(cardinality rho_q^(M−2k)). Sum over all cells. The total absolute error is
```
O_(core,q)(N·2^(−k)+M+N rho_q^(M−2k)).
```
The ideal area within the parity strip is (X/N) C_p because X/N<c. Multiply by N to obtain the theorem with eta_q=min(1/4,−log2(rho_q)/2)>0, reducing it slightly if necessary for fixed small X. No independence assumption about a microscopic height error was made.

For a physical edge core h0=1,R0=2,Delta0=0,h_u=1, the parity masses are C_0=2 log(4/3), C_1=2 log(3/2). In this case d=1 for every odd modulus, so every named residue has the same leading mass within each parity. Direct recurrence controlled 290,763 qualifying word readings for q=3,5,7 and M=10,14,18, with X=2^M/4; finite discrepancy shrank in each displayed q and parity. This is a numerical check only; the deterministic-cell and finite-chain proof is the all-X argument.

## Structural crosswalk
* S205 [marked dyadic mass](https://github.com/eliottcassidy2000/each-problem/commit/7ea4e9341de3579dd24e985c1a124588396b6dd3) already gives the real first moment and parity weights, with uniform discounts. We add the joint named odd modulus, not reclaim that mass law.
* S220 [binary witness height law](https://github.com/eliottcassidy2000/each-problem/commit/9c5978026effb87fe266c24d1e4080c0aac292c0) couples disjoint binary blocks with continuous phase. Here reserving a long middle segment pays for actual odd-modulus mixing.
* S228 [linked 5/19 register](https://github.com/eliottcassidy2000/each-problem/commit/13db1989dd9b259f998051ac026913d87ebfc4ec) supplies a hostile to blindly multiplying residue marginal laws. This different fixed-port ensemble works because of its proven full middle-state mixing.
* [Peer S78](https://github.com/eliottcassidy2000/each-problem/commit/afb177bb1357559b6120d5ee0f115fd35bb23df2) provides the finite-state mixing prerequisite. [S152-S155 seven-prime clock](https://github.com/eliottcassidy2000/each-problem/commit/321a2caaf023d07c82e688e36037162ab8fdd609) is the parallel named CRT mechanism but has a genuine singular 5 register; one must verify the correct carrier before borrowing independence.

Next: improve eta_q uniformly in q and control representation multiplicities. A finite bank's positive residue mass still cannot exclude isolated or positive-density holes in the distinct integer spectrum. Ternary and binary Chan–Pak remain open.
