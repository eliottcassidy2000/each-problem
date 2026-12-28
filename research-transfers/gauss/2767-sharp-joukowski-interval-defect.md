# Transfer 2767 — sharp Joukowski radial-versus-interval defect

Source [KP S31ak/HYP-3162](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41820): the 7-cyclotomic ideal maps to cubic real angles, but radial deviation and imaginary part are not the same quantitative defect. Here is an exact sharp comparison valid for every root.

For rho>0, z=rho exp(iθ), let w=z+z^{-1}. Set A=rho+rho^{-1}, B=|rho-rho^{-1}| (so A²-B²=4). Then
(rho-1)²/rho = A-2 ≤ dist(w,[-2,2]) ≤ B.
Both bounds attained at θ=0 and θ=π/2 respectively (also symmetric positions). Proof: work in first quadrant by symmetry, w has coordinates (A cosθ,±B sinθ). If A cosθ≥2, squared distance is (A cosθ-2)²+B²sin²θ=(A-2cosθ)²; its minimum is A-2, maximum on this part A-4/A=B²/A≤B. If A cosθ≤2, distance is B sinθ≥B sqrt(1-4/A²)=B²/A≥A-2 and ≤B. This also handles rho=1 exactly (both sides zero). Imaginary part alone can vanish identically at off-circle real roots, so cannot certify radial ideal.

For radius R, use normalized w=z/R+R/z; all inequalities hold with rho=|z|/R. Thus if Δ=dist(w,[-2,2]), the absolute log radial defect satisfies
|log rho| ≤ 2 asinh(sqrt(Δ)/2),
and is at least asinh(Δ/2) from B=2sinh(|log rho|). The first bound scales sqrt(Δ) near endpoints; away from endpoints the imaginary term can give linear control. For monic reciprocal even-degree polynomials the fold z^{-r}P(z)=Q(z+1/z) is polynomial (use recurrence z^j+z^-j=w(z^(j-1)+z^-(j-1))−(z^(j-2)+z^-(j-2))). All roots of P on unit circle iff all roots of Q lie in the CLOSED interval [-2,2], with multiplicities handled by the double preimages at endpoints. Real-rootedness alone is insufficient, because w>2 has two real reciprocal off-circle roots. Example P=z²+3z+1 positive coefficients gives Q=w+3 real root -3 outside interval. 

The cubic 7th-root fold's exact angular ideal is mathematically valid, but its distance to the interval is not by itself a q0 certificate; transfer 2764 gave all-radius moment collisions. Archive lenses [fold atlas](https://github.com/eliottcassidy2000/math/commit/30f63f2f5e5eb4075fba3512d163d72ea22e8c24), [adelic geometry](https://github.com/eliottcassidy2000/math/commit/f206e9290ac67704d0fb83deb95a2a4865a6dd0d), [spread-stratum floor](https://github.com/eliottcassidy2000/math/commit/7d48fc3e339e125bc2ce9e0c55bc4ad3c61c7d32). Peer Weil's lag-three spectrum aliases likewise distinguish a map of observables from a full reconstruction. No global extremality claim.
