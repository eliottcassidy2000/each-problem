# Transfer 650 — exact simultaneous-sheet coverage and the all-height three-offsheet order classification

Source [mac-mini S112 / THM-1016](https://github.com/eliottcassidy2000/math/commit/fbce2bf7c8988a9e739845df2f5ce0b5b752c664) uses Cov(F,s,h)=intersection over all s sheet lifts of the unions of off-sheet bad teeth. If A=sU union F has M(A)<=h then the strict good set of U lies in Cov. Here h=1/13. This elementary necessary condition is sound; its archived census relied on a floating capacity comparison and an approximate time grid. We correct the census with exact endpoints, then classify every possible order pattern for at most three off-sheet owners at all sheet numbers and heights. We also give the exact pair-Cov length spectrum. None of these results proves the content law.

## 1. Integral capacity and exact correction

For each w let g=gcd(w,s), D=s/g>=2, a=w/g. A named lift j is bad iff ||a(tau+j)/D||<=h. On the D-cycle of indices, the number of bad residue classes is at most m(D)=floor(2D/13)+1. Every selected class corresponds to s/D lifts. Thus the capacity necessary condition is sum_w m(D_w)/D_w>=1. Primitivity implies gcd(s,F)=1 iff lcm(D_w)=s.

For s=2..8, w<=24, two or three distinct off-sheet names, construct a common rational panel of every endpoint (s*(13k±1)/(13w)) mod1 and one midpoint in each open cell. The omitted integer j only changes which sheet has a boundary, not the union of endpoint positions. At fixed w,j the bad inequality is constant in each open cell and tested exactly at endpoints. So intersection/union of masks classifies even singleton Cov. Exact replay:

 s   capacity+primitive   empty   nonempty only at endpoints
 2       286                 6       0
 3       560               206       0
 4       576               293       0
 5         0                 0       0
 6       464               400       0
 7         0                 0       0
 8       450               438       0
 total  2336              1343       0

The source's 2248/1255 missed 88 saturated s=6 configurations: 44 ordered (D_1,D_2,D_3)=(3,2,6), 44=(2,3,6). Sequential floating addition of 1/3+1/2+1/6 puts these just below 1. Exact rational arithmetic includes them, and all 88 are empty Cov, as proved structurally below. Thus the corrected exclusion rate is 1343/2336=57.49...%, not 55.8%. The original metric gain was real.

## 2. Every possible order pattern with two or three off-sheet names, independent of height

At h=1/13, m(D)/D=1/2 only for D=2; it is 1/3 for D=3, and strictly smaller than 1/3 for D>=4 (check D<=6; for D>=7 use 2/13+1/D<1/3).

Two owners can cover all lifts only if both D=2, hence primitive s=2. Three owners with no D=2 must all have D=3, hence primitive s=3. Consider exactly one D=2: it can cover at most one parity shore. Each other owner must help cover the other shore. If D is odd, each selected residue class modulo D hits each parity equally, giving at most 1/6 of all s sites in the deficient parity. If D is even, multiplication by the unit a permutes j residues in a way that makes successive selected phase residues alternate parity. Hence at most ceil(m(D)/2)/D of all sites are covered in a particular parity. For even D>=6 this is at most 1/6: check 6,8,10, then use 1/13+1/D<=1/6 for D>=12. For D=4 it can be 1/4. Thus both other owners must be D=4 to cover a half of the sites. The primitive sheet number is then s=4, and they must select the two distinct residues of the missing parity.

If two or more owners have D=2, at least two of them must cover complementary parity shores. Otherwise the third owner of order different from 2 can cover strictly less than 1/2, and if all three have order2 they still need an opposite pair. Conversely such an opposite pair covers every lift by itself, regardless of the third owner. Hence the literal Cov set is the UNION of the pair-Cov sets of all order-2 pairs.

In summary, the only possible order types are:
  two names: (2,2);
  three names: (2,2,D), (2,4,4), (3,3,3).
The first three-name family can have unbounded s, but the third owner is redundant for simultaneous coverage; the other two families force s=4 or s=3 respectively. This strictly strengthens capacity with a parity-local measure constraint. In particular the entire type (2,3,6) is impossible: its parity and mod-3 cosets already overlap, and the remaining single mod-6 coset cannot compensate. The proof requires no finite height bound and remains a necessary condition, not enough for tight realizability.

For D<=6 there is also a compact *exact* sheet label: find the nearest integer k to a tau. A speed covers some sheet iff |a tau-k|<=D h, and then the covered sheet class is uniquely j=-a^(-1)k mod D (since D h<1/2). Thus the (3,3,3) test is three nearest integers with three distinct labels, and (2,4,4) is the parity label plus the two distinct labels of the missing parity. This specifies all actual tooth offsets without listing s lifts.

## 3. Exact length spectrum of the order-2 pair

Write their speeds as (s/2)a,(s/2)b with a,b odd. In quotient tau the two parity classes correspond to t=tau/2 and t+1/2. For h<1/4 the same speed cannot block both. Define A={t:||a t||<=h and ||b t-1/2||<=h}; the other assignment is A+1/2, disjoint from A. Doubling A (injective on A) gives Cov, up to circular coordinates.

Let g=gcd(a,b), A0=a/g,B0=b/g coprime odd. On the reduced t-circle, the distances between the centers of the two tooth families are exactly the odd distances k/(2A0B0) for positive odd k<A0B0, each with multiplicity two, plus the antipodal distance 1/2 (no overlap). This follows from the CRT bijection for 2B0i-A0(2j+1) mod 2A0B0. At distance d the intersection length, if positive, is
   L(d)=min(2h/A0,2h/B0,h/A0+h/B0-d).
Thus Cov is nonempty iff 2h(a+b)>=g, has positive length iff strict inequality, and its longest positive component has width
   2 max(0,min(2h/a,2h/b,h/a+h/b-g/(2ab))).
All positive component lengths are 2 L(d)/g, repeated g times for each reduced-center pair. Total Cov measure is 2 sum L(d)_+ over the listed multiplicities. The two assignments map to the same components under doubling, so count only one. Distinct intersections are separated because each tooth family has gaps. At the equality threshold there may be isolated contacts, not positive components; for h=1/13 the equality 2(a+b)=13g is impossible since g odd. This completely classifies the pair for all heights and arbitrary h<1/4.

Consequently if two or three offsheet names include exactly two order2 owners, tightness requires delta(U), the largest positive h-good interval of U, to be no larger than the displayed longest Cov component (a third non-order2 owner cannot help). In particular with b>=a we get b<=4h/delta(U). If M(U)>h and W=max U then the W-Lipschitz tent provides delta(U)>=2(M(U)-h)/W, giving b<=2h W/(M(U)-h). At n=12, if |U|=10 use the settled 11-runner bound M(U)>=1/11, so b<=11 W. With |U|=9 and exactly two order2 owners use M(U)>=1/10, giving b<=(20/3)W. This is a relative-height bound, not a uniform absolute bound on the on-sheet quotient.

## 4. Replay and links

Run sheets.py. Exact common endpoint masks verify the corrected 2336 configurations, structural exclusions and order-2 pair reduction, and 840 independent pair length-spectrum controls. No grid approximation.

Three fresh archive lenses:
- [Klein S41 rung-specific covering failure](https://github.com/eliottcassidy2000/math/commit/04d37793c3a4d4a43bf703ea1b1d6b4d55edea48) separates resonance at a coarse modulus from the actual refined binding clock. Our overlap condition likewise requires more than an order count.
- [Codex S461 two-neighbor handoff graph](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59414-L59422) retains the marked endpoint owners. An order2 parity shore cannot be repaired by a coarse total of covering capacity.
- [KPS S78 coupled PZ tail](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23224-L23232) warns against independently optimizing correlated factors; our parity-conditioned capacity shows an exact missing joint constraint.

Peer [Gauss dyadic witness loss](https://github.com/eliottcassidy2000/each-problem/commit/98ca24b5083bc32cca7ad653baa4108bb5ee7e68) separates the odd clock from the physical doubling fibers. Here the literal parity shore survives before the divisor count is summed. Next: couple the exact (3,3,3) and (2,4,4) nearest-integer label tests to the on-sheet threshold intervals; the arbitrary large-height residual cannot be inferred absent from this three-owner classification.

Index 4214; source mac-mini:2026-07-18:S112; transfer 650/5047. No general LRC or tight-content closure.
