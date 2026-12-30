# Seven short independent resonances are necessary for a tight 13-speed bank

Take 13 nonzero integer speeds v_i, with no hypothesis on their height. Let p₀ be the measure of t∈R/Z such that every ||v_i t||>1/14. If p₀=0 then the relations k·v=0 with ||k||∞≤5998 span dimension **at least seven** over Q. This is a necessary condition for a tight or failing bank, not a proof of the Lonely Runner conjecture.

The short-frequency idea is to transfer to a larger torus on which all retained characters have the same averages. The gain below comes from counting the remaining dependent coordinates one at a time after conditioning on free coordinates. At the last rank, simple union bounding would give zero; one needs explicit overlap.

## A large-subtorus gap

Write p=1/7 for the length of the bad arc I centered at zero, α=1−p. Let G be a connected subtorus of the 13-torus of dimension d≥7 with every coordinate nonconstant. Select d coordinates forming a rational basis of the character space. Their values are independent Haar circles since the full-rank projection is surjective. Condition on all d being good, an event of mass α^d. We claim that each remaining coordinate Y has conditional bad probability **at most 23/144**.

Take its primitive relation with the basis, cY=Σ b_i X_i on the circle, c positive. At least one b_i is nonzero. The joint projection on these coordinates and Y is the full kernel of this primitive equation: the latter is connected, of the same dimension, and contains the projection. In particular after freezing other basis variables, conditioned on X_i the c possible Y values are equiprobable. The same statement with any nonzero coefficient as pivot holds on such a slice. This follows by disintegrating Haar measure; no assumption that the remaining dependent coordinates are independent is made.

If two coefficients are nonzero, freeze all other basis coordinates at arbitrary values. For the remaining U,V and Y we have a translated relation with three nonzero coefficients. Any two of these three variables are independent uniform circles. The probability that all three are bad is at most 3p²/4. Indeed if the largest absolute coefficient is k≥2, given the other two the k equally spaced choices hit I with probability at most ceil(k/7)/k≤1/2, ignoring endpoints. If all absolute coefficients are one, given the first two bad values the third is a translated signed sum. The largest mass of an arc of length p under the convolution of two uniform p-arcs is 3/4 by the triangular density. Thus

    Pr(Y bad, U,V good) ≤ p−2p²+3p²/4 = pα−p²/4.

Divide by α² to get 1/6−1/144=23/144, uniformly in the frozen coordinates.

If only one coefficient occurs, (U,Y)=(c t,b t) with Haar t and coprime c,b up to sign. For k=max(c,|b|)≤13 the centered arc of length p/k is simultaneously bad and has length ≥p²/2. For k≥14, condition on the other coordinate lying in I; at least floor(kp) among k inverse lifts hit the bad arc of the pivot coordinate, again up to measure-zero boundaries. This gives mass ≥p²/2 as well. Therefore Pr(Y bad | U good)≤(p−p²/2)/α=13/84<23/144. The other basis coordinates are independent of this pair.

Consequently the all-good Haar mass on G is at least

    α^d (1−(13−d)·23/144) ≥ (6/7)^7 /24,

by the seven integer cases d=7,…,13.

## Finite transfer

Let F_m be the Fejér kernel of integral one, F_m(x)=sin²(πmx)/(m sin²(πx)). Use J_m=F_m²/∫F_m². This is a probability kernel of degree 2m−2. The explicit Fourier coefficients of F_m give ∫F_m²=(2m²+1)/(3m). By F_m≤min(m,1/(4m||x||²)), splitting at 1/(2m) yields ∫||x||F_m²≤1/2, hence ∫||x||J_m≤3/(4m). For the good indicator f this gives

    ||f−f*J_m||₁ ≤ 2 ∫||x||J_m ≤ 3/(2m).

On any group with uniform individual coordinates the replacement in the product costs at most 13·3/(2m) by telescoping, since both factors are between zero and one.

Take m=3000. Let W be the rational span of the true speed relations in the frequency cube of radius 5998. Use the subtorus whose annihilator is W∩Z¹³, i.e. the image of the real orthogonal complement of W modulo one. This is a connected group containing the original speed circle. If dim W≤6 the preceding gap applies. Every frequency in the product of the smoothed single-coordinate factors lies in that very cube. Its average is identical on the two groups: vanishing on the speed circle puts its frequency in W, and the converse follows from containment. Thus

    p₀ ≥ (6/7)^7/24 − 39/3000 > 0,

a contradiction. This uses equality of literal integer resonances, not just congruence information. In particular the passage to a saturated lattice does not manufacture a spurious relation on the original speed circle.
