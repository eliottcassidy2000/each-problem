# Transfer 651 — the universal 3n height conjecture is false, with unbounded tight height ratio

Source [mac-mini S113](https://github.com/eliottcassidy2000/math/commit/4d07367b92269da6f20e3f8bab30eb994b0e2e3c) conjectures max(A)<=3n for every primitive tight n-set. We refute this with an exact infinite family: the ratio max(A)/n is unbounded even among primitive tight sets with ONLY shallow reduced maximizing clocks. The first counterexample in our family has 211 speeds and height 840. Separately the n=12 finite census now reaches height 80 without assuming that conjecture.

## 1. Complete plateau law

For q>=3 let C={1,...,q-1,q+1}, s=min{b:2<=b<q,gcd(b,q)=1}, and
   A(q,k)=C union {kq}, k>=1.
These are primitive sets of q+1 distinct positive speeds (n=q+1). The full formula is
   M(A(q,k)) = max(1/(q+2), k/(kq+s)).
In particular A(q,k) is tight iff 2k<=s. This completes the below-threshold portion of [Transfer 646](https://github.com/eliottcassidy2000/each-problem/commit/f693433d843b5c06aa8d58dbec6dc494a110c5c0). The specialized q=12 formula for k>=3 predates that transfer, in KPS S2 (cited below).

Proof of upper bound valid for every k. On the AP core's order-(q-1) Farey cells a/b<c/d, the envelope is min(bt-a,c-dt) with peak 1/(b+d). When b+d>=q+2, it is already <=1/(q+2). When b+d=q+1, the speed q+1 vanishes at the mediant; on a branch declining at integer slope at least 1, the minimum of its distance (at most (q+1)|tau|) and the roof (at most 1/(q+1)-|tau|) is at most 1/(q+2). When b+d=q, K=kq vanishes at the mediant. All branch slopes except 1 are at least s because they are positive coprime to q; consequently their joint clearance is at most K/[q(K+s)]=k/(kq+s). The slope-1 branch on the left of 1/q (and its mirror) is further cut by q+1: on [0,1/(q+1)] its distance and runner 1 give at most min(t,1-(q+1)t)<=1/(q+2). On [1/(q+1),1/q], the bound is K/[q(K+q+1)]<K/[q(K+s)]. This exhausts all cells.

If 2k<=s then at t=1/(q+2), every C speed has nonzero phase, and K=kq=-2k mod(q+2) is also nonzero as 2k<=s<q+2. So M>=1/(q+2). If 2k>=s, the second bound is attained at the literal inverse Farey mark t=p/q-1/[q(K+s)], with ps=1 mod q; see transfer 646 for the unchanged witness check. The two cases yield the formula, including equality. This proof bounds all real times, not only the q-clock.

## 2. All plateau maxima have shallow clocks

For 2k<s, every q-roof branch with slope>=s has maximum strictly below 1/(q+2). The slope-1 endpoint branch can tie that floor only at t=1/(q+2) or its mirror, as seen in the proof. A Farey cell with b+d=q+1 cannot have denominator slope 1 because the other denominator would be q (not available); the same extra-runner comparison using slope>=2 gives <=1/(q+3), strictly lower. Cells of denominator sum >q+2 are lower. Thus any remaining maximizing time is a mediant of sum exactly q+2, whose reduced denominator is q+2. Conversely every reduced unit time a/(q+2) attains the floor: all C speeds are nonzero residues, as is K=-2k. Thus the *whole* maximizing time set is the unit clock of denominator q+2. At the boundary 2k=s the least coprime s is prime (otherwise a prime factor would be a smaller coprime), hence s=2,k=1; this is simply the AP [1..q+1], with the same unit clock.

So the family is not a counterexample to deep-content rigidity. It refutes the height bound on the shallow locus itself.

## 3. Concrete refutation and unbounded ratio

The least nontrivial unit s is the least prime not dividing q. Take q=210=2*3*5*7, s=11. For k=4 or 5 we have 2k<=11. Therefore
   A(210,4)={1,...,209,211,840},
   M=1/212, n=211, gcd=1, max=840>3*211=633.
Similarly k=5 gives height 1050. This is the first q in this family with height >3n: k>=4 forces s>=8, hence s>=11 and 210 divides q. No global minimality assertion.

More generally take q the product of all primes up to any B>=7, and k=floor(s/2). Then s>B, and height/n=kq/(q+1) tends to infinity along these primorials. The family gives arbitrarily large violations of any linear height bound. Its plateau length is exactly floor(s/2); no further k are tight. In particular a uniform 3n conjecture cannot justify the proposed finite proof. A fixed-order bound (e.g. for the actual n=12 target alone) remains a separate possible theorem.

Independent exact closed-cover replay plateau.py evaluates all danger-tooth endpoints and checks union coverage across the entire half-circle via integer event counts. 387 q=3..45,k=1..9 controls, plus q=210 k=4,5,6. The sixth rung is strictly loose (M=6/1271); the first two are exactly 1/212.

## 4. The n=12 bounded question can be answered more directly

For any floor h=1/q, across [1,H] compile a panel of every endpoint at that threshold, and one midpoint between consecutive endpoints on the half-circle. Each forbidden clause consists of all speeds whose phase at that marked time is at most h. A board of n=q-1 speeds has M<=h iff it hits every clause. The predicate is constant on each open panel cell; endpoints are included exactly. Tight/below-floor boards also necessarily hit each divisor clause 2..q-1 (a missing divisor gives a strict witness at its reciprocal). Delete supersets of clauses; then recursively select the smallest remaining clause, partition branches by its first selected member, and prune when disjoint remaining clauses need more slots than available. At the end complete any unused slots, and filter gcd=1. This is the same checked transversal engine as transfer 637, adapted to *closed bad teeth, strict good times*, with n=q-1 and no covering or compactness restriction imposed.

For n=12 and H=36: 1,213 panel points, 186 minimal clauses, 2,134 search nodes, 3 raw leaves, 1 primitive leaf.
H=64: 3,787 points, 604 minimal clauses, 346,118 nodes, 5 raw leaves, 1 primitive leaf.
H=80: 5,913 points, 953 minimal clauses, 4,455,670 nodes, 6 raw leaves, 1 primitive leaf.
In each case the only primitive board with M<=1/13 is [1,...,12] (AP gives equality). Hence *all* deep and shallow non-AP branches through 80 are excluded, much beyond the source's proposed 36 cutoff, without proving or relying on it. The fixed n=12 all-height question remains open.

Additional complete finite boxes (raw ledger): n=3..11 through 64, and n=13..19 through 3n+5. The only additional tight boards are the familiar n4,5,7 examples, Goddyn-Wong at n13, and the same plateau family n19 with last speed36; all these have unit-clock lower bounds. These finite boxes do not imply height bounds at those n.

## 5. Three archive lenses and peer connection

- [Opus S89c A000255 compatibility pairs](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b): exact restricted permutation compatibility can be counted even when the global spectrum is coarse. Here the full AP Farey pair condition controls the actual plateau.
- [Opus S33 Fermat versus multiplier rigidity](https://github.com/eliottcassidy2000/math/commit/83bac831b138c007bca47154d80fb9e314093145): the smallest prime that escapes the divisor support has a concrete new role as plateau length; this is a marked prime avoidance law, not a Fermat-prime theorem.
- [Opus S285 rare dual edges](https://github.com/eliottcassidy2000/math/commit/9c5565395dc0ca3ec95816c31afb9eedc183d6d7): distinct local and global transformations can meet at one scalar value. Here many primitive heights share the same complete set of maximizing times, so even the full maximum-clock read is not a height cutoff.
- [Gauss's exact quotient-lattice identity](https://github.com/eliottcassidy2000/each-problem/commit/07876be84a57f1587d9eafb83bf91e56b7733535) separates a marked coset from global covering radius. The plateau proof likewise uses literal marked Farey cells rather than a scalar height statistic. [KPS S2 specialized residue-liar formula](https://github.com/eliottcassidy2000/math/commit/2c1331cdd5339a3c1d5ef404b6ab60bf95465c32) covered the q12 case above plateau; the all-q tight plateau and height-refutation are the present extension.

Index 4215; source mac-mini:2026-07-18:S113; transfer 651/5047. The *uniform* height conjecture is false; no general LRC or n12 uniqueness conjecture is settled.
