# Correcting the cyclotomic 2-place and extracting an exact odd-augmentation distance obstruction (S589)

Actual [S589 source](https://github.com/eliottcassidy2000/math/commit/a868b63ff04258f237b1204c9b5abbf935d350b6) proposes that doubling primitive 14th roots out of the unit clock shows ramification at 2, while also correctly observing Q(ζ_14)=Q(ζ_7). Those two claims are incompatible. Standard cyclotomic ramification and Frobenius are reviewed in [Sharifi's algebraic number theory notes](https://math.ucla.edu/~sharifi/notes/algnum-ch03.html).

## The repaired Frobenius action

For every odd q>1, ζ_(2q) lies in Q(ζ_q) because −ζ_q^((q+1)/2) is a primitive 2q-th root (up to the conventional choice). In fact with the standard complex roots ζ_(2q)=−ζ_q^((q+1)/2). The conductor is odd, so 2 is UNRAMIFIED in this field. The arithmetic Frobenius at 2 fixes −1 and squares ζ_q. Therefore on primitive 2q-th roots it is
```
ζ_(2q) ↦ −ζ_(2q)^2 = ζ_(2q)^(q+2),
j ↦ (q+2)j ≡ 2j+q mod 2q  (j odd).
```
The odd exponent q+2 is a unit modulo 2q, and reduces to 2 modulo q, so the actual Frobenius PERMUTES the AP's unit witness set. It has exact period ord_q(2) in that set. At q=7 this is j→9j mod14, giving cycles 1→9→11→1 since 9²=81≡11, 9³≡1; the other cycle is 3→13→5→3. Pure doubling j→2j is not a field automorphism on primitive 2q-th roots because it loses the sign factor and lowers their order. Its apparent witness loss is not ramification.

For n=2^a q with q odd and a≥2, the 2-primary field factor is genuinely ramified, with inertia identified by CRT with (Z/2^a)^* acting trivially on the odd conductor. Frobenius on the unramified quotient is exponent2 mod q; there is a canonical lift fixing the 2-power roots and acting as 2 on the odd roots (exponent r≡1 mod2^a,r≡2 mod q). This is an element of the decomposition group lifting Frobenius modulo inertia, not an assertion of an unramified Frobenius on all roots. It still permutes the primitive n-th roots. The nilpotent doubling tree from [S585](https://github.com/eliottcassidy2000/each-problem/commit/09a314e995a9f4e25328b5d1eae8bc47834feb26) is therefore a different, noninvertible map, not the arithmetic Galois action. No adelic local-to-global proof of LRC follows.

## A precise geometric distance and odd-augmentation obstruction

Let v=(v_1,...,v_k) be positive integer speeds and M(v) the maximum over t of min_i||v_i t||, where ||·|| is distance to the nearest integer. On the circle one has the exact identity ||x||+||x−1/2||=1/2. It follows:
```
D(v):=1/2−M(v) = inf_{t∈R,z∈Z^k} ||t v−z−(1/2)1||_∞.
```
This is a distance to ONE marked half-grid coset in the quotient R^k/Rv, not automatically the covering radius over the whole quotient. It turns the source's geometric suggestion into an exact optimization problem.

For any integer relation c·v=0 with odd augmentation ε(c)=Σ c_i, every candidate t v−z−(1/2)1 has scalar pairing with c equal to −c·z−ε(c)/2, a half-integer of absolute value at least1/2. Hölder gives
```
D(v) ≥ 1/(2||c||_1)
M(v) ≤ 1/2−1/(2||c||_1).
```
So an odd-augmentation relation is a quantitative obstruction to maximal clearance. This is a real link with [S581's augmentation ideal](https://github.com/eliottcassidy2000/each-problem/commit/3604917e23adbf5d8be8bb434ad2da9caaa0eb5e), unlike simply counting low-support relations. For even geometric ratio b use c=(b,−1,0,...), odd ε=b−1 and ||c||_1=b+1. The bound equals b/[2(b+1)], and the [S588 geometric witness](https://github.com/eliottcassidy2000/each-problem/commit/447532d96bfe61dfb76bae1a6b8a625d7d60916d) attains it exactly. Thus in that family a single explicit dual integer relation certifies the primal phase optimum, including Fermat clock denominators.

Finally M(v)=1/2 iff all gcd-normalized speeds are odd, equivalently iff every integer relation has even augmentation. If a common time gives half-integer phases, Bézout on g=gcd(v_i) shows gt∈(1/2)Z; gt cannot be integral, so all v_i/g are odd. Conversely t=1/(2g) attains 1/2 in the all-odd case. If the normalized vector has mixed parity, choose an even and an odd coordinate and cancel them by the two-coordinate primitive relation; the coefficients have opposite parity and odd sum. If all normalized coordinates are odd, every relation is balanced mod2. These equivalences do not give a universal sharp dual relation bound for arbitrary v.

Archive links: [cyclotomic survival marks](https://github.com/eliottcassidy2000/math/commit/25bd8b8f317075045be01b3c8b2121af1df57dba), [augmentation/marked coordinate precedent](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [separate Lucas/Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The genuine obstruction is an integer relation on the marked coset, not the nonexistent 2-ramification of Q(ζ_14).
