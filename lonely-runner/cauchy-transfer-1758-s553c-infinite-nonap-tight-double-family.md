# Transfer 1758/5412 — S553c: infinite non-AP tight family by doubling one near-apex speed

Actual [S553c](https://github.com/eliottcassidy2000/math/commit/38b4bb111b298d087713d4f1eeed066c51a6ff8e) discovers the n=14 non-AP tight sporadic {1,...,11,13,24}. It is not sporadic: an exact all-order replacement criterion produces infinitely many such tight banks. In particular the known n=8 and n=14 examples lie in the same n≡2 mod6 family.

**Theorem.** Let n>=5, n/2<d<n be integers, r=n−d. Define the primitive n−1-speed bank V=([1,n−1]\{d})∪{2d}. For u∈{1,...,d−1}, define
    A(u)=u+d if u<=r−1, and A(u)=u otherwise.
Then V is tight at 1/n iff
    A(u)>=2r for EVERY u coprime to d.
When tight its entire closed safe set is exactly the unit nths. Otherwise its maximum clearance strictly exceeds 1/n. This classifies arbitrary one-doubling replacements of a speed strictly greater than n/2; no general tight classification is claimed.

## Proof
Let F be the initial segment [1,n−1]. Its closed safe set is exactly {j/n:gcd(j,n)=1}: all pair differences among the n points 0,t,...,(n−1)t are among those speeds, so safe gaps around all points are at least 1/n and must all equal 1/n. Delete speed d. Away from the open danger teeth of that deleted speed, the remaining bank is safe only at the same unit nths. Inside a deleted tooth, write its center t0=j/d and radius 1/(nd).

If gcd(j,d)>1, reducing t0 gives denominator b<d. That speed b is retained and its danger tooth centered at t0 has larger radius 1/(nb), covering the entire deleted tooth. Thus only teeth centered at j/d with gcd(j,d)=1 can give new safe points.

At such a unit center every retained speed v is nonzero modulo d, because n−1<2d. Hence each phase has distance at least 1/d>1/n. Over the entire deleted tooth's radius, v|t−t0|<1/d since v<n. No retained runner can cross zero there; each safe constraint therefore cuts out an interval containing the center. Their conjunction, intersected with the tooth, is one interval containing t0, with positive left and right clearance widths.

The added speed 2d is dangerous within this interval exactly when |t−t0|<1/(2nd). There are no other relevant new tooth centers within the old tooth (n>=5); outside this central half-tooth but inside the old tooth, the new speed is strictly safe, except the boundary. Therefore no positive safe interval survives around this unit center iff both retained-safe widths are <=1/(2nd). If equality holds, the half-tooth endpoint itself is safe by the closed inequalities.

On either side, a retained speed with directional residue distance b/d from zero in that direction has its first danger-boundary distance from t0 equal to (bn−d)/(nd v). If b>=2, numerator >=2n−d>n, so this is >1/(nd), hence cannot gate the half-tooth. For b=1 the distance is r/(nd v); a boundary falls within the half-tooth iff v>=2r. For a unit center j/d the residue inverse u=j^(-1) mod d identifies the v congruent u on one side and −u on the other. The maximal eligible representative is exactly A(u). Therefore both sides are cut within or at the half-tooth for all centers iff the displayed criterion holds.

**Equality cannot occur under the criterion.** If A(u)=u=2r for a unit u, then r is also a unit (because gcd(2r,d)=1), and A(r)=r<2r, contradiction. If A(u)=u+d=2r, then d<2r. For r>=2 the obligatory unit u=1 gives d+1>=2r, hence d=2r−1. But the opposite obligatory unit d−1=2r−2 is not upgraded (it exceeds r−1) and is below 2r, contradiction. For r=1 the criterion already fails at u=1. Thus all required A(u) exceed 2r, so no half-tooth endpoint survives. All original unit nths remain safe because n<2d<2n, hence n does not divide 2d.

## Infinite concrete families
For r=2 (d=n−2, d>=5), unit u=1 upgrades to d+1, and every u>=4 already exceeds or meets 2r. The only obstruction is unit u=2 or 3. Thus tightness iff 6|d, equivalently n≡2 mod6 with n>=8. In this case d even and u=4 nonunit, so all required representatives exceed 4 strictly; only the original unit nths survive. This is exactly the n=8 {1,2,3,4,5,7,12} and n=14 {1,...,11,13,24} pattern, and gives all n=20,26,32,... unconditionally as well.

For r=3 and d>=6, the three unupgraded small residues 3,4,5 must be nonunits, equivalent to 30|d, giving the further infinite family n≡3 mod30 (first at n=33).

More generally, fix r>=2 and take d a sufficiently large multiple of lcm(r,r+1,...,2r). Then d>=2r, so all small unit u<r have A(u)=d+u>2r, all u in [r,2r] are nonunits, and all remaining unit u have u>2r. Hence V is non-AP tight with exactly the unit nths for infinitely many n=d+r. Example r=3, any sufficiently large multiple of 60 for d gives further infinite tight banks with replacement n−3→2(n−3). This shows non-AP tightness is not a small-n-only accident or a finite numerical census issue. Our theorem does not exclude additional families.

Three archive lenses: [literal boundary register](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Peer bridge: [Gauss's named chamber min-plus formula](https://github.com/eliottcassidy2000/each-problem/commit/3c8777d0763be848da840cdef8c29880078aab0a) retains the true gating owner; here residues b>=2 cannot gate the half-tooth, giving an exact one-residue reduction. The theorem does not prove LRC for arbitrary speed sets or the whole spectral gap.

Independent exact interval sweep of all 482 (n,d) pairs with 5<=n<=45 and n/2<d<n confirmed precisely these tight replacements: (8,6),(14,12),(20,18),(26,24),(32,30),(33,30),(38,36),(44,42). This is an independent finite sanity test of the proof, not its basis.
