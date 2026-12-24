# S6030 — exact common-center genus and more than double the seven-octahedral run bound

Source [Pollock simultaneous cubic completions and solid axes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_moore_solid_axes_20261209/README.md), adjacent [eight-octahedral two-port construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_octahedral_universal_eight_20261209/README.md). Its seven-term simultaneous construction used r<=log(p)/(4 log 39). The single-port geometry permits a larger physical interval than the two-port construction, and the exact tame genus gives a sharper error tariff.

## Theorem

For every sufficiently large prime p, put

    r=floor((log p−2 log log p)/(2 log 28)).

Every integer interval of length 4p+r inside the band [23p³/25,19p³/20] contains r consecutive integers each expressible as seven positive octahedral numbers, with the same three reflection centers. As p→∞ the run-length leading coefficient is increased from 1/(4 log39) to 1/(2 log28), factor 2 log39/log28≈2.20. The result does not claim that every integer is seven-term representable.

## Exact geometry of the joint cubic cover

Let f(x)=2x³+x and b_i be distinct shifts. The source proves that the joint normalization of f(x_i)=t+3b_i has geometric monodromy S3^r and degree D=3^r, provided p>3 divides none of the nonzero b_i−b_j or 243(b_i−b_j)^2+8. There are exactly 2r distinct finite simple critical values. The transposition in one coordinate moves two of its three values, hence creates D/3 ramification pairs on the tuple cover. At infinity all component covers have the same unique geometric tame degree-three local extension, so joint inertia is order 3 and its generator acts as a three-cycle simultaneously in each coordinate, with D/3 orbits of length 3. The infinity contribution is 2D/3. Riemann–Hurwitz therefore gives the *exact* genus

    2g−2 = −2D + 2rD/3 + 2D/3,
    g = 1 + (r−2)3^(r−1).

First values r=1..7: 0,1,10,55,244,973,3646. The curve has D/3 geometric points at infinity. For a nonzero linear combination of the x_i, the source's independent-coordinate monodromy proves nonconstancy, and all poles are simple at infinity; some pole must survive. Hence the source's [Bombieri additive-character bound](https://doi.org/10.2307/2373048), omitting at most D/3 points, bounds the nontrivial coefficient on finite-t normalization points by

    (2g−2+2D/3)sqrt(p)+D/3
    = 2(r−1)D sqrt(p)/3 + D/3.

The zero coefficient differs from p by at most 1+2g sqrt(p)+D/3 using Weil. Both are bounded by 2rD sqrt(p) for p>3, r>=1. The finite points always yield actual affine root tuples, even if different normalization points share one tuple. This saves a genus-sized factor relative to the loose source bound and specifies the difference between degree and ramification contributions.

## Wider physical port, 28 instead of 39

For one port per target keep positive u_i<=6p/7, not 2p/3. With B=(p³+5p)/2 and N in the target band,

    N−B−O(u_i) >= (21/50−144/343)p³−(5/2+2/7)p
                  = (3/17150)p³−(39/14)p >0

for sufficiently large p. This uses O(u)=(2u³+u)/3. Upper residual still holds exactly:

    R_i=(N+b_i−B−O(u_i))/(4p) < (9/80)p² < (p²−1)/8

whenever N+b_i stays in the band. Gauss gives three triangular indices below m=(p−1)/2 to complete R_i, using the same pair identity O(m−j)+O(m+1+j)=O(m)+O(m+1)+4p T_j. Thus the larger physical window does not pay an extra slot.

Take H=floor(3p/28). The same positive autocorrelation tent of mass H and sup 1, dilated by 4 and shifted, fits inside [1,6p/7] in any desired modulo-4 class (largest point <=4+8(H−1)). Its normalized Fourier l1 norm is exactly one and mean H/p. For b_i=0,...,r−1 choose each physical port class N+b_i−B mod4. The product Fourier bound and exact genus yield total weighted mass

    >= p (H/p)^r − 2r 3^r sqrt(p).

For sufficiently large p, H/p >= (3/28)(1−28/(3p)), so (H/p)^r >= (3/28)^r /2 since r=O(log p). The positivity follows when sqrt(p)/28^r >4r. With the stated r the left side is at least log p, whereas 4r <=2 log p/log28 < log p. The exceptional branch-collision integers 243(b_i−b_j)²+8 are O(log² p), positive and smaller than p for sufficiently large p. Hence the weighted curve mass is positive, with actual short ports for every member of the pattern.

The source's CRT argument now assigns N modulo 4p: N≡B+t/3 mod p, N in a chosen mod-4 class. The good residue recurs every 4p, and every interval of 4p+r consecutive integer positions can contain the entire r-run (reserve the final r−1 positions for the run). For any fixed finite shift pattern the same method works, with the source's exceptional-prime exclusion and band margins.

## Exact sanity checks and interpretation

The genus formula gives the listed first seven values by integer computation. The port margin has numerator 3 when written over 17150; it is small but positive, so this is deliberately a sufficiently-large-p theorem. The new rate is 2.1988... times the previous leading coefficient. No unproved normality, distribution of primes conditioned on cubic root patterns, or uniform all-target one-port assertion is used. The two-port eight-term method cannot simply use this bigger bound for both ports simultaneously (the positive residual would fail).

Relevant structural connection: S6028 found the exact distance margin in the Pythagorean lattice rather than infer it from a local five-offset cutoff. Here the analogous exact height margin enlarges the admissible port while the genus and poles are counted on the actual joint cover. S6026's characteristic rank count separates hidden dimensions from raw degree, as the D/3 infinity sheets do here. S6029's uniform perturbation bound charges actual physical windows before using a projected sign. The remaining Pollock target requires every target to hit a suitable movable prime port, not just logarithmically large consecutive runs. Seven ordinary octahedral summands for every integer remains unproved by this argument.
