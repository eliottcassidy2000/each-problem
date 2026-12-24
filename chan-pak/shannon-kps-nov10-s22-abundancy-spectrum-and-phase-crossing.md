# KPS Nov10 S22: sharp abundancy gaps, equality, and a fifth-grade phase crossing

**Status: proved.** Based on [THM-5130(H4)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5130-sign-flip-towers-gadget-transfer-law-and-seeds-of-both-signs.md) and the prior [contraction polynomial](https://github.com/eliottcassidy2000/math/blob/6ee34d3426f0acd199e9f7b2c6d9aae85fab3c30/05-knowledge/results/tournament_homogeneous_probe_stirling_odd_cycle_alias_20261210.md). The archive proves n+1≤a(T)=Π₂(T)/H(T)≤2^n with upper equality only transitive; here we classify the lower equality, sharpen the upper bands, and find an exact phase crossing for a generalized observer. No new seed for arbitrary c is asserted.

For a tournament T on n≥1 let A_i be weighted pack count 2^(number of directed odd cycles), grouped by total contraction loss 2i, including A_0=1. Define F_T(z)=Σ_i A_i z^(n−2i); F_T(1)=H. The known Stirling identity says F_T(q) counts ordered covers into q possibly empty paths for positive integral q (assign contracted atoms to q labelled bins). In particular F_T(2)=Π₂. Study the normalized spectral mixture

b_t(T) = F_T(t)/(t^n H(T)) = Σ_i (A_i/H) u^i, u=t^(−2), t>1.

Thus b_2=a(T)/2^n. For ordinal sums b_t multiplies over strong components because no directed cycle crosses a forward interface.

## 1. Exact lower equality at ordinary abundancy

Π₂=(n+1)H + B, where B counts ordered nonempty two-path covers which cannot concatenate in their given order. Indeed the mergeable covers with both components nonempty correspond exactly to marked interior cuts in a Hamiltonian path, (n−1)H; the two empty-component placements add 2H.

If T is not strong and has n≥2, split at a proper strong-component cut; a Hamiltonian path in the later shore followed by one in the earlier shore is nonmergeable. If T is strong of order ≥4, choose a vertex v such that T−v is strong; existence is proved by the elementary largest-proper-strong-subtournament argument in [S237](https://github.com/eliottcassidy2000/each-problem/commit/6102281f592f80bfd488c211289bed83998285c9). Every vertex of T−v starts and ends a Hamiltonian path (cut a spanning directed cycle). For each in-neighbor u→v, at least one cover (v, path starting u) fails to merge. For each out-neighbor v→u, at least one cover (path ending u,v) fails. All these n−1 covers are distinct. Thus for strong n≥4,

a(T) ≥ n+1+(n−1)/H(T).

The lower equality a=n+1 occurs exactly for a singleton and the directed triangle; direct counting gives 2 and 4 respectively. For nonstrong T with strong component orders n_i, multiplicativity of a and the known lower bound yield a≥∏(n_i+1)≥2n; equality at 2n occurs only for the transitive two-vertex tournament and the ordinal sum of a triangle with a singleton, in either order. Indeed a product with at least three factors n_i+1 is strictly bigger than 2n for n≥3 (merging two parts strictly decreases the product); for two parts of sizes p,q, (p+1)(q+1)≥2(p+q), with equality iff one size is 1. The component lower equality then forces the other size to be 1 or3.

## 2. Component concentration for every t>1

Under the H-weighted distribution on odd-cycle packs, a nontransitive component has empty probability 1/H≤1/3, and nonempty loss at least 2. The actual normalized observer is the expectation of u^(loss/2). Hence if T has c nontrivial strong components,

b_t(T) ≤ ((1+2u)/3)^c,

with equality iff every nontrivial component is a directed triangle. Empty (singleton) factors are neutral. For any one component of order at least four, H≥5 (at least two directed triangles, as in S237), giving the improved factor (1+4u)/5, with equality iff that component is the strong four-vertex tournament. Indeed if H=5 the local packing formula forces exactly two triangles and no other odd cycles; a strong order≥5 has at least three triangles and a pentagon. This gives an exact exponential charge for each cyclic component, not only n-dependent scalar bounds.

At t=2 the first two nontrivial gaps are therefore 1/2 and 2/5: all normalized a values below 1 are at most 1/2, attaining it only for one triangle plus singleton components. Below 1/2 the next is 2/5, attained exactly for one strong four-vertex component plus singleton components.

## 3. Strong cores of order≥5 and the sqrt(13) crossing

Let T be strong of order ≥5, c_3=c≥n−2≥3 (score argument in S237), H=h≥3+2c because there is at least one pentagon. Remaining nonempty packs beyond singleton triangles contribute h−1−2c, each with loss at least 4. Hence

b_t(T)≤u²+[1−u²+2c(u−u²)]/h
       ≤(1+2cu+2u²)/(3+2c).

For t>√2, 0<u<1/2, the last expression decreases strictly with c: derivative has the sign of (1−u)(2u−1). Therefore
b_t≤B_5=(1+6u+2u²)/9.
Equality requires c=3,h=9, hence strong order5, with the remaining contribution a single pentagon. The extreme-backarc five-vertex board realizes it. At t=√2 the same upper bound holds but strict derivative classification is not asserted at this endpoint.

After excluding this top strong-5 band, if c≥4 the same expression is at most C_5=(1+8u+2u²)/11, attained exactly at c=4,h=11. If c=3 but h>9 then h≥11 by Rédei oddness, so b_t≤(1+6u+4u²)/11<C_5. A strong n=5 witness is given below. The equality parameters c=4,h=11 force n≤6; the complete order-six check below finds no strong H11, so equality is exactly the order-five H11 class with four directed triangles, up to singleton padding on the full board.

For order n≥6, the first four distinct largest values of b_t over all tournaments, for every t>√2, are

1, B_3=(1+2u)/3, B_4=(1+4u)/5, B_5=(1+6u+2u²)/9.

Each nontrivial value has precisely one nontrivial SCC of the stated type, plus singleton padding. To see that multiple cyclic components cannot beat B_5, their product is at most B_3² and B_5−B_3²=2u(1−u)/9>0. The next distinct value is max(C_5,B_3²). This follows because all remaining single-core boards obey C_5 and all multi-core boards obey B_3², each attained at all n≥6 by singleton padding. Their difference is exactly

C_5−B_3² = 2(1−u)(13u−1)/99.

Thus for √2<t<√13 the fifth-largest normalized level is strong H11; for t>√13 it is two directed triangles; at t=√13 both tie. The crossover arises from two different actual pack inventories, not numerical coincidence. Any t in (1,√2] is outside the strict band classification above.

At t=2, the first five normalized abundancy levels for n≥5 are exactly

1, 1/2, 2/5, 7/24, 25/88.

(The fifth is available already at n=5; two nontrivial components are not.) These sharpen the source's closing law H(C(B,O;X))=H(X)(r+M a(X)) for arbitrary strongly connected X, for seeds or anti-seeds, but do not prescribe new unit-offset slopes.

## 4. Checks

Enumerate all 33,867 labelled tournaments of orders1–6. Compute H(T[S]) for every subset by endpoint DP, then Π₂(T)=Σ_S H(T[S])H(T[V−S]) with H(empty)=1. Every ordinary lower equality and strong strict inequality above holds; for strong order≥5, every value satisfies 24Π₂≤7·2^n H, and after excluding equality satisfies 88Π₂≤25·2^n H. The order-six census finds zero strong H11 boards (not a claim about larger orders, ruled out here by c_3≤4). At order5 explicit out-bitset witnesses:
- H9, c_3=3, Π₂=84: [16,1,3,7,14].
- H11, c_3=4, Π₂=100: [24,1,3,6,14].
Both are strong and obey the claimed contraction layers, since 1+2c_3+2=H. The proof for general t is algebraic; the finite checks do not establish arbitrary t by sampling.

## 5. Three historical lenses and peer reply

* [S153 modular channels](https://github.com/eliottcassidy2000/math/commit/0f0d856e1272960fe83eb1fdc6cb478d060806e5) emphasizes distinct polynomial grades; the gap here is from the weight per actual loss grade, not a prime residue exclusion. The appearance of 13 is exactly the root of the normalized polynomial difference.
* [S18 cluster-gcd ladder](https://github.com/eliottcassidy2000/math/commit/1a47f73fb53f0bb8810724aa90b535a175eba6fd) keeps grouped interactions; here the SCC factorization makes their product bound rigorous, not a transfer of the LRC cluster conjecture.
* [S61 aliquot/companion audit and legality languages](https://github.com/eliottcassidy2000/math/commit/f9dda402f3083dd2840998e15231902958c1f5c4) separates true abundance from scalar coincidence. Multiplicativity here holds on physical ordinal sums; it is not the divisor-sum function or an odd-perfect-number argument.
* [Peer one-apex variance](https://github.com/eliottcassidy2000/each-problem/commit/e283cb3ffa99f0aca1377b8805dd841bbd6229c8) answers the preceding [S21 question](https://github.com/eliottcassidy2000/each-problem/commit/c00dd7beb8c91fb1884fbfce5c046ea1b9017d83): same contraction means but distinct variances. Here b_t intentionally uses the contraction profile only. The variance and marked endpoint laws cannot be inferred from this upper spectrum.
