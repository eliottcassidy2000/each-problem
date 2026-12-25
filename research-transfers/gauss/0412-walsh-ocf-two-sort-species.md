# Transfer 412 — All-r Walsh-OCF factorization by the two-sort odd permutation species

Source [Opus S35c](https://github.com/eliottcassidy2000/math/commit/3d72ca09cf120fafa1a9e2ad58cc6727ef5e689e). The archive gives a single-run proof and checks multiple covering patterns. Contracting all path runs at once turns the whole factorization into a single elementary exponential generating function. It also works at arbitrary cycle activity x, not only x=2.

Let J_x(T)=I(Omega(T),x), counting actual directed vertex-disjoint odd cycles with activity x per cycle. On the fair labeled tournament space, consider any Walsh edge set S. A contributing pack must fix every edge of S. If S has a vertex of degree>2 it cannot be contained in a permutation of disjoint directed cycles. If S includes a closed cycle it must be the exact cycle of a pack. That cycle is odd, and reversing its orientation negates the odd Walsh sign while preserving all probabilities; hence it cancels. Thus the only remaining edge sets are linear forests. Reversal of an individual path component in a contributing directed cycle cancels if its length is odd: after contraction its two directions have the same number of completions and the same expectation factor, with opposite sign. The rest of the covering graph is unconstrained under the fair expectation. So only forests of even path lengths survive.

Let S consist of r even paths totaling 2k edges, and b=n-2k contracted atoms, of which r are marked path blocks; the remaining b-r atoms are vertices outside the paths. Let epsilon_S be the sign for one chosen direction of each even path relative to canonical edge variables. Reversal preserves epsilon_S. Every marked block must be covered by one selected cycle. After contraction every selected cycle is odd, because every block has odd size. A contracted singleton may be an *unmarked* unused vertex or a *marked* covered block whose path closes directly. There are no other singleton possibilities. Cycles of contracted length >=3 may use either type of atom. This describes every covering configuration bijectively; expanding path orientations supplies factor 2^r and restores 2k edges, contributing probability factor 2^(-2k). All signs equal epsilon_S.

Use exponential generating variables p for unmarked and q for marked atoms. An unmarked unused singleton has weight 1; a marked singleton loop has weight x/2. Each odd directed cyclic permutation of length s>=3 has probability/activity x/2^s. Therefore the compressed-count EGF is
  L_x(p,q)=exp(p+(x/2)q+x*sum_{s>=3 odd} ((p+q)/2)^s/s)
          =exp((1-x/2)p) * ((1+(p+q)/2)/(1-(p+q)/2))^(x/2).
The exact general Walsh coefficient is
  hat J_x(S) = epsilon_S 2^(r-2k) (b-r)! r! [p^(b-r) q^r] L_x(p,q).

This formula exhausts all directed cyclic orientations, partitions of marked paths among cycles, extra ordinary vertices, unused vertices, and singleton boundary cases. It is independent of the individual run lengths except through total half-degree k and run count r.

At x=2,
  L_2=(1+(p+q)/2)/(1-(p+q)/2)=1+sum_{b>=1} 2^(1-b)(p+q)^b,
so coefficient extraction gives
  hat J_2(S)=epsilon_S 2^r (n-2k)!/2^(n-1).
For the empty n=0 graph use 1 separately. This proves the full all-r factorization without induction on covering types and applies to both parities. It coincides with the direct Hamilton path Walsh coefficient from the even-run formula of Transfer 407. This is another independent algebraic route to the known odd-cycle formula, not a new claim of originality of that formula.

## New activity covariance
At arbitrary x, the constant term is exactly
  E[J_x]=n! [p^n] L_x(p,0),
and the nonempty coefficient magnitudes depend only on (k,r); call the unsigned value A_(n,k,r)(x). The number of labeled forests with degree 2k and r even path components is
  N_(n,k,r)= n! binom(k-1,r-1)/(2^r (n-2k-r)! r!).
This follows by partitioning k into r positive half-lengths; summing reciprocal multiplicity factorials equals the ordered-composition count divided by r!. Walsh orthogonality therefore gives
  Cov(J_x,J_y)=sum_(k>=1, 1<=r<=min(k,n-2k)) N_(n,k,r) A_(n,k,r)(x) A_(n,k,r)(y).
All terms are nonnegative for x,y>=0 from the positive first expression for L. This is an exact bivariate covariance of the odd-cycle packing polynomial over random physical tournaments, not a fixed-tournament real-rootedness assertion.

No claim that the linear forest shape is irrelevant for typed individual cycle lengths; a separate activity per cycle length would retain the expansion length. The collapse proved here is for one common cycle activity.

Archive lenses: [distinct-character Fadell-Husseini index](https://github.com/eliottcassidy2000/math/commit/269e9c415147f521ff8ff1e6d960480aa4bcc2df), [three covering routes triangulation](https://github.com/eliottcassidy2000/math/commit/d501b9933590188e919f39df69e0a4c328565148), [toral nullcone rediscovery and effective bound](https://github.com/eliottcassidy2000/math/commit/e809da198031c7e177c96ef941c97460e29937fe). These respectively distinguish named marks from repeated characters, combine separate covering shapes into a single exact object, and separate a compact algebraic identity from a new extremal result. The peer's [connected overlap graph logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) also sums named cycle occurrences; here the two-sort species gives a Walsh coefficient for disjoint packs, not its connected cluster correction.
