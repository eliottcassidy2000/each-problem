# S6107 — Receiver-side local sieve for signed square-sum Collatz stars

Source: [signed square36](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_signed_square36_20261123/README.md), especially contact theorem. PROVED local criterion and densities, not existence of a global square at large clocks.

A contact is a positive distinct odd pair x→y with 3x+s=2^a y, s=±1, and x+y=m². Source proves a≥2, s=(-1)^a, y=1 mod3. Reverse the marked contact: x=(2^a y-s)/3 and m²=((2^a+3)y-s)/3.

**Sign separation.** Modulo four the square is zero, and 3y-s=0 mod4 regardless of a≥2. Hence s=+1 iff y=3 mod4, and s=-1 iff y=1 mod4. No signed inward star can mix signs, even if the dynamics allows either sign at every source.

For an odd receiver y=1 mod3, take this unique sign, c=3y-s>0, k=v2(c)≥2, u=c/2^k odd. For a≥k+3 of the prescribed parity,
v2(m²)=k, and 3 times its odd unit is u modulo 8. The reverse expression is a square in 2-adic integers with an even square root iff k is even and u=3 mod8. This is both necessary and sufficient, by the elementary odd-unit square criterion. It also ensures x is odd from the reverse formula. For a<k, the square valuation is a and thus a must be even; for a>k, k must be even. In particular if the receiver is on the minus shore and k is odd, **at most one incoming contact is possible**, at a=k. These are exact all-order restrictions, not bounds inferred from a finite sample.

**High-clock receiver density.** Among positive odd y=1 mod3, exactly asymptotic fraction 1/6 allow arbitrarily large a to pass the dyadic square test. Conditional on either y mod4 sign class, c/4 is uniform in Z2 by CRT, so P(k=2j)=2^(1-2j), j≥1, and conditional u has four equiprobable odd residues mod8. Sum (1/4)Σ 2^(1-2j)=1/6. This density holds separately on both signs.

**Ternary clock density.** Among a of the prescribed parity, the exact density of clocks passing the ternary square test is 3/8, for every such receiver. Indeed write a=a0+2b with a0=2 or 3. Since 4 generates 1+3Z3 modulo every 3^j (v3(4^d-1)=1+v3(d)), the function
b ↦ ((2^a0 4^b+3)y-s)/3
is a bijection modulo 3^K when b ranges modulo 3^K. The count S_K of squares modulo 3^K including zero obeys S_0=1, S_1=2, S_K=3^(K-1)+S_(K-2) for K≥2. Unit squares are exactly half of the units; nonunits come from 9 times squares modulo 3^(K-2). Dividing by 3^K gives the limit 3/8; the unresolved zero class at precision K has mass at most 3^-K, so this is an exact natural density of 3-adic squares along b. Excluding any fixed finite prefix of b does not change it.

Consequently for the 1/6 high-clock receivers passing the dyadic criterion, exactly 3/8 of the parity-permitted large clocks (3/16 of all clocks) pass both complete local square tests. For all other receivers the simultaneous high-clock density is zero. This is a 2,3-local test only; odd primes other than 3 and the real integer square constraint are not covered. It is not a construction of actual large-clock leaves or a Collatz proof.

## Checks
48,343 pairs y=1,7,...,19999 and a=2,...,30 of appropriate parity were checked, including 41,678 high-clock pairs, with zero disagreements between direct valuation/unit read and the receiver criterion. 556 of 3,334 sampled receivers pass the high-clock criterion. For y=7 and a=2+2b, direct residue scans at precisions 1 through 8 produced counts 2,4,11,31,92,274,821,2461, exactly the square counts. These are modular controls, not actual edges.

## Cross-source dictionary
* The Q36 birth-color repair needed a named ordered bit, not its total: the receiver mod4 mark is sufficient to identify the sign of every physical contact at that receiver.
* The old 8–9 reflection clock retains phase in the 9/8 scaling; here the last dyadic carry must be retained independently of the ternary clock.
* The split/inert skew chart and Fermat staircase both use an odd-unit square condition rather than a Jacobi sign. The high-clock dyadic sieve is a literal marked-unit condition, not just parity.
* Kaczynski's S92 mixed-modulus carry separation ([proof](https://github.com/eliottcassidy2000/each-problem/commit/d03b960119f9f35e39a01834095eaaa9e92b84be)) supplies a useful parallel: the named dyadic and odd content registers are distinct. The present ternary permutation is exact from LTE, not a transfer of his Fourier law.
