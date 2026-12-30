# Three versus four actual cone apices: every cyclic-cubic trace twist has index three over Q

2026-12-30. This complements [Weil's four-clique Cayley trace inversion](https://github.com/eliottcassidy2000/each-problem/commit/69254595e41bc23d5bc682850c422395d86be711) rather than claiming a counterexample to the parent cubic. Its three-good-cone restriction, when the three normalized vertices are permuted transitively by a cyclic cubic field K/Q, is the plane cubic

    C_K : 4 Tr_K/Q(x^3) - Tr_K/Q(x)^3 = 0.

The nonzero scalar multiplying it is irrelevant. **Theorem: for every cyclic cubic number field K/Q, this curve has no Q-point, but has a K-point. Its index is exactly three. In particular it acquires no point over ANY extension of degree coprime to three.** Thus a three-apex analogue of the unconditional rank-four Cayley inverter cannot work even after a quintic marking if the actual restriction is this twist of a global cyclic cubic field. This is a result about the literal trace cubic, not an assertion that a Singer parent realizes the good-clique hypotheses, or that a cubic fourfold has no point.

## 1. Smoothness and the split witness

Over a splitting field the form is 4 sum t_i^3-(sum t_i)^3. If all partial derivatives vanish, then t_i²=S²/4 where S=sum t_i. If S=0 all are zero. Otherwise each t_i=±S/2 and the sum of three signs cannot equal 2. Hence C_K is a smooth genus-one curve. Over K the split vector (1,1,0) gives a point.

## 2. Every tame ramified prime p≥7 is an obstruction

More generally let F be a p-adic field of residue characteristic p not in {2,3,5}, and D/F totally ramified of degree 3. It suffices to choose a uniformizer pi with pi³=d, v_F(d)=1. To see this, start with any uniformizer rho of D, choose base unit u lifting the residue of rho³ divided by a base uniformizer, and take a cube root of the remaining principal unit by Hensel (3 is invertible). The new uniformizer pi has the desired equation. Its powers 1,pi,pi² form a basis. Any nonzero potential zero can be scaled by a base scalar to have coordinates a,b,c integral, at least one unit.

    4 Tr((a+b pi+c pi²)^3) - Tr(a+b pi+c pi²)^3
      = -15 a³ + 12 d b³ + 12 d² c³ + 72 d abc.

Reduction modulo the base uniformizer gives a=0 mod it; dividing by that uniformizer gives b=0 mod it; dividing again gives c=0 mod it. At each step the mixed term is of strictly higher valuation, and the required coefficient is a unit. Contradiction. The obstruction does not assume Galois symmetry of the local extension.

For a cyclic cubic K/Q, any ramified prime p≠3 is totally tamely ramified and p≡1 mod3 (tame inertia in an abelian totally ramified local Galois group embeds in the residue multiplicative group). In particular p≥7. All such fields are now handled.

## 3. Sole remaining cyclic cubic field: conductor nine

By Kronecker-Weber, a cyclic cubic field unramified outside 3 is contained in a 3-power cyclotomic field: in a cyclotomic compositum the p-power components for other primes lie in the inertia group at p and their images must vanish in the cubic quotient. The cyclic 3-primary unit group has a unique quotient of order three, already present at modulus nine. There is no nontrivial everywhere-unramified field. See [Kedlaya's Kronecker-Weber and conductor treatment](https://kskedlaya.org/cft/sec_kronweb.html).

The remaining field is K=Q(theta), theta³−3theta+1=0 (theta=2cos(2pi/9)). It has discriminant 81 and is the real cubic subfield of Q(zeta_9). Use x=a+b theta+c theta². The exact trace sequence through power 6 is (3,0,6,-3,18,-15,57). Dividing the trace cubic by 3 gives the integral homogeneous form

    f=-5a³−30a²c+24ab²−24abc−36ac²−4b³+72b²c−60bc²+4c³.

Scale any Q_3 point to primitive integral coordinates. Modulo 3 one must have a−b+c=0. On the eight nonzero residue representatives in {0,1,2}³, respectively
    (0,1,1), (0,2,2), (1,0,2), (1,1,0), (1,2,1), (2,0,1), (2,1,2), (2,2,0)
the values mod9 are (3,6,3,6,0,6,0,3). Every lift of one representative mod3 has the same mod9 value: all partial derivatives of f are divisible by 3. Only (1,2,1) and (2,1,2) survive, and in each case every lift has respectively f=9 or 18 mod27. To certify the last two congruences, expand f(r+3v): the first derivative at either r is divisible by 9, every quadratic Taylor coefficient is divisible by 3, and the cubic term is divisible by 27. Hence f(r+3v)=f(r) mod27. Neither vanishes.

Standalone exact replay:
```python
from itertools import product
def f(a,b,c):
    return -5*a**3-30*a*a*c+24*a*b*b-24*a*b*c-36*a*c*c-4*b**3+72*b*b*c-60*b*c*c+4*c**3
assert not any(f(a,b,c)%27==0 for a,b,c in product(range(27),repeat=3)
               if a%3 or b%3 or c%3)
```
This checks 18,954 primitive residue triples; the Taylor proof is smaller. Thus C_K(Q_3) is empty.

## 4. Degree obstruction and the exact difference from four

The plane hyperplane class gives a rational divisor of degree 3. If an extension E/Q of degree d prime to 3 supplied a point, its pushforward is a rational zero-cycle of degree d. Bezout gives an integral rational divisor of degree 1 by combining it with the hyperplane class. On a smooth genus-one curve Riemann–Roch gives a nonzero rational section for any degree-one rational divisor, hence an effective degree-one divisor, i.e. a Q-point. Contradiction. Together with the K witness the index is 3.

In the four-good-clique theorem the transformed equation is e3(y)=Norm(y)Tr(y^{-1})=0 on a quartic etale algebra: the trace-zero hyperplane supplies an invertible inverse. The three-apex model instead requires Tr(y)Tr(y^{-1})=-1 after y_i=S/2−t_i, excluding nonunits in the field case. The field restriction above shows why the apparently small transition 3→4 is a genuine arithmetic boundary.

## Archive crosswalk and scope

- [Ramified d4 trace 563](https://github.com/eliottcassidy2000/math/commit/5fbc8eb0bc93198f9908b18e1f3b1b137506dd19): retain the divided trace digit, here exactly the three valuation levels after a lost residue.
- [Golden cyclic cubics and 3-isogeny non-lifting](https://github.com/eliottcassidy2000/math/commit/b673e6b1b7e82bd273a3699c0ac9ae350daa645a): a cyclic field can be encoded by a nontrivial genus-one obstruction rather than a positive rank statement.
- [Prime Gilbreath valuation staircase](https://github.com/eliottcassidy2000/math/commit/1ef354165ddc5f8b029ef7d0a803aa044bf88892): strict least-valuation terms prevent cancellation, not merely a parity argument.

This addresses the exceptional cyclic cubic contact-field transition and blocks a tempting uniform descent of a three-clique. It does not settle whether the surviving fifteen-node Singer/Petersen parent has a rational line. In particular the Singer quadratic reciprocal cap over a cubic field may have a positive witness; that is a different geometric restriction.
