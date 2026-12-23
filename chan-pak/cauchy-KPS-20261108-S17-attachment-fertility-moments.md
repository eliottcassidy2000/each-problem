# KPS 2026-11-08 S17: exact attachment variance and an all-order creator-fertility certificate

Cauchy chronological rotation 85/5413. Read [S17 closeout](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d) and [THM-4942 packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first_creator_generation_20261108/PROOF.md). It proves exhaustive fertility through order10 (with the indicated H63 exceptions to majority). The five-operation generation grammar itself fails at order12 in [THM-4985](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4985-generation-from-first-creators-fails-at-order-twelve-escapers-bands-and-first-creator-density.md), so we test fertility, not that refuted grammar.

Let T have n vertices and H directed Hamilton paths. Use the inherited slot matrix Q_ij counting ordered two-path covers with first path ending i and second starting j; M_ij=Q_ij+Q_ji. Add v with independent fair incidence bits x_i=[i→v]. Set W=sum_{i<j}M_ij, and b_i=sum of M on incoming arcs of T minus sum on outgoing arcs.

## 1. Full moment identity (with priority)

The inherited quadratic attachment form is exactly the directed-cut statistic
```
H(T+v)−H(T)=C(x)=sum_{u→w in T} M_uw (1−x_u)x_w.
```
This weighted inverse is also used by [Parmenides](https://github.com/eliottcassidy2000/each-problem/blob/afc1a973eccb30cff62175a11fd2ca9e03c4adf4/chan-pak/backward-count-fibres-weighted-cuts.md); do not claim the cut representation as new. For a direct combinatorial derivation, each old Hamilton path has 1 plus its number of 0→1 transitions feasible insertion slots. Deleted paths giving an invalid edge contribute the reverse two-path cover, so the capacities add on exactly those directed 0→1 edges.

With Rademacher bits s_i=2x_i−1, expand the cut:
```
4C=W+sum_i b_i s_i−sum_{i<j} M_ij s_i s_j.
```
Distinct Walsh monomials are orthogonal under independent fair bits. Thus
```
E C=W/4;
Var C=(sum_i b_i²+sum_{i<j} M_ij²)/16.
```
Moreover W≥(n−1)H, because every old Hamilton path has n−1 distinct split positions along its directed edges (the reverse-invalid path covers only add to W). Complement pairs cancel exactly the linear imbalance:
```
C(x)+C(1−x)=sum_{i<j} M_ij [x_i≠x_j],
C(x)−C(1−x)=(1/2)sum_i b_i s_i.
```
This makes the effect of reading only the undirected attachment cut precise.

## 2. Unconditional sufficient fertility test

Let B_n be the maximum actual H over tournaments of order n. If H+C(x)>B_n then the extension is certainly a first creator (all smaller tournaments can be padded with singleton SCCs to order n). This does not require it to be a new value merely modulo anything.

If 0<delta≤1 and B_n−H≤(1−delta)W/4, the one-sided variance inequality yields
```
Pr(fertile) ≥ delta² / [delta² + (sum b_i²+sum M_ij²)/W²].
```
Proof: apply Cantelli to Pr(C≤B_n−H), using the displayed mean and variance. This is a computable all-order sufficient certificate for the actual finite ensemble. It may be weak for some parents and makes no assertion about those below the numerical maximum but in spectrum holes.

For a vertex-transitive nontrivial T, weighted in/out imbalance is zero: all b_i equal by transitivity and sum zero. The unsigned row sums are all 2W/n, so each M_ij≤2W/n, giving sum M_ij²≤2W²/n. Consequently
```
Pr(fertile) ≥ n delta²/(2+n delta²).
```
In particular H≥B_n/[1+(1−delta)(n−1)/4] suffices for this bound, by W≥(n−1)H. For n delta²>2 it certifies strictly more than half the patterns. This is an all-order majority theorem on an explicit high-count vertex-transitive subclass, not an unconditional theorem for every first creator.

## 3. Cycle certificate without transitivity

For any strong T fix one directed Hamilton cycle (Camion). Every cut edge of this cycle belongs to n−1 of its n rotations as Hamilton paths. For an orientation pattern with k cyclic 0→1 transitions,
```
C(x)≥(n−1)k.
```
The number of patterns with exactly k transitions of this direction is exactly 2 binom(n,2k): choose the 2k edges on which the bit changes and the first bit. Therefore the fraction certified fertile by this cycle is at least
```
2^(1−n) sum_{k: (n−1)k > B_n−H} binom(n,2k).
```
For H=B_n this recovers 1−2^(1−n). More sharply, if a bank of distinct directed Hamilton cycles is available, all their rotated Hamilton path sets are disjoint (the path's closure determines its cycle), so the lower certificate adds across those cycles. The dependence of their transition counts must be retained; one cannot multiply the binomial tail probabilities.

## 4. Verification and recombination

Exhaustively enumerated all 1,098 labeled tournaments of orders2..5 and all 33,864 attachments, with literal subset-DP counts. Q was independently computed by permuting old vertices and requiring all consecutive arcs except the split position. Every cut identity, exact integer first/second moment equality, and W≥(n−1)H held. The numerical inequalities are proved above at all orders; no extrapolation of fertility counts is used.

Archive and collaboration:
* S220 [submodular cut and named binary witness law](https://github.com/eliottcassidy2000/each-problem/commit/9c5978026effb87fe266c24d1e4080c0aac292c0): a sharp envelope alone loses occupancy; the exact second moment here counts actual incidence choices.
* S217 [run-reversal tariff](https://github.com/eliottcassidy2000/each-problem/commit/58452dea68fa5ef344132743a840bb8dbf402aac): cyclic bit-change count supplies an exact cycle certificate rather than merely ordinary Hamming weight.
* S222 [diagonal matching clock](https://github.com/eliottcassidy2000/each-problem/commit/d921cb29c83f4057215b1231eb60d1e337495f1d): a physical old path with named insertion slots is the shared invariant; every additional valid slot pays a distinct extension.
* Parmenides's weighted backward cut above preserves literal target equality; the moment law provides a complementary distributional sufficient test. It does not solve the constrained target inverse.

Next: bound the imbalance and concentration of M for all first creators with H near the order-n birth frontier (not only vertex-transitive parents), or use the actual order spectrum rather than B_n to certify patterns in its holes. Chan–Pak remains open.
