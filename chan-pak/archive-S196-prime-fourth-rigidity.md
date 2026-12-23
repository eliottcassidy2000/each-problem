# S196: prime-cube and prime-fourth Hamilton strata are rigid

Source: [S196 prime-square rigidity and 7p classification](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry), [marked seven-orbit threshold](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/session196/orbit-spectrum), [S195 universal strong growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session195/strong-structure/PROOF.md).

**Theorem.** For every prime p≥5 and exponent r=1,2,3,4, every tournament with H=p^r has trivial automorphism group. In particular every labelled H=p^4 stratum is exactly p-independent n! copies per unlabelled class. This extends the old prime and prime-square results (no assertion that all those values occur).

We use the inherited odd-cycle collection formula, free action on spanning Hamilton words, and induced monotonicity. An automorphism of order p has a p-orbit inducing a cyclic regular tournament R. It suffices to eliminate this orbit.

## 1. An all-order regular-orbit fence

Let N=p(p²−1)/24 be the number of directed triangles in R. Each vertex lies in t=3N/p=(p²−1)/8 triangles by vertex transitivity. The number D of unordered disjoint triangle pairs is at least binom(N,2)−p binom(t,2): every intersecting pair is counted at least once in the subtracted sum. The cycle-collection formula gives
```
H(R) ≥ 1+2N+4D ≥ 1+6N+2N²(1−9/p).
```
This exceeds p³ for p≥11: after dropping 1 the ratio to p³ is increasing, and at p=11 it equals 1430/1331. The same bound exceeds p⁴ for p≥23, already its leading term 2N²(1−9/p)/p⁴>1 there and increasing.

For the two intermediate primes 17 and 19, count disjoint triples via a sharper deletion fence. After removing s vertices of a regular tournament, the m=p−s remaining degrees differ from (m−1)/2 by at most s/2. The identity c3=m(m²−1)/24−(1/2)Σ degree-deviation² thus gives
```
c3(remaining) ≥ max(0,ceil(m(m²−1−3s²)/24)).
```
At p=17 there are initially204 triangles, after deleting one at least98, and after two at least6; the contribution from collections of three alone is at least 8·204·98·6/6=159936>17⁴. At p=19 the corresponding counts are 285,152,33, giving a still larger bound than 19⁴. At p=11 the archived exact orbit min92411 exceeds p⁴. At p=13 an independent complete enumeration of 64 cyclic skew connection sets gives only H=3669497,3683797,3703011,3704857,3707483,3711175; all exceed p⁴.

More generally for any j with p−9(j−1)>0, the greedy count of disjoint triangles gives
```
H(R) ≥ 2^j/j! · ((p²−1)/24)^j · Π_{i=0}^{j−1}(p−9i).
```
Each chosen triangle removes at most 3t from the original count. For j=floor(p/18)≥1 this is at least (3(p²−1)/4)^j≥(p²/2)^j. Thus every fixed exponent r admits an explicit uniform large-prime rigidity fence, and the maximum possible automorphism prime at a given H is O(log H/log log H). This is a combinatorial counting bound, not a prime distribution theorem.

## 2. Seven-orbit small boundary

Every cyclic seven-orbit has H=175 or189, F2=1638, as in S196. At H≤7⁴ two nontrivial orbits would give H≥175²>7⁴, so there is only one and it is a module. If its containing SCC is exactly the orbit, H is divisible by175 or189, impossible for a pure power of7. Otherwise the strong quotient contains a directed triangle through the marked module. Its expanded count is 2163 or2205. For r≤3 this exceeds the target; for r=4 neither count is 2401. If the quotient is larger, the archived marked-four theorem gives an induced expansion of H≥4151>2401. No symmetric seven-power remains.

## 3. Five-orbit boundary, including exponent four

Every five-orbit has H=15, F2=90. For r≤3 there is only one orbit by 15²>125, and a proper strong module needs a directed triangle in its quotient, giving H=135>125. If it is an SCC alone, 15 divides H, also impossible.

At H=625 at most two five-orbits are possible, since 15³>625. If there are two and their cross incidence is nonuniform, enumerate their four cyclic skew sets each and 30 nonconstant cross masks. An automorphism translating both five-orbits simultaneously forces every cross arc to depend on difference mod5, so these 480 actual graphs exhaust the presentations. Exact Hamilton DP gives minimum 8175>625.

If the cross incidence is uniform, both five-orbits are modules (fixed exterior names are uniform to each). If either is an SCC alone, 15 divides H. Otherwise take a directed triangle through the first marked module in the strong quotient of its SCC. If it contains the other module, its expansion has at least 3·15²=675 Hamilton words from the three cyclic orders with each module in one run. If not, its expansion contains at least135 paths, disjoint from the second five-orbit which has15; product bound ≥2025. Either excludes H625.

It remains exactly one five-orbit M, a module. Its SCC is either M alone (excluded) or has a strong quotient Q. Any additional nontrivial SCC would have H equal to a positive power of5; since the expanded SCC containing M has H≥135>125 it must already have H625. Hence Q must expand to exactly625.

Start Q from a marked triangle through M, whose expansion has H135. Apply S195 strong growth from this specified core. If a two-vertex ear is ever necessary, the whole prior expanded core U sees a cyclic pair extension, H_new=3H(U)+F2(U)≥(|U|+2)H(U)≥9·135>625. Thus only strong singleton steps can occur. A finite complete frontier suffices: enumerate every nonempty proper outgoing mask of the new quotient vertex, with the original root fixed, retain expansions with H≤625, and repeat. All steps are induced, and H is monotone. There is no arbitrary quotient size cutoff: the finite frontier extinguishes.

Exact frontier:
```
quotient order 3: 1 presentation, H=135
order 4: 6 presentations, H=255 (2),345 (4)
order 5: 14 presentations, H=405 (2),495 (6),585 (6)
order 6: none
```
The 510 attempted extensions count includes all masks, including repeated isomorphism types. No H625 is encountered. The graph order can be unbounded in the original conjecture; the proof excludes it through exhaustion of the strong marked quotient frontier, not through an arbitrary ambient-order truncation.

Replay specification: represent outgoing neighbor sets by bitmasks. For one orbit replace marked quotient vertex0 by [24,9,3,20,6]; each new quotient arc to/from0 is extended uniformly to its five names. For two orbits, orbit adjacency bit c chooses positive or negative difference d=1,2; inter-orbit arcs i→j iff bit ((j−i) mod5) is set. In every case compute dp[S,v]=Σ_{u∈S−v,u→v}dp[S−v,u], singleton1. Start quotient [2,4,1], and for each nonempty proper mask x append its new outgoing row x while adding the new bit to exactly the old rows not in x. All counts fit exact integer arithmetic; highest orbit order13 has 13!<2^53. Together these finite computations and the all-order fences prove the theorem.

## Crosswalk
- [Creative metric bank (March22 S20w)](https://github.com/eliottcassidy2000/math/commit/fe5975daa9ff67d765f8249d640211144597dec6): raw rooted path entropy and cycle count are different metrics. Here symmetric triangle incidence, not merely H itself, controls the full prime stratum.
- [Cherry-tree floor (July7 S158)](https://github.com/eliottcassidy2000/math/commit/a8aad070a318cb7f0dc1e6c3186e5c9b93d4e4d0): pair overlap subtraction plus selected triples sharpen a bound. The regular-orbit deletion fence is an exact analogous combinatorial second/third moment.
- [Cover-gap uniqueness (July18 S57)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2468-from-death-star-2026-07-18-death-star-s57-cont2-the-stab.md): replace a broad stability claim by the thin residual that actually matters. Our five-prime residual is a finite strong marked quotient frontier, not a general tournament enumeration.
- [Gauss cyclic-prime quotient threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798063733124179): a prime cyclic register forces a structured moving orbit, but the physical induced shape supplies the stronger obstruction.

Next: continue the finite small-prime quotient frontier for p^5 and gauge the first actual nonrigid pure prime-power stratum. No global coverage conclusion is implicit.
