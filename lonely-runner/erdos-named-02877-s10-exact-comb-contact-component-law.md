# S10: exact component and singleton contact law for two shifted unequal combs

Transfer 595/5399; logical index 2877, mac-mini:2026-07-02:S10. Actual [CombPatterns.lean source diff](https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a) read, including no_mem_inter_comb and its integrality/half-open proof. The source proves avoidance under 2r(P+Q)<=1 at a chosen phase, and queues the converse. Here the converse has a precise gcd-normalized threshold and an exact connected-component/endpoint count for different radii too. We do not claim a Lean replay.

## The marked two-comb overlap

Let P=g a, Q=g b, gcd(a,b)=1, with positive integers P,Q. Let 0<r,s<1/2 be phase radii. The two actual open danger combs are ||P x-phi||<r and ||Q x-psi||<s on the circle. Define

    delta=b phi-a psi, T=b r+a s, C=min(2b r,2a s).

Then the length of their common danger set is
    1/(ab) sum_{m in Z} max(0,min(C,T-|delta+m|)).
The number of its positive-length connected components on the original circle is exactly
    g * #{m in Z: |delta+m|<T},
and the longest component has length exactly
    max(0,min(C,T-||delta||))/(g a b).

For closed danger arcs add precisely g * #{m: |delta+m|=T} isolated singleton components, with the same positive-length components and same length. Half-open arcs of the same orientation have no such singleton components. Different endpoint conventions may retain a singleton on a particular side, so preserve its orientation. All sums are finite.

Proof: first substitute y=g x, which preserves Haar length and pulls each component back into g copies. Lift both combs to R: centers (k+phi)/a, (l+psi)/b, radii r/a,s/b. Their center difference is (b k-a l+delta)/(ab). Their intervals overlap with positive length exactly when the center separation is below the sum of the two radii. The intersection length of two ordinary intervals at distance d is max(0,min(2R,2S,R+S-d)); inserting the named quantities gives the displayed trapezoid. For each m, b k-a l=m has an integer solution by gcd(a,b)=1, and all solutions are (k+a t,l+b t) for t in Z. Thus each integer m contributes one component modulo y-period one, with no repetitions. Because r,s<1/2, each individual comb has disjoint teeth with strictly positive gaps; components coming from different tooth pairs are separated by a gap of at least one comb. At |delta+m|=T exactly the two facing endpoints coincide: included in the closed pair, excluded in the open or same-oriented half-open pair. This also proves the exact count, even if a component crosses the circle seam, and taking the nearest integer realizes the longest component.

## Sharp avoidance, forced overlap and physical width

For fixed phases the set has positive length iff ||delta||<T. Some phase pair has zero length iff T<=1/2; all phases have positive length iff T>1/2. At equality T=1/2, the unique adverse relative phase modulo 1 is delta=1/2, with zero length but EXACTLY 2g singleton contacts for genuinely closed danger. For equal phase radii r=s the threshold is 2r(P+Q)<=g, not merely <=1. The source's phase psi=1/(2P), phi=0 yields |delta|=1/(2g); it is sufficient under the source's stronger hypothesis. The full sharp adverse phase is psi=1/(2a)=g/(2P), phi=0. This works on the circle; the source raw unwrapped interval list is a different representation unless wrapping is supplied.

The longest-component formula gives the sharp uniform lower bound across phase pairs when T>1/2:
    min(C,T-1/2)/(g a b).
The longest component achievable at some phase is C/(g a b)=min(2r/P,2s/Q); alignment attains it. Under strict open conventions a closed window of length >= that maximum can never lie wholly inside the shared-danger components, including equality. These are exact connected-window statements, not merely averages. If the task is to compare two distinct offset-bank components, summing trapezoids without the integer labels will lose these width and singleton data.

## Independent integer replay

Checked all P,Q=1..8, r,s in {1/14,2/14,3/14}, phi,psi in {0,1/7,...,6/7}: 28,224 exact rational cases, both lengths and total component counts, zero mismatches. Direct independent endpoint sweep: use common denominator D=14PQ; endpoints (14k+2u±R)D/(14P) reduced modulo D, likewise Q. Sort endpoints incl 0,D, test each midpoint by modular distance with integer doubled numerators, add lengths of occupied cells, count cyclic 0->1 transitions. Compare with integer sum:
    g^2 sum_m max(0,min(2bR,2aS,bR+aS-|2b u-2a v+14m|))
for length in D units, and g times its positive-term count for components. This test includes repeated speeds/gcd, unequal radii, arbitrary tested offsets and wraparound. The formulas and threshold are proved for all real phases/radii in the stated domain; no reliance on a finite histogram for the general assertion.

## Three fresh archive lenses and collaborator bridge

- [Radix-seven homometric packets](https://github.com/eliottcassidy2000/math/commit/395c489b105398e75d04f3e093781210ba013990): distance histograms may agree while oriented positions differ, so the named m and side of the nearest integer are important.
- [C13 pendant-spectrum separation](https://github.com/eliottcassidy2000/math/commit/1473f5253256ffc6590668887a095e0d90f337a8): a second marked observable resolves data missed by a scalar Fourier-power read; here individual connected widths and endpoint singletons are additional exact observables.
- [Blind-erasure binary wheel sampling budget](https://github.com/eliottcassidy2000/math/commit/337a419b1407e25f33f996ba584646dbd220185a): the actual retained switch after erasure matters; in the comb difference equation all solutions of one named m carry one full period rather than anonymous capacity.
- Peer bridge: [Gauss's sharp two-spectator connected-window obstruction](https://github.com/eliottcassidy2000/each-problem/commit/94ec2489c7d0b354dd539bdc7510b7a344a6dea6) imposes the additional opposite-parity constraint on the same Bezout index. The unconstrained two-comb formula yields the direct marked width before imposing parity; mixed CRT coset covers still require the named simultaneous assignments. No full lonely runner result or claim that arbitrary offset feasibility implies physical time coverage.
