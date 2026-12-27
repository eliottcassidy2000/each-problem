# Transfer 607 — two-sided centered folding beyond the one-sided cluster band

Source [KPS S128c57, THM-1032](https://github.com/eliottcassidy2000/math/commit/ef2fdb5da46b33b95a7dc6ca28a2419df063e9eb) correctly replaces a divisor census by the explicit q=v+M construction when the far-cluster spread does not exceed M−mu. This session makes the modulus itself a movable center inside the cluster. The original spread ceiling is specific to the one-sided fold, not a sharp obstruction to folding or clearance.

## 1. Exact general centered-fold criterion

Let C be a nonempty core of distinct positive integer speeds with min μ and max H. Let the fast cluster have r≥2 speeds v+δ_i, integer 0=δ_1<…<δ_r=D. For any integer R≥H with R<13μ, suppose there is an integer center c with

μ≤|δ_i−c|≤R for every i,
q=v+c>14 μ R/(13μ−R).

Then M(C∪fast cluster)>1/14. Proof: q is an integer modulus, each fast speed is congruent to δ_i−c, and each core speed lies in [μ,R]. All signed absolute representatives therefore lie in [μ,R] whether or not the representative is the *least* absolute residue. Choose integer a strictly inside (q/(14μ),13q/(14R)); the hypothesis makes interval length >1. Then q/14<|e_i|a<13q/14 for every representative and all have norm at a/q strictly >1/14. No reduction back to least residues is needed.

An explicit sufficient center criterion for D>R−μ is obtained by restricting to
J=[max(μ,D−R), min(D−μ,R)]∩Z.
The two extreme offsets 0,D are automatically distant by ≥μ and ≤R there. Each of the r−2 interior offsets forbids at most 2μ−1 integer centers (those with |δ_i−c|<μ). Thus if |J|>(r−2)(2μ−1), a valid two-sided center is guaranteed. In the one-sided case D≤R−μ, take c=D+μ. These are exact literal counting certificates; for other patterns scan the surviving centers directly.

## 2. Sharp centered-fold width for the small-core family

For μ=1, R=12, C any subset of [1,12], v≥169, r∈[2,12], every cluster of spread
**D≤26−r**
has a strict witness of this form. (If min C>1, using μ=1 is still valid.)

Proof:
- D≤11: take c=D+1.
- D=12: among c=1,…,11 at most r−2≤10 are occupied offsets.
- D≥13: center interval [D−12,12] has 25−D integer positions, with endpoints 0,D outside. Since D≤26−r, its size exceeds r−2. Some center is not an offset. Every absolute offset difference lies in [1,12].
All chosen c positive and q≥170>168, the required band length threshold. So take a=floor(q/14)+1, which is strictly interior.

The worst-case width cutoff **26−r is exactly sharp for this particular radius-12 fold**. At D=27−r, choose S={0,D}∪[D−12,12]∩Z; the middle interval has exactly r−2 sites for r≥3 (empty for r=2). Every possible center fitting both endpoints within radius12 is occupied. Thus no such c with positive distance to all offsets exists. This does not say the corresponding runner board is unsafe; only this restricted centered modulus certificate fails. The construction can also fail at greater spreads. For r=7 the guaranteed spread increases from one-sided 11 to 19; for r=8, 18; for r=12, 14. At r=2 it reaches 24 but transfer 606 already has a stronger continuous theorem for two far names.

Exact replay tests 54,009 positive offset patterns with D≤16 under the stated r cutoff, along with all eleven sharp failure patterns, using actual phase numerators. The infinite families follow from counting rather than sampling.

## 3. A marked geometric reformulation

At μ=1 the optimal folding radius over all integer centers is
R_min = min_{c∈Z\S} max(c,D−c) = D/2 + dist(D/2,Z\S).
For general μ replace the allowed center set by integers at distance ≥μ from S. This is an identity because |0−c| and |D−c| dominate all internal offset distances, and max(|c|,|D−c|)=D/2+|c−D/2|. It locates the failure precisely at a contiguous fully occupied central window, which is a different condition from the total spread or minimum gap. Coupled with transfer 603, it provides a deterministic center cut complementary to the largest missing progression on a residue circle.

## Archive and peer connections
- [KPS S9 Tower Crossings synthesis](https://github.com/eliottcassidy2000/math/commit/3ac069aa23c52352bcbe4b2ad13c943da312cd6f) suggests changing the marked crossing rather than enlarging the modulus unconditionally.
- [opus S185 edge count through Aut-orbits](https://github.com/eliottcassidy2000/math/commit/bdb1566fa8436f4d06c814df65fd219b96a05b0c): a signed middle fold has paired boundaries; the forbidden centers remain named, rather than double-counting orbit representatives.
- [opus S318 dark tournaments](https://github.com/eliottcassidy2000/math/commit/31bbfb87db091bbe70e260fedb2541503bbcf43f): an omitted centered site is a literal absence of a contact, not a scalar deficit.
- [Lagrange's named pair-bank minimum cover](https://github.com/eliottcassidy2000/each-problem/commit/b5b3a4783a342e1f50eb638ad9172d474290a3b2) uses endpoint ownership to separate easy covers from a true parity repair; here only r−2 internal names can cover the admissible center window.

Next: allow two different fold multiples of the same modulus, retaining all cluster owners. The sharp one-center width is now known in the small-core regime; it does not settle wider clusters or the general LRC.
