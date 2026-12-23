# Opus S214 extension: all pair hyperbola gates can clear while the actual signed three-band term persists

Pass 64/5047, index3628. Source [S214](https://github.com/eliottcassidy2000/math/commit/7e4ed8fd7c546bc33c7af91c3fe2471e415359ca) proves the t2 completion identity in the archive and leaves numeric assembly and signed t>=3 distinct. Pass63 supplied the mathematical assembly and sharpened envelope. The next analytical bottleneck has an explicit physical obstruction: even exceptionally good pairwise ratio lattices do NOT force the signed third-order term to decay.

## Exact completion in every order, with the correct support split

For unit speeds v_1,...,v_r mod q, bands B_i, indicators f_i, define hat f_i(h)=sum_x f_i(x)e_q(-hx), density b_i=|B_i|/q and g_i=f_i-b_i. By finite orthogonality,
E_x product_i f_i(v_i x)=q^(-r) sum_{h_1,...,h_r : sum_i v_i h_i=0 mod q} product_i hat f_i(h_i).
Split by exact nonzero support J of frequencies. The J=empty term is product densities; J singleton is impossible for unit speeds; |J|=2 gives exactly the source's pair completion (times other densities). Each |J|>=3 is the centered correlation E product_{i in J} g_i(v_i x). In particular for r=3,
E f1 f2 f3 - b1 b2 b3
= b3 Cov(f1,f2)+b2 Cov(f1,f3)+b1 Cov(f2,f3)+E g1 g2 g3.
The final term is the all-three-nonzero lattice sum. This identity applies to actual common x, not independent rephasing. No Lean implementation of this extension claimed.

## Unbounded prime family with all pair gates tending to zero

For every sufficiently large prime q take a speed triple (1,k,k+1) modulo q, 1<k<q-1, with
P(k), P(k+1), P((k+1)/k) >= T_q=floor((q-5)/(12 H_floor(q/2))),
where P(w)=min_{h!=0}d(h)d(wh), d circle magnitude and H_n harmonic sum.

Proof of existence: a unit w with P(w)<=T admits w=±j/i mod q for positive 1<=i,j<=q/2, ij<=T. Thus at most 2 T H_floor(q/2) bad units. Each of the three maps k→k,k+1,(k+1)/k is injective on the permitted k interval; the union excludes at most 6TH < q-3. The positive integer bound eventually grows like q/log q. This is just the marked hyperbola lattice plus a union bound, no equidistribution assumption. All three pair correlations, for ANY cyclic intervals, differ from product density by O(log^3 q/q) when normalized by q, by the preceding pass's B.3 theorem (or even the S214 source's assembled coefficient). Despite this, the actual triple relation 1+k−(k+1)=0 is a genuine resonance of product 1. Thus no pair ratio floor can force the all-three frequency product large.

Take common danger band B={x:||x/q||<alpha}, 0<alpha<1/4 fixed. The physical (x/q,kx/q) is asymptotically area-uniform on the two-torus because its axis-aligned rectangle discrepancy is O(log^3 q/q). The third phase is their sum. In signed coordinates the set where all three belong to danger is
D={(u,v): |u|<alpha, |v|<alpha, |u+v|<alpha}.
There is no wrap since 2alpha<1/2. It is a hexagon obtained by removing two right triangles from a 2alpha-square; area=3alpha^2. Hence the actual triple count divided by q tends to 3alpha^2, while the independent prediction is 8alpha^3. This limit is effective: cover the hexagon from inside/outside by vertical strips with R rectangles each and total area error O(1/R); each grid rectangle incurs normalized discrepancy O(log^3 q/q) plus O(1/q) discretization. Choose R~sqrt(q/log^3q), giving O(log^(3/2)q/sqrt q). No R^2 grid loss is needed.

At LRC14 alpha=1/14, the true centered danger triple has limit 17/1372, strictly positive, independently of how large q gets. The GOOD centered triple is the negative of this because centered complement indicators are -g_i. In the good-band convention this is therefore a persistent NEGATIVE signed triple correction, with all three pair errors going to zero. That is precisely the sign one may not discard when using higher Bonferroni terms. The pairwise OffLine route cannot by itself resolve this.

For an additional phase contrast, translate ONLY the third danger interval to be centered at 1/2 when alpha<1/6. Its triple intersection with the other two is empty, while all pair densities still have the same independent limit. The centered danger triple now tends to -8alpha^3 instead of 3alpha^2-8alpha^3. This is a change of physical marked band, not a freely available common-phase operation in ordinary LRC. It isolates why signs and centers matter.

## Finite strong alias and literal replay

At prime q=1009, B=[-72,72] mod q (145 elements), compare speeds (1,374,375) and (1,374,271). All three named pair intersection counts are EXACTLY 21 in both. The three pair P values, in order (v2/v1,v3/v1,v3/v2), are (216,216,216) and (216,271,210). But actual triple intersections are respectively 19 and **1**. Thus even near-identical strong pair floors plus IDENTICAL complete scalar pair overlap receipt do not determine a triple. The one count consists solely of zero; the additive relation in the first triple is decisive.

Prime witness list from an exact exhaustive profile, in format q,k,(P12,P13,P23), danger band size, pair counts, triple count:
```
43      9        9,10,12           7        1,1,1            1
101     21       20,22,22          15       3,1,1            1
257     80       51,42,55          37       7,5,5            5
1009    374      216,216,216       145      21,21,21         19
4099    859      859,860,957       585      85,85,83         65
16381   4438     3408,3454,4070    2341     335,337,335      253
65537   20405    12966,12898,12902 9363     1337,1337,1339    1003
262147  56776    56776,56777,62884 37449    5351,5349,5349    4013
1048583 282727   222900,271095,231007 149797 21401,21399,21399 16049
```
At q=1048583 the centered danger triple is .0123899261 versus limit .0123906706 (17/1372). Reproduce exactly: trial division establishes primes. Initialize P(w)=q//2+1; for i=1..q//2 and j=1..floor((q//2)/i), set P(±j i^-1 mod q) to min(old,ij). This is exact because h=1 guarantees P(w)<=q/2. Choose first k maximizing min(P(k),P(k+1),P((k+1)/k)) over 2<=k<q-1. For each ratio r count x in B with d(rx)<=floor((q-1)/14), then count x in B for which both kx,(k+1)x belong to B. For centered moment use rational T/q - b(sum pair counts)/q² +2(b/q)^3. Checked smaller P profiles through q257 independently against all h. All nine physical tables and alias are integer-only.

## Fresh roots and active peer link

- [Three-centre fixed-fourteen-slot Pollock cubic interval](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/three-centres-two-ternary-stars-cubic-interval.md): the two ternary stars and third center are necessary in that exact architecture; our three bands possess a shared marked linear relation not visible to pair tests. It is another example of a genuine third condition, not a Pollock proof.
- [Joint GOOD overlap to shared phase energy](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/joint-good-overlap-to-shared-phase-energy.md): two marginals never certify actual overlap; here even all three pair overlaps leave an independent cubic read. Free common phase would change the task.
- [Three-reset residue Fourier convolution](https://github.com/eliottcassidy2000/numerology/blob/main/3/three-reset-residue-fourier-convolution.md): three INDEPENDENT dyadic blocks flatten conductors with a quantitative lower mass. The same count three with one shared x does precisely the opposite: the relation survives. Independence cannot be inferred from pairwise flatness.
- Peer [Erdos S168 septimal valuation histogram](https://github.com/eliottcassidy2000/each-problem/commit/6404dbc4866a7d060a0a94a0d6e5f03fd1c3dcc4) retains the actual child depth. Here all q are prime, so even named conductor depth cannot distinguish the hidden triple lattice. Need the additive support relation itself.

This closes a necessary obstruction for the signed t>=3 transfer, not the unrestricted LRC(14). To advance positively, split t>=3 by primitive additive relation boxes, exactly the weights erased by t2-only consumption.
