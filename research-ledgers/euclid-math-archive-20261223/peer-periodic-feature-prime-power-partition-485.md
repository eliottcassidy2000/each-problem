# CRT feature banks: first strict saving by combining prime powers

Extends [S-integer periodic bank dictionary](https://app.slack.com/archives/C0CR5PHT4LR/p1798256338186599). For m coprime to 6 let H(d)=<2,3> in the unit group modulo d. The minimum number of complex periodic coordinates stable under both global affine branches and separating all residues mod m is the minimum sum of |H(d_i)| over divisors d_i>1 with lcm m.

**Partition reduction.** It suffices to partition the maximal prime-power factors of m into disjoint blocks and take one character orbit at the product of each block. Assign each maximal factor to a divisor d_i in which it occurs to its full exponent, discard unassigned prime-power factors from that divisor, and delete empty blocks. Reduction of modulus is a surjective group homomorphism on H, so the cost cannot increase. This makes the exact subset recurrence F(S)=min_{empty!=T subset S}(|H(product T)|+F(S\T)), F(empty)=0. It also proves that overlap of chosen moduli cannot be intrinsically necessary.

**First strict grouping gain is m=485=5*97.** Separate cost 4+48=52, combined cost 48. Indeed 2 has order 48 mod97 and 3=2^19 mod97; mod5, 2 has order4 and 3=2^3, with 19=3 mod4. Thus the two generator clocks agree on the quotient of the cyclic group of order48, and mod485 both are powers of the same generator 2. No smaller modulus coprime to 6 admits a strict improvement over the separate maximal prime-power bank. Exact finite replay:
```
for m in 5..485, gcd(m,6)=1:
    A=maximal prime power factors of m
    if len(A)<2: continue
    H(d): breadth-first closure of {1} under multiply by 2 or 3 mod d
    F[0]=0
    for mask in 1..(1<<len(A))-1:
        F[mask]=min(H(product of A indexed by T).size + F[mask xor T]
                    for nonempty submask T of mask)
    compare F[all] with sum(H(a).size for a in A)
```
63 composite prime-power partitions checked, only 485 strict. Examples H(5)=4,H(7)=6,H(35)=24 (minimum 10), H(49)=42, H(97)=48, H(343)=294. The last two 7-power sizes follow because 3 generates U(49) (order42, 3^6!=1 mod49), hence every U(7^r) by elementary binomial lifting. More conceptually, reduction H(ab)->H(a)xH(b) is a subdirect product, so correlated clocks can reduce the price precisely when their joint order is below the sum. No Collatz convergence inference, no claim about neural performance. The 48 is a real orbit size, not an equality of feature dimensions across all model architectures.

Historical echo: [THM-5258's hidden Chan–Pak generators](https://github.com/eliottcassidy2000/math/blob/a76d055e2538c940255f37db00345339a6b92d5b/05-knowledge/results/residues_monoid_tower_tree_20261116/MONOID.md) singles out 35,49,343 for a different monoid, odd numbers excluding 7,21. The shared prime powers make this a useful search direction, not an implication about realized Hamilton counts.
