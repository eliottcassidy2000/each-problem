# Three-speed quarter clearance by a single approximate sign reversal

An analytic replacement of the entire residual resonance census in the [reviewed sharp gap proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/8afe12877e691073b486aed4406bd671e097a7f4). We use its elementary reductions and pair identity, not the Jackson estimate, cross products of lists of low frequencies or finite safe-measure evaluations. This is an alternative proof of one part of a solved theorem.

**Residual.** Let v=(a,b,M), 0<a<b<M, be pairwise coprime, two odd entries, a+b≠M and no ratio three. At threshold 1/4 the simultaneous safe mass is strictly greater than 1/28.

Write X(t)=2·1[||t||≥1/4]−1 with circle distance to the integer lattice. With r,s the odd speeds, the mass is (1+P+T)/8, where P=χ₄(r)χ₄(s)/(rs) and T is the integral of the product of the three signs X(v_i t). Thus it suffices to show |T|<5/7+P. In particular P≥−1/7 and except for {r,s}={1,7}, P≥−1/11.

## Primal instead of Fourier

For ANY real u and ANY integer triple x of odd sum,

    |T| ≤ ‖uv−x‖₁.

Indeed shift time by u/2. The i-th sign becomes (−1)^x_i times its old value except on a set of measure at most |u v_i−x_i|, since each of its two circle jumps sweeps at most half that length in uniform phase. The product is negated off the union. Average the old and shifted products. This bound works for any number of signs and requires no independence.

In R³/Rv use the quotient ℓ¹ norm, writing [x] for the class of x. The projected lattice Λ=Z³/Zv has a shortest nonzero element [y], of norm λ. Project along v onto the first two coordinates at third coordinate zero. Λ becomes Z²+Z(a/M,b/M), of covolume 1/M. The quotient unit ball contains the ordinary diamond of area 2. The interiors of translates of its λ/2 homothet are disjoint, whence

    λ ≤ √(2/M).

If y has odd sum we are done with |T|≤λ. Otherwise [y] extends to a lattice basis [y],[z] by primitivity. In particular det(v,y,z)=±1. Modulo two, v and y are independent even-sum vectors and therefore span that plane. Thus z is odd-sum, and w=v×y has ALL coordinates odd. In particular H=‖w‖∞≥3, since H=1 would give the excluded additive identity.

The quotient distance of [z] to the real line through [y] is exactly 1/H: upstairs the plane spanned by v and y has equation w·x=0 and |w·z|=1. Correct just a coordinate of maximal |w_i| to attain the distance. Rounding the real coefficient of [y] to the nearest integer now gives an odd-sum z−k y with norm in the quotient at most 1/H+λ/2. Consequently

    |T| ≤ max(√(2/M), 1/3 + 1/√(2M)).

## Endpoints, without a measure census

* For M≥6 the maximum is ≤1/3+1/√12 < 5/7−1/11. For M≥9 it is ≤1/3+1/√18 < 4/7, covering even the exceptional odd pair.
* If {r,s}={1,7} and M≤8, the even speed is 2 or 4 (6 and 8 are additive). For (1,2,7) use (u,x)=(1/7,(0,0,1)). For (1,4,7) use (2/7,(0,1,2)). Both cost 3/7.
* Below 6, odd pairs other than {1,3} are {1,5} and {3,5}. The first has P=1/5 and the displayed bound suffices. The second leaves only (3,4,5) by nonadditivity. Use (1/4,(1,1,1)), cost 1/2.

This proves the residual using three explicit translations for the small exceptions, not a finite search. The excluded additive case genuinely obstructs the method: a unit-coefficient relation w forces |w·x|≥1 for every odd-sum x, so the best translation cost is exactly 1. In higher dimensions the parity bound still holds, but a single shortest vector no longer gives a codimension-one plane upstairs.
