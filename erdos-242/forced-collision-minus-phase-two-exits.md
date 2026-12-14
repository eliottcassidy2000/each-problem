# A bank collision doubles the minimum minus-phase row count

## Unconditional construction

Let (P>r=2d+1) be a prime, (d) odd, (P\equiv1\pmod4), and set (X=(P+r)/4), (N=PX). Suppose (d\mid P+1); then (d\mid X). Write (R=X/d). Both are units modulo (r), because (2d\equiv-1) and (4X\equiv P) there. Thus
[
 d/R=d^2/X\equiv P^{-1}\pmod r.
]
In the centered divisor box (F/N) ((F\mid N^2)), the two ordered moves (P) and (d/R) have reciprocal residues at **every** phase. This is a marked relation: the first move uses the (P) coordinate, the second uses only the (X) coordinates. In the minus phase (P\equiv-1\pmod r), both moves and their inverses hit the target (-1). Neither move is fixed by inversion; the two pairs are distinct by their (P)-valuation. So this row has at least **two** unordered solutions. No primality of (r) or (d) is needed. The factorization ((rY-N)(rZ-N)=N^2) recovers (Y=(N+F)/r, Z=(N+N^2/F)/r).

This is the forced-overlap case not covered by the [all-positive-count theorem without the collision factor](https://github.com/eliottcassidy2000/abstract-structures/blob/47cdee7ce4d4ab383f2867e0f17a58d875dc71b4/antipodal-divisor-transport/full-row-counts-on-the-minus-phase.md). The divisor parametrization is standard; see [Bloom–Elsholtz, Egyptian fractions](https://www.math.tugraz.at/~elsholtz/WWW/papers/bloom-elsholtz-naw5-2022-23-4-237.pdf).

## A sharp hard-class example and exact families

Fix (r=227,d=113). Take (X=113\cdot3\cdot q^a\lambda^e T) with (P,q,\lambda,T,113,3) distinct primes (omit degree-zero factors), (q\equiv1), (\lambda\equiv-1) and (P\equiv-1\pmod{227}). Allow (a,e\ge0). The residue of (T) is ((-1)^e/6). Use centered exponents (x,k,j,z\in\{-1,0,1\}) for (P,113,3,T), and (y\in[-e,e]) for (\lambda). In the quotient modulo sign the necessary equation is (2^{-k-z}3^{j-z}=1). For (|A|,|B|\le2), (2^A3^B\equiv\pm1\pmod{227}) only at ((0,0)): clear denominators, obtaining two numbers at most 36, whose equality forces both exponents zero and whose sum is at most 72. Consequently (k=-z,j=z). The remaining condition is (x+y+(e-1)z) odd. If (e) is odd all three (z)-slices have the same parity requirement on (x+y); if (e) is even, exactly two slices reverse it. After dividing by inversion the exact count is
[
(2a+1)\begin{cases}
(9e+4)/2 & e\text{ even},\\
(9e+3)/2 & e\text{ odd}.
\end{cases}
]
This subfamily realizes a pure power of two only at exponents (t\equiv1\pmod6): its odd multiplier must be one, the odd-(e) branch is divisible by three, and the even-(e) branch is (2\bmod9). This is a subfamily obstruction, not a restriction on all collided rows beyond the universal minimum two.

In particular (P=854229601\equiv1\pmod{840}), (T=629963), and (a=e=0) give exactly two, with denominators (213557457, 803643618930582, 686496167945267108557782) and (213557457, 803691669345638, 13441487126442110214). The primalities of (P,T) can be checked by trial division to their square roots.

**Conditional infinitude.** For any fixed (a,e), choose the two private primes (q,\lambda>227) in their classes when needed. With (D=339q^a\lambda^e), freeze (T) by CRT so (4DT-227\equiv1\pmod{840}), (4DT-227\equiv-1\pmod{227}), and (T) is a unit at (2,3,5,7,113,q,\lambda,227). This is possible: at (3) the hard residue is automatic, at (5,7) the numerators (1+227) are units, at (2) take (T) odd, and at (227) require (4DT\equiv-1). At (113,q,\lambda) the (P)-form is automatically a unit. On this progression the two linear forms (T,4DT-227) are admissible: frozen primes have no roots, others each have at most two roots in total. Dickson would give infinitely many examples per fixed pair (a,e); the local formula and the displayed finite witness are unconditional.

**Next test.** Introduce a second required port sharing the forced factor bank. The neutral vector is preserved, but the centered exponent box need not be a product after valuation constraints from both rows. No independent exact-count theorem for arbitrary collision banks, or solution of Erdős #242, follows here.
