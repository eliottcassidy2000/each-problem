# Every two-defect scalar ramp resolves, in all orders

In the finite floor-cell model of the [one-defect theorem](https://github.com/eliottcassidy2000/each-problem/commit/1b701f2790cb4252779c9fed026aca31e5f2ece1), write R_i(x)=floor(n {i x}) for 1<=i<n. We seek an interior cell x and phase s for which R_i(x)+s v_i mod n avoids 0,n-1. For v_i=m i+delta_i assume exactly two distinct nonzero defects modulo n, at j<k. Then every such vector resolves unless it is itself a scalar ramp. This holds for all n>=3.

This closes the tied order-two case at **every even order**, extending the peer's [phase-union bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798582662359899) and [n=14 parity bank](https://github.com/eliottcassidy2000/each-problem/commit/ac25d4175f82783c62a392b5c793819023a78610). It does not solve unrestricted LRC or arbitrary support in the residue model.

## Orders other than (2,2), n>=5

The scalar ramp is absorbed by translating x by sm/n, which permutes the cell arrangement. Choose a cell with the unique bad site j, available by the cited one-defect theorem. Among s=0..n-1, the number of phases that make a defect coordinate bad is at most 2 when its shift is a unit, and at most n/o when its shift has order o<n, since the shift subgroup cannot contain both of two consecutive forbidden bins. The union of the two forbidden phase sets is strictly smaller than n unless both orders are 2. This proves the non-order-two case, independently of residue alignment. In particular in the seven-channel at n=14 both shifts have order 7; each forbids at most two of the fourteen phases, leaving at least ten at every qualifying cell.

## Two order-two defects: explicit rational witnesses, n even >=6

Now delta_j=delta_k=n/2, take s=1. A shifted coordinate is safe exactly when its phase is farther than 1/n from the midpoint 1/2 of the circle (strict inequalities suffice). An unshifted coordinate needs distance from the nearest integer >1/n. We construct a rational point with exactly one defective coordinate near an integer and the other outside the midpoint danger arc, all other coordinates strictly safe. All inequalities persist into a neighboring open cell, even if the point is a boundary.

**Case A: k=2j.** Choose q in [n+j,2n-1] coprime to j (the interval contains n-j>=j consecutive integers), and a such that aj=1 mod q. At x=a/q, j is the unique integer-near coordinate: residues +/-1 correspond only to j and q-j>=n; every other nonzero residue has distance >=2/q>1/n. The second defect k has phase 2/q, which is strictly below 1/2-1/n since n>=6 and q>=n+1. This repairs both.

**Case B: k<=n/2, k!=2j.** Pick sigma=-1 if j<k/2, +1 otherwise. Choose q in [n+k,2n-1] with q+sigma divisible by k, possible because the interval contains >=k consecutive integers. Set a=(q+sigma)/k, x=a/q=1/k+sigma/(kq). Thus kx is congruent to sigma/q, and k is the unique integer-near coordinate by the same residue argument (a is a unit mod q). The other defect has phase j/k+sigma*j/(kq) in (0,1), with distance from midpoint at least 1/(2k)+j/(kq)>1/n, because the perturbation points AWAY from the midpoint.

**Case C: k>n/2, k!=2j.** Choose a unit a mod k with aj=g mod k, where g=gcd(j,k). Such an a exists by lifting the inverse of j/g modulo k/g and avoiding primes of k that are absent from k/g. Use x=a/k. No other i<n is divisible by k, so its distance from an integer is >=1/k>1/n. At j the phase is g/k<=1/3, because g is a proper divisor other than k/2. The midpoint distance is >=1/6>1/n for n>=8. At n=6 k is 4 or 5 and g/k<1/3, so strictness still holds.

In all cases the selected integer-near site is automatically safe after its half-turn, as 1/2-1/n>1/n for n>=6. The other defect is strictly safe after its half-turn by construction. This proves the claim without any coefficient or support census.

## Small n and checks

At n=3 there are four two-defect pairs, exactly two fail: (delta_1,delta_2)=(1,2),(2,1), both scalar ramps. At n=4 there are 27 cases, exactly one fails: support {1,3} with both shifts 2, again the scalar ramp 2i. These follow by checking the cells of the grid with boundaries a/(ni) as in the cited one-defect proof. The parity witnesses in cases A/B/C were verified by exact integer residue inequalities on every pair j<k for every even n=6..200: 661,647 pairs, all pass.

Reproducible rational witness check: find (a,q) by the three cases; for the designated integer-near site u check n*min(i*a mod q,q-i*a mod q)<q, while for every i!=u check >q. For the other defect v check n*abs(2*(v*a mod q)-q)>2*q. These are exact integer comparisons. No floating point needed.

## Archive connections

- [Apex-7 denominator floor](https://github.com/eliottcassidy2000/math/commit/4c3c590d7c6ac95331deaeb7f1a1027f24ed97dc): the denominator 14 cannot by itself certify the real covering problem; the proof here chooses denominators beyond the base size to isolate an actual named cell.
- [Spread-13 full-band lemma](https://github.com/eliottcassidy2000/math/commit/02cc3770e33c3b6367885122201a550f3be8c449): the full safe interval, not just one half, matters; the signed perturbation in Case B intentionally moves away from the half-turn danger.
- [Selected-window lower quantiles](https://github.com/eliottcassidy2000/math/commit/3d2aba0e686e21f6432383a55c7b82fe30151773): a global mass bound does not by itself ensure a witness in a prescribed cell family. The explicit rational construction keeps that witness physical.
