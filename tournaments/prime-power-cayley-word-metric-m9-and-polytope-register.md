# Prime-power complementary Cayley word metric: the local quotient loses the generator polytope

For m=9 the nonidentity boost ratios (9-k)/k, up to inversion, are 8,7/2,2,5/4. Their prime exponent lattice is all of Z³ on (2,5,7): use the basis (2,5/4,7/2), an integral unimodular change of coordinates. In basis coordinates (a,b,c), the literal symmetric generators are

    ±e1, ±3e1, ±e2, ±e3.

Thus the exact word metric is d(a,b,c)=|b|+|c|+q+r, where |a|=3q+r, r in {0,1,2}. Indeed choose the net multiplicity t of 3e1; minimize |t|+|a−3t| over integers, for a>=0 attained at floor(a/3) or ceil(a/3). Both give q+2 when r=2; q+r is the minimum. This is a metric on exponent vectors, not distance on the dense real logarithmic image.

The one-axis (e1,3e1) sphere series is 1+4z+6z²/(1−z)=(1+z)(1+2z)/(1−z). The two other coordinate axes have series (1+z)/(1−z). Multiplying gives

    sphere series = (1+z)^3(1+2z)/(1−z)^3,
    B(0)=1, B(R)=4R³−2R²+8R−1 for R>=1,
    S(1)=8, S(R)=12R²−16R+14 for R>=2.

The stable unit ball is the axis octahedron with radii3,1,1, volume4 in this integral basis. For m=3 there is only the ratio2 (and its inverse), so B(R)=2R+1. Both prime-power quotients G_3 and G_9 are trivial (the local F_3^*/{±1} quotient), but the word metrics have different polynomial growth degrees. This disproves determining the literal metric, or even its dimension, from the local unit quotient alone.

More generally let L=<v_1,...,v_s> be any full-rank integral exponent lattice, P=conv(±v_i). The word ball B_R lies in L intersect RP. Conversely write each x in L intersect (R-C)P as a nonnegative real combination of signed generators with total weight <=R-C. Rounding coefficients down leaves an integer residual in the bounded zonotope sum_i[−v_i,v_i] (or the finite signed-generator zonotope). All its lattice points have bounded word length C. Thus for fixed generators choose constant C to get L intersect (R-C)P subset B_R. Lattice Riemann sums, or fundamental-domain packing with boundary error O(R^(d-1)), give |B_R|=vol(P)R^d/covol(L)+O(R^(d-1)). The finite quotient fixes the covolume (in a specified ambient lattice), not the marked generator polytope. Even the polytope fixes only the asymptotic norm, not necessarily the exact integer word metric; residues q,r above are a separate correction.

## Independent generator walk: distinct return law

Choose uniformly from the eight literal directions at m=9. It is periodic of period two. Its even return count is

    C_(2r) = sum_{0<=t<=floor(r/2)} (2−1[t=0])
      sum_{a+b+c+d=r−2t, all nonnegative}
      (2r)!/[(a+3t)! a! (b+t)! b! (c!)²(d!)²].

The net multiplicities of e1,3e1 are −3t,t and all other net multiplicities are zero. Thus group by the sign of t and the cancellation pairs. The first six counts r=0,...,5 are 1,8,176,5780,233632,10599168.

The local Fourier integral is phi=(cos x+cos3x+cos y+cos z)/4. Its modulus-one points on the torus are exactly (0,0,0),(pi,pi,pi). The covariance diagonal is (5/2,1/4,1/4), det=5/32. Consequently

    C_(2r)/8^(2r) = sqrt(2/5)/(pi^(3/2) r^(3/2)) [1−93/(400r)+O(r^(-2))].

Proof: expand log phi near each saddle and rescale by 1/sqrt(t) for t=2r. The quadratic term gives Gaussian covariance inverse. The odd terms vanish. Averaging the quartic cumulant over Y~N(0,Sigma^(-1)) gives 3 mean_{directions}(s^T Sigma^(-1)s)^2−3 d(d+2), d=3; the four squared lengths before squaring are 2/5,18/5,4,4. Their squared average is 282/25. Divide the cumulant by24 to obtain −93/200 at order 1/t, hence −93/400 at 1/r. Taylor through order six on a shrinking saddle neighborhood with Gaussian domination bounds the remaining integral by relative O(t^(-2)); the complement has an exponential bound. The two saddles contribute equally at even times and cancel at odd times.

## Exact replay and boundary

BFS radius18 visited 22,823 sites, all matching the formula for individual word distance and every ball size. Return sums through r40 used 646,415 exact multinomial terms; r40 times relative correction is −0.2293756076, consistent with −0.2325. The asymptotic proof does not use the numerical check.

The [m10 word metric](https://github.com/eliottcassidy2000/each-problem/commit/7e97a5ff9b05b16e04f43609610fb804e04aae91) is the analogous different generator polytope with its own covariance. The [prime quotient induction](https://github.com/eliottcassidy2000/each-problem/commit/bb0d55b3a9a33aab9895790f6d39cfa8e1682e07) determines integral membership, not path length. The earlier [rapidity number theory](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/rapidity_numbertheory_s116b.py) and [isoperimetric chart](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/perfectoid_isoperimetric_s92u.py) distinguish the log coordinate and actual graph lengths. This is an arithmetic composition walk, not the physical tournament flip walk.
