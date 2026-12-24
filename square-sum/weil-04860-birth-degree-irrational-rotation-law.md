# S32 extension: exact square-sum birth-degree spectrum has an irrational-rotation limit, not a constant slope
2026-12-24; Weil chronological lap215/5415 index4860. [S32 square-sum arrival synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session32_square_monster_20261023/SYNTHESIS.md) proves arriving degree d(n)=floor sqrt(2n−1)−floor sqrt(n) and finite count for each j. The first counts resemble 12j but fail early. We give the precise phase-dependent asymptotic and full limiting distribution across j, not just average linear growth.

## Theorem
Let C(j)=# positive n with d(n)=j, for j>=1. Put beta=sqrt(2)-1, alpha=1+sqrt(2), theta_j={alpha j}. Then uniformly in integer j,
  C(j)=j f(theta_j)+O(1)
where
  f(theta)=10+sqrt(2)+sqrt(2)[(beta-theta)_+ + (beta-(1-theta))_+]
          =12-min(sqrt(2)theta,2-sqrt(2),sqrt(2)(1-theta)).
In particular liminf C(j)/j=10+sqrt(2), limsup=12. There is NO constant linear asymptotic C(j)~c j. Over j uniform in 1..J as J→infinity the normalized counts have an atom of mass 3−2sqrt(2) at 10+sqrt(2), and constant continuous density sqrt(2) on (10+sqrt(2),12). Their arithmetic mean converges to 6+4sqrt(2). This is a genuine irrational phase clock from the two square boundaries, not variability of prime distributions.

## Proof
Write k=floor sqrt(n), l=k+j. For each k the exact intersection of integer arrival intervals is
  max(k², ceil((l²+1)/2)) <= n <= min((k+1)²−1, floor((l+1)²/2)).
Count its integer points, zero if empty. For a nonempty interval, k satisfies alpha j−6<k<alpha j+6: from l<=sqrt(2n−1)<sqrt(2)(k+1) get k>alpha j−(2+sqrt(2)); from l+1>sqrt(2n−1)>sqrt(2)k−1 get k<alpha j+2alpha. For j large all these candidate k positive. Put u=k−alpha j. Subtract k² from both real endpoints and divide by j. The first window endpoints are 0,2alpha+O(1/j); second is -sqrt(2)u+O(1/j), alpha+1−sqrt(2)u+O(1/j), with uniform O(1/j) since |u|<6. Thus each integer intersection length equals
  j sqrt(2) |[0,A] intersect [-u,B-u]| +O(1),
A=2+sqrt(2)=3+beta, B=1+sqrt(2)=2+beta. Here endpoint rounding and the positive-part operation incur bounded error even at empty intersections. Sum over the bounded candidate k. The main length vanishes outside the candidate window; negative k for small j create only finitely bounded exceptions.

With u=r−theta_j, r integer, periodize the overlap. Its sum equals the integral over the unit circle of the product of the periodic counting functions of [0,A] and translated [theta_j,theta_j+B]. Each is its integer part (3 or2) plus one interval indicator of length beta. Therefore the sum is
  6+5 beta + (beta-theta_j)_+ + (beta-(1-theta_j))_+.
Multiply by sqrt(2) to get f. The plateau has length1−2beta=3−2sqrt(2), and each nonconstant branch has slope magnitude sqrt(2), yielding the density 2/sqrt(2). Since alpha irrational, its fractional parts equidistribute (geometric-series cancellation of every nonzero integer Fourier harmonic), so the continuous f's pushforward of uniform circle measure is exactly the asserted limiting distribution; the O(1/j) discrepancy does not affect it. Density of phases gives liminf/sup, and integrating f gives sqrt(2)(6+5beta+beta²)=6+4sqrt(2). The phase can be arbitrarily close to both extrema along continued-fraction denominators, connecting to S32's explicitly distinct Pell silent-birth clock.

## Exact replay and scope
For j=1..10000 computed exact integer interval formula over k=floor(alpha j)±6 (the square comparisons are integers; the approximate alpha is only for conservative search limits). All phase-error magnitudes were <1.000001 in the tested range; the proof gives uniform O(1), not a sharp constant bound or exact rounding rule. Selected j (count, j f): 3 (34,34.97056), 14 (165,164.02020), 23 (262,262.52691), 24 (287,286.00173), matching the inherited first list. To avoid any floating issue in reproduction, sum the same exact intersection for k between floor((1+sqrt2)j)-6 and +6 by computing floor sqrt(2j²) with integer square root: floor(alpha j)=j+floor sqrt(2j²). The slope distribution follows algebraically above, not comparison with numerical predictions.

Three archive roots: S32 Pell silent arrivals and square-sum graph degree count; S55 Fibonacci cat-map period bank; S29 fixed-signature phase address. Riemann's S199 root-change representation law distinguishes aggregate word mass from support; here even the degree-multiplicity growth has a phase factor lost by its average, just as Noether's S206 finite cutoff mass oscillates with dyadic phase. No inference of Hamiltonian path/cycle existence from the degree spectrum, nor Monster prime causation.
