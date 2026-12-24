# S187: logarithmic named transitive-order receiver by paired subset queries

2026-12-24. **Proved all lengths for intrinsic or SCC-singleton contexts; exact two-query color profiles for arbitrary fixed quotients.** [S187](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S187.md) already proves the all-order separation of distinct named orders in every fixed ambient quotient using r singleton rank queries. We compress this to logarithmic scalar query count when root z is a singleton SCC of Q, and give the precise paired-subset register for arbitrary Q.

## 1. Two named queries decode an arbitrary subset of ranks

The unknown order on r named transitive vertices M is fixed. For any chosen subset W of physical names, let F=Σ_{i∈rank(W)}2^i (i zero-based). Let j(F) be the archived two-slot defect on marked transitive M. Define two queries:

A: x is a source on M∪{y}, y loses exactly to W in M.
B: y beats all M, x loses exactly to W in M, and x→y.

The external arcs of both new vertices equal the old module's incidences. These assignments do not depend on the unknown order. In B, x is the root, y the single-vertex prefix. In A, source x is irrelevant to the intrinsic count, and splitting at the other vertex y yields H_A=1+F−j(F)−[0∈rank(W)]. Hence the exact intrinsic pair is

```
A = 1+F−j(F)−(F mod2)
B = 1+2F−j(F)
B−A = F+(F mod2).
```

This holds for W empty too. Given D=B−A, D=0 forces F=0; otherwise D=2k, so F is either 2k or 2k−1. Their A values differ by

1+k+j(k−1)−j(k)+(k−1 mod2)>0,

since the binary recursion proves 0≤j(k)≤k−1 for k≥1. Thus two reads recover the entire rank mask exactly at every length.

### Logarithmic order read

Assign each physical name a distinct binary code of length ceil(log2 r). For each code coordinate, use W equal to names having bit1 and read the above pair. The recovered rank masks give all codewords in rank order, thereby decoding the hidden permutation. This uses at most 2ceil(log2 r) actual scalar queries, nonadaptive, with a known trivial decoder (integer j recurrences), and zero queries for r=1.

By S187's active-SCC localization, this applies unchanged when z is a singleton SCC: divide the localized scalar counts by the known positive product h of the other SCC Hamilton counts. This covers any such fixed quotient, including nontrivial SCCs elsewhere. It does not claim cancellation of a nontrivial active SCC.

Any two-port scalar query on a transitive module intrinsically returns at most 2·3^r, since the ports have at most two possible orders in a Hamilton word, and each old vertex picks one of the three ordered path slots, which force the relative order. Hence any exact order decoder, even adaptive, needs at least log(r!)/log(2·3^r+1) queries in the worst case. The logarithmic scale is sharp. For arbitrary fixed quotient of order q, the upper bound on any query becomes (q+1)!(q+2)^r by exterior order and slot assignment, still giving an information lower bound of order log r for fixed q.

## 2. Exact all-context color profile

For t colours, define
```
L_t=Σ_{i∈W ranks} t^(r−i−1)(t+1)^i
R_t=Σ_{i∈W ranks} t^(r−i−1)(t−1)^i
J_t=Σ_{i<j∈W ranks} t^(r−d−1)((t+1)^(d−1)+(t−1)^(d−1)), d=j−i.
```
Then the complete color polynomials of the two extended modules satisfy

P_A(t)=t²(t^r+L_t−R_t−J_t),
P_B(t)−P_A(t)=t(L_t+R_t).

Proof: fix y's colour in A. The old vertices in that colour form S, with other vertices contributing (t−1)^(r−|S|). The first-vertex bit term sums over each marked i with all preceding vertices excluded from S; this gives R_t. The weighted F_S term has each preceding vertex contributing either t−1 when absent or2 when present, and each following vertex contributes t, giving L_t. For marked i,j, the term in j(F_S) is 2^(number of included interior vertices) plus one if all interior vertices absent. Summing yields J_t. x source contributes the independent factor t. For B vs A, rename the two ports; only their mutual edge flips, so colour assignments with different colours cancel. On their common colour the intrinsic difference is F_S+first-bit, giving t(L_t+R_t). The formulas count actual labelled color classes; ordinary binomial expansion recovers q_k for all k. Positive integer t suffices to prove the identities.

This yields both scalar queries in arbitrary ambient quotient by the inherited linear functional on the ordered cover profile. In particular for S185's gate the scalar is (2j−3)P(1)+9P(2)+4P(3). Finite exact check through r=14 finds no subset pair collision in that gate (all three states), or in a C3 rooted context; general all-order scalar pair injectivity in these strong contexts remains unproved. The whole-polynomial pair, however, gives an all-order inverse for every W:
```
P_B−P_A=2 Σ_{even h≥0} [Σ_{i∈W} binom(i,h)] t^(r−h).
```
Recover marked bits in descending pairs (h,h+1) with h even≥2. After subtracting higher bits, the coefficient divided by2 lies in {0,1,h+1,h+2}, four distinct possible values; at the largest even h just disregard a nonexistent high bit. The last pair (0,1) gives only its sum. If it is1, P_A(1) resolves which rank is marked: moving that mark from rank0 to1 increases A by2 plus a nonnegative contribution from the remaining marked vertices (the pair tariff for gap j shortens by one). Thus the paired **full profiles** are injective, not silently claiming that one ambient evaluation determines them.

## 3. Controls and links

372 literal subset cover/color evaluations for every W, r1..5, both query graphs and t=1,2,3 matched the polynomial formulas. Exhaustive pair key checks for every mask r2..14 across intrinsic, C3, and the three S185 gate functionals (163,820 mask/context pairs) found no pair collision. All counts within the checked exact integer range. Single-read collision controls exist at r4 (A) and r5 (B) even within fixed-cardinality masks. These do not prove the all-context scalar pair conjecture.

Replay: compute j by the known recursion. For the polynomial test build TT_r and the two actual ports as above, compute H(S) for all subsets by endpoint DP, with H(empty)=1, and repeatedly convolve by H to get P(t) using ordered colour partitions. Compare to the explicit positive integer evaluations. For scalar gate checks use the q-profile linear functional described above; for C3 use P(1)+P(2).

* S183's marked binary transit chart provides J and F; the paired query reuses its clock prefix rather than trying to decode the aperture from one scalar.
* S186's K4 contact code shows why a second chart reads the missing direction; here D=F+low bit and A resolves its unique ambiguity.
* The old Ferrers/Zeckendorf guard address is analogous to binary rank-set tagging: each named label is routed across only logarithmically many masks. The tag is not itself a prime factor.
* Lagrange's [named length-mark receiver](https://github.com/eliottcassidy2000/math/commit/12568bb7c713bfa06d8aafc83d7a4c8490e9c8d9) and Germain's physical erasure decoder give complementary ways to compress a structural order without substituting a scalar histogram.

Next examine the all-order gate pair injectivity via coefficientwise geometry or an explicit collision. Universal named two-port reconstruction and the prime twelve-core residual remain open.
