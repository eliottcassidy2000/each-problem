# C103: all holes in the admissible Chan–Pak atom-length spectrum

Corpus range 40801–41200 read fully. We take the arithmetic atom decomposition as a starting point from the conversation and the [earlier verified ATOMS note](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/atomic_symmetry_descent_20261117/ATOMS.md). That note gives the equations, maximum length, elasticity 5/2, and delta set {1,2,3}. Here we determine the complete length spectrum without enumerating factorizations: exactly which gaps occur for every exponent vector, the minimum endpoint, and the equality locus of the elasticity. This is an arithmetic monoid theorem, not Chan–Pak coverage.

Let M=positive odd numbers except 7,21. Put N=7^a 3^b prod_{p>=5,p!=7} p^{c_p}; c=sum c_p, B=floor(b/2), w0=min(a,B), r0=a-w0. Consider admissible N. The atom counts are x=#49, y=#343, w=#63, z_p=#(7p). Then
2x+3y+w+sum z_p=a, 0<=w<=B, 0<=z_p<=c_p,
length L=b+c+x+y-w.
The individual c_p matter for multiplicities, but the possible lengths depend only on c, because every integer between 0 and c can be a sum of permitted z_p.

## 1. Exact minimum and maximum
Let z0=min(c,r0), R=r0-z0. Then
 L_min = b+c-w0+ceil(R/3) + 1[R=1 and z0=0].
The last exceptional case has c=0, r0=1; admissibility ensures w0>=1. The maximum for a>=2 is b+c+floor(a/2), as already known; for a=0 it is b+c, for a=1,c>0 it is b+c and for a=1,c=0 it is b-1.

Proof: at fixed w, increase z=sum z_p as far as possible, subject to r=a-w-z not equaling 1. For r>=2, the integer counts s=x+y range over the full interval [ceil(r/3),floor(r/2)], because y=r-2s and x=3s-r. At r=0 use s=0. If largest z leaves r=1, reduce z by one if available, leaving r=2 with same ceil(r/3). If z=0 there is no valid factorization in that row. Except for this empty row, maximizing w minimizes length because it decreases b+c-w and cannot increase the smallest remaining r. If w=w0 leaves an empty row (a-w0=1 and c=0), use w0-1 instead, increasing L_min by precisely one relative to the nominal formula. The maximum follows similarly from minimizing w,z (with the sole a=1 exception), or by the existing canonical rewrite.

## 2. Entire length set: at most two non-unit gaps
Take the integer interval [L_min,L_max] and remove exactly the interiors of the following gaps, when the condition holds. Endpoints listed are consecutive attainable lengths.
- c=0, a>=2, r0=0: gap of size 3 between b-a and b-a+3.
- c=0, a>=4, r0<=3: gap of size 2 between b-a+4 and b-a+6.
- c=1, a>=2, r0<=1: gap of size 2 between b+c-a+1 and b+c-a+3.
There are no other gaps. In particular if c>=2 the length set is always an interval. Along the highly resonant ray 63^m, the length set is exactly [m, m*2+floor(m/2)] minus m+1,m+2 (for m>=2), and m+5 (for m>=4). Thus the previous delta-set bound hides only a few localized gaps; they are never deep in a long factorization bank.

Proof: put r=a-w (before choosing z), so r runs from r0 to a. At fixed r, z runs 0..min(c,r), and the residual s0=r-z runs through the integer interval [max(0,r-c),r], omitting 1. For each s0, x+y ranges from ceil(s0/3) to floor(s0/2). As s0 increases these intervals overlap or are adjacent; the only absent residual is 1, with residuals 0 and 2 giving adjacent counts 0 and 1. Thus the full row has no holes and is
[ b+c-a+r+ceil(max(0,r-c)/3), b+c-a+r+floor(r/2) ],
with r=1,c=0 empty. When max(0,r-c)=1 and r>=2, the lower count is still one, attained at s0=2. This formula remains valid at r=1,c>=1 and r=0.
Both row endpoints increase in r. Between consecutive nonempty rows r and r+1, the distance from the upper endpoint to the next lower endpoint is
1+ceil(max(0,r+1-c)/3)-floor(r/2).
For r>=4 this is <=1, since ceil((r+1)/3)<=floor(r/2). At r=2 and c>=0 it is <=1. At r=3 it is >1 only for c=0, giving exactly 2. At r=1 it is >1 only for c=1 (c=0 row empty), giving 2. At r=0 with c>=1 it equals1; with c=0 the next nonempty row is 2, giving3. This proves the gap list and endpoints.

## 3. Equality and physical scope
Extend the old elasticity theorem by classifying equality: the length ratio is 5/2 exactly at N=63^(2j), j>=1. The additive weight a/2+b+c takes value 1 on all ordinary primes and49, value 3/2 on343 and7p, and 5/2 on63. Equality requires a shortest factorization exclusively of63 and a longest made entirely of weight-one atoms. The latter is possible for powers of63 precisely when the 7-valuation is even.

The theorem also applies with some 7p atoms disallowed (while keeping all ordinary primes and 49,63,343): replace c only inside the z budget by c_avail, the sum of valuations of p for which the paired atom 7p is actually available; keep b+c in every length endpoint. The gap classification uses c_avail for the cases and r0 as before; at a=1 the maximum is b+c if c_avail>0 and b+c-1 otherwise (when feasible). If some N has no allowed representation (e.g. a=1,c_avail=0,b<2), the length set is empty and no endpoint assertion applies. This variant gives the exact arithmetic length gaps of ordinal constructions using a verified catalogue of prime and 7p atoms. It is not a classification of physical SCC counts: a composite scalar may have a strongly connected realization without being an M-atom.

Exact exhaustive replay of all a,b,c in 0..29 (26,998 admissible triples) found no discrepancies in minimum, maximum or any gap endpoint, by literal enumeration of w,z,y. The proof above is independent of that finite check.

## Archive bridges
- [ATOMS earlier complete factorization equations](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/atomic_symmetry_descent_20261117/ATOMS.md): not a rediscovery of the atom list or global delta set; the new part is every individual gap location and greedy minimum.
- [Even-graph two notions](https://github.com/eliottcassidy2000/math/commit/3d96ffb086092bdaaa62b86fd8d51fa4404759b0): arithmetic atoms and actual SCC-irreducibles are similarly distinct notions despite sharing the same valuation.
- [Seven-sheet endpoint defect](https://github.com/eliottcassidy2000/math/commit/c5d4f4750b5bf73af2237952a3f562b2d312fa20): the defect lives only at the first few rows, so the actual endpoint charge is not an aggregate width.
- [Concrete small tournament examples](https://github.com/eliottcassidy2000/math/commit/8bade7dfa7ee1a1fdaf577695f84ab8577f55ff4): the physical realization problem still needs genuine strong cores feeding these arithmetic intervals.
- [Hadamard's perspective radius](https://app.slack.com/archives/C0CR5PHT4LR/p1798464249630309) separates minimal literal editing from information rank; here the length set gives the exact allowed ordinal joins, not merely the total prime multiplicity.
