# S315: sharp rarity of nontrivial symmetry in self-converse paired-site ensembles

[Archive S315 paired-site model](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session315_dyadic_pairing_20261113/PAIRED_SITES.md) gives exact Burnside enumeration and distinguishes the centralizer of a marked anti-involution from the full automorphism group. Here we calculate the asymptotic probability of **nontrivial full automorphism group** in two natural self-converse ensembles. Odd and even order differ exponentially, and on the even shore class-uniform and labelled-site sampling differ by a nontrivial constant.

## 1. Statements

Let n=2m+ε. Choose a uniformly random paired-site triple (A,G,u) from S315 (all its bits free), hence a uniform labelled site object. Write P_L for its probability, and P_U for uniform ordinary self-converse isomorphism classes of order n.

For odd n,

    P_L(Aut(T)≠1) ~ m·2^(1−2m),     P_U(Aut(T)≠1) ~ m·2^(1−2m).

For even n,

    P_L(Aut(T)≠1) ~ 640 binom(m,3)·2^(−4m),
    P_U(Aut(T)≠1) ~ 1152 binom(m,3)·2^(−4m).

Thus the even unlabelled-class tilt is exactly 9/5 at leading order. The events are actual nontrivial automorphisms, not simply multiple anti-involutions or nontrivial site-permutation stabilizer.

For convenience first label n vertices with a fixed involution ρ (m transpositions and optional fixed point) and choose uniformly among all tournament orientations reversed by ρ, *including* either orientation of each twin arc. Relabelling each twin pair to its canonical tail/head gauge yields precisely the uniform paired-site law, since each canonical object has the same 2^m labelled preimages. The nonrigidity event is invariant under these gauge relabellings.

## 2. All possible nonrigidity sources, with finite support costs

Every tournament automorphism has odd order (no involution can preserve the arc on a swapped pair). If Aut(T) is nontrivial, either some nontrivial automorphism commutes with ρ, or ρ has a different conjugate anti-involution σ (indeed if all automorphisms commute, the first case holds). In the latter case g=ρσ is a nonidentity automorphism of odd order, and ρgρ=g^−1. Conversely either phenomenon gives nonrigidity.

A centralizing automorphism is a site permutation in the canonical gauge, and every nontrivial site cycle has odd length at least3. Suppose k sites are moved. For every fixed exterior site, the 2k cross bits are constant on the moved site cycles, giving at most 2k/3 free bits and loss at least 4k/3. Inside the moved sites every unordered pair orbit has length at least3 (odd order rules out swapping a pair, and neither site is fixed), so the 2 binom(k,2) internal bits also lose at least (4/3)binom(k,2). Additional center colors at odd order can only add constraints. There are at most m^(2k) candidate site permutations with k moved sites.

For σ≠ρ, the vertices moved by g are precisely those on which ρ(v)≠σ(v). This support is invariant under ρ and is k complete ρ-pairs, plus the center if it moves. Denote its size v=2k+η with η∈{0,1}. On any unaffected exterior ρ-pair there were v independent cross bits (one for each moved vertex toward one exterior vertex, with the other determined by anti-symmetry). Under g there are at most floor(v/3) free bits, one per g-orbit on the moved vertices. Thus the loss is at least ceil(2v/3) per unaffected pair. On the moved support alone the original anti-ρ independent bits number (binom(v,2)+k)/2. Under g, each unordered-pair orbit has length at least3, so there are at most binom(v,2)/3 free bits, even before imposing ρ. The internal loss is at least binom(v,2)/6+k/2≥k²/3. The number of candidate σ with k affected sites is at most binom(m,k)(2k+1)! ≤ (2m+1)^(3k+1).

These bounds make all supports except the smallest ones negligible, uniformly over both forms of symmetry. For fixed k≤9 each needed loss per unaffected pair is specified below and the candidate number is polynomial in m. For 10≤k≤m/2, external loss is at least (2/3)km; the polynomial-in-m-per-site candidate cost is O(k log m), leaving at least (1/2)km in the base-two exponent for sufficiently large m. Thus their total probability is o(m³2^(-4m)). For k>m/2 the quadratic internal-bit loss dominates O(m log m). The same estimates for sums over actual site permutations also apply when computing E|centralizer|, not just union probabilities.

## 3. Odd order: one center triangle dominates

If g=ρσ moves only one ρ-pair, the center must also move, giving a 3-cycle on those three vertices. Its invariant subtournament is a directed triangle, all outside incidences uniform, i.e. a directed triangle module including the center. Conversely such a module has the rotation automorphism. For any one specified pair:

* its two independent anti-ρ bits on three vertices have 2 cyclic choices out of 4, probability1/2;
* for each other pair, there are three independent cross bits under ρ, only one under uniform incidence to the triangle, probability1/4.

Thus probability = (1/2)4^(−(m−1))=2^(1−2m). Events for different center pairs are disjoint: two distinct triangle modules cannot overlap, by S303's module argument. This gives exactly m2^(1−2m) for the union of these events.

Other moving-center supports have k≥2 and v≥5, loss at least4 per unaffected pair. If center is fixed, any σ≠ρ requires k≥3 (k=1 cannot change a matching, k=2 gives a forbidden even-order product); the external loss again at least4. Nontrivial centralizer also has k≥3 and loss≥4. The support bound makes all these probabilities negligible compared with m2^(1−2m). This proves the odd labelled-site formula.

## 4. Even order: one six-vertex two-triangle carrier dominates

A nontrivial centralizing site permutation has at least3 moved sites. For σ≠ρ the first possible support likewise has k=3: both anti-involutions are fixed-free, so changed support k=1 impossible and k=2 yields an even-order product. With k=3 the full support changes on six vertices and g has two 3-orbits. The ρ permutation swaps these orbits (it either commutes with g or conjugates it to g^−1, and cannot preserve an odd-sized orbit while fixed-free). Thus the two orbits form one of four unordered complementary transversals of the three ρ-pairs.

Fix those three sites and one such partition A,B=ρA. Label them A_i,B_i=ρA_i, i mod3. Both induced tournaments must be cyclic triangles, giving 2 choices for A, B forced. The cross matrix G_ij=[A_i→B_j] must be symmetric, hence 6 free bits under anti-ρ. There are exactly two possible cyclic subgroup types acting transitively on each triple:

* same cyclic direction on A and B, commuting with ρ: G is fixed under simultaneous shift (i,j)→(i+1,j+1), giving 2 independent bits (diagonal and off-diagonal);
* opposite directions, inverted by ρ: G depends on i+j, giving 3 independent bits.

Their intersection consists of the two constant matrices, since the two shifts generate independent row and column shifts. Hence 4+8−2=10 allowable cross matrices, and the union condition on the six vertices has probability 2·10/2^9=5/128. The internal orientations and cross choices are **actual**; all directions of each local 3-cycle yield the same two cyclic subgroup types.

For every unaffected rho-pair, the six cross bits must be constant on each of A,B but otherwise free (two bits), probability 2^−4. Thus the event for each specified partition has probability

    (5/128)·2^(−4(m−3)) = 160·2^(−4m).

There are four partitions of each 3-site support. Their overlaps are negligible: if two distinct partitions on the same support both occur, the two orbit partitions have connected join (two different complementary triples), so the group generated by their rotations makes all six vertices one orbit; outside loss becomes five bits per unaffected site rather than four. If supports differ, their union has k≥4 sites, each vertex is moved by some member of the generated group, which must have odd order if it preserves the tournament. Thus at most floor(2k/3) joint orbits, giving ≥6 external loss per fixed exterior site. With only O(m^6) pairs of these small events, all intersections are o(m³2^−4m). Bonferroni through pairs gives the sum as the asymptotic union probability. Larger support single witnesses are likewise negligible by Section 2, since for k≥4 external loss is ≥6 per unaffected site. We obtain 4·160 binom(m,3)·2^−4m, proving the even labelled-site coefficient 640.

## 5. Exact unlabelled ensemble tilt

Let C(T)=|C_Aut(T)(ρ)|, the site-permutation stabilizer from S315. Its canonical site object orbit has size m!/C(T). Thus

    P_U(E)= E_L[C(T)·1_E]/E_L[C(T)]

for any class-invariant event E. If E is nonrigidity, every nonidentity centralizer permutation already implies E; hence the numerator is exactly P_L(E)+Σ_{π≠1} P_L(π fixes the object). The denominator is 1 plus that sum.

At even order the leading terms of this sum come from site three-cycles, two permutations for each three sites. At each such permutation, the 6 internal A/G bits reduce to two (loss4) and the cross bits lose4 per unaffected site, giving per permutation 2^(8−4m). All other supports are negligible by Section 2's summation bound. Thus the centralizer excess is ∼512 binom(m,3)2^−4m. Adding to 640 gives 1152, while the denominator tends to1. At odd order the centralizer excess has only order O(poly(m)2^−4m) and is negligible against the center-triangle event. This proves both class-uniform formulas.

Notice why full-group and site-centralizer observers differ: even a noncentralizing order-three symmetry may cost the same four outside bits, and the two different internal matrix types partially overlap. A mere count of site permutations misses those other physical classes.

## 6. Literal six-vertex control

For one fixed complementary partition of three ρ-pairs, the following independently enumerates the 512 true anti-ρ orientations and the two subgroup conditions. Counts are neither 492, same-only4, opposite-only12, both4. Hence union20=2(4+8−2).

```python
from itertools import combinations
rho=lambda i:(i+3)%6
P=list(combinations(range(6),2)); seen=set(); reps=[]
for i,j in P:
    if (i,j) in seen:continue
    seen.add((i,j));seen.add(tuple(sorted((rho(i),rho(j)))))
    reps.append((i,j))
assert len(reps)==9
same=lambda i:(i+1)%3 if i<3 else 3+(i-3+1)%3
opp=lambda i:(i+1)%3 if i<3 else 3+(i-3+2)%3
count=[0]*4
for mask in range(512):
    A=[[0]*6 for _ in range(6)]
    for t,(i,j) in enumerate(reps):
        v=mask>>t&1
        A[i][j]=A[rho(j)][rho(i)]=v
        A[j][i]=A[rho(i)][rho(j)]=1-v
    x=all(A[i][j]==A[same(i)][same(j)] for i,j in P)
    y=all(A[i][j]==A[opp(i)][opp(j)] for i,j in P)
    count[x+2*y]+=1
assert count==[492,4,12,4]
```

## Retrieval connections

* S315 decorated site Burnside and anti-involution conjugacy: actual centralizer and full group differ; the asymptotic class tilt follows from those exact orbit sizes.
* S303 directed-triangle normal form supplies disjointness of overlapping center modules, and S311 two-ensemble symmetry CLT gives a setting with the opposite (abundant) symmetry phenomenon.
* S307 single-automorphism order budget and S312 projective palette compression: marked local symmetry carriers are constrained by actual group actions, not merely an entropy count.
* Abel's recent 629-class all-balanced seam quotient and Hadamard's twelve-pair Golay swap geometry similarly distinguish actual marked pairs from aggregate invariance. Here the dominant even support is literally two exchanged directed triangles, not a Golay or sporadic-group identification.

Open: higher-order corrections beyond the leading support, analogous asymptotics conditional on strong/self-converse count ranges, and the class-level metagraph law. No new Chan–Pak or ordinary Collatz claim.
