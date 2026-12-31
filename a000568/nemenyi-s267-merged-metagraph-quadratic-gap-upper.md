# S267: the merged metagraph has a quadratic-scale gap, not 2/n

The [archived S267](https://github.com/eliottcassidy2000/math/commit/6eb57b044b848e95532e5a8c74503f94a8301122) extrapolates a gap of 2/n from the simple merged n=5,6 graph. The following all-order result rules out that asymptotic law. Distinguish two walks.

Let N=binom(n,2), X={±1}^N the labeled tournament orientation cube, and G=S_n×C₂ acting by relabeling and global converse. On orbit classes define (a) the pushforward of the uniformly selected physical single-arc flip (loops and multiplicities retained); (b) the uniform-neighbor random walk on the simple quotient graph (loops discarded, multiple arcs merged). The latter graph is connected since the cube is. G-invariant functions are exactly functions on classes.

**Theorem.** For n≥3, the ordinary (nonabsolute) gap of (a) is exactly 4/N. The gap of (b) is at most (4/N)(1+O(poly(n)2^(−n/3))) as n→∞. This is an upper bound, not an asymptotic equality for (b). Hence neither walk can have gap asymptotic to 2/n.

## Exact weighted spectrum and concentration
Cube Walsh characters of degree k have eigenvalue 1−2k/N. Converse negates degree-one characters, so invariant functions have no odd Walsh levels. Put S_ij=−S_ji∈{±1}, s_i=Σ_(j≠i) S_ij, and
F=Σ_i s_i²−n(n−1)=2Σ_i Σ_(j<k, j,k≠i) S_ij S_ik.
This is invariant and lies entirely in level two. All wedge edge-pairs are distinct (their center is determined), so under uniform labeled orientations E F=0, Var F=4n binom(n−1,2). Thus F is a nonzero eigenfunction and the exact gap is 4/N, irrespective of stabilizers. This also explains why the [corrected Hamilton Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) places the score-square statistic in the slow eigenspace; no claim of an exact Hamilton eigenfunction.

## Rare near-symmetry controls the simple walk
Call T bad if some nonidentity g∈G sends it to Hamming distance ≤2 from itself. Then outside the bad set all stabilizers are trivial, no one-arc loop occurs, and no two different one-arc flips land in the same class: in the latter event an isometry sending the flipped boards to one another gives distance ≤2 on T. Thus a good class has exactly N distinct neighbors and its physical step agrees with the simple walk. Badness is orbit-invariant.

For a signed permutation of the edge coordinates with b pair-orbits, any prescribed disparity set (sites where gT differs from T) gives at most 2^b solutions: one free bit per orbit, or inconsistency. Therefore distance≤2 accounts for at most (1+N+binom(N,2))2^b orientations.

For a nonidentity pure permutation moving s≥2 sites, with c≤s/2 nontrivial vertex cycles, exterior orbit loss is ≥s(n−s)/2. In the support at most s/2 unordered pairs can be fixed (the transpositions), all other pair orbits have length ≥2. Thus loss ≥s(s−2)/4 internally; in total N−b≥s(2n−s−2)/4≥s(n−2)/4. There are at most n^s permutations moving s. Summing the geometric bound gives P(bad from relabelings)≤poly(n)2^(−n/3) for sufficiently large n.

For a converse-permutation, if f fixed vertices occur, all binom(f,2) corresponding pairs are mandatory disparities, so a near-fix requires f≤2. There are then ≤1+n/2 singleton pair-orbits and b≤(N+1+n/2)/2. Counting all n! permutations with the same disparity bound gives exponentially smaller contribution. Write ε=poly(n)2^(−n/3) for the union probability. The same summed bound controls Σ_(g≠1)|Fix(g)|/2^N, since exact fixes are included in the individual estimates.

To pass to unweighted classes, let Q=2^N/|G|. Regular classes have uniform labeled mass 1/Q. For exceptional classes with stabilizer h≥2, their total contribution to Σ_(g≠1)|Fix(g)| is |G|(1−1/h)≥|G|/2 per class. Hence number of exceptional classes is O(ε Q); the regular bad classes are also O(ε Q), and total classes Q(1+O(ε)). This avoids multiplying a labeled rare-event estimate by n!.

## Rayleigh comparison
The simple degree d(C)≤N equals N on every good class. Thus Σ_C d(C)=NQ(1+O(ε)). Stationary mass of bad classes for either walk is O(ε). On good classes simple stationary mass equals (1+O(ε))/Q and both transitions coincide. Since |F|≤O(n³), the simple stationary mean and variance differ from the uniform labeled mean and variance by at most O(n³ ε) and O(n⁶ ε), respectively. The Dirichlet energy (one half the stationary expected squared one-step difference) differs by O(n⁶ ε) as well, by splitting starting classes into good and bad and using the bounded square difference. Weighted energy equals (4/N)Var F, of order n; variance has order n³. The relative Rayleigh error is therefore polynomial times ε, as asserted. Taking the variational upper bound gives the result. The rare classes could still introduce slow modes; no lower bound for the simple graph has been proved.

## Small exact replay
Enumerated 2^N masks through n=6; adjacent transpositions and global complement generate all orbit classes; the neighbor set for each class is obtained from all N flips of its representative, with loops removed. For F above, the exact simple Rayleigh ratio is Σ_(C,D ordered adjacent)(F(C)−F(D))²·Σd / [2((ΣdF²)(Σd)−(ΣdF)²)].
|n|merged classes|sum of simple degrees|simple Rayleigh ratio (numerator/denominator)|weighted gap|
|--:|--:|--:|--:|--:|
|3|2|2|256/128|4/3|
|4|3|6|4608/3072|2/3|
|5|10|42|247296/448000|2/5|
|6|34|286|13874432/39630976|4/15|
The small-size ratios are finite upper bounds, not the asymptotic formula or direct eigenvalue calculations.

## Archive lenses
[Finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [local marked flip query cost](https://github.com/eliottcassidy2000/math/commit/9654fd82e2cd7ccfd5dd7f7b355672e414e33a9e). The physical one-bit update has a quadratic coordinate count, not a linear vertex count.
