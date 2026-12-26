# The actual six-site Cayley boost word lattice: exact shells, return constants and the 42 seam

Transfer 883, index 619: [Opus March 17 S91c](https://github.com/eliottcassidy2000/math/commit/8116d71fde0779d5c2d518fffce9bd4d7fd02e78), [Cayley Gate source](https://github.com/eliottcassidy2000/math/blob/8116d71fde0779d5c2d518fffce9bd4d7fd02e78/04-computation/cayley_gate_s91c.py). Its m=10 grid is the six-site *pinned Hamilton-spine* Boolean cube, m=binom(5,2), not the unrestricted six-site cube of dimension15. We extend [transfer878's integral parity obstruction](https://github.com/eliottcassidy2000/each-problem/commit/15662615e66f6276c52d435d758c352bc307fe7b) from abstract rank to literal composition distance and count. This is not the metagraph random flip chain; it is the abstract walk on spectral boost products.

## 1. The word metric is not the Euclidean FCC metric

Each allowed nonidentity boost is one of 4,9,3/2,7/3 and reciprocals. The generated exponent vectors (a,b,c) for q=2^a3^b7^c are exactly a+b+c even. In basis (2/3,9,3/7) take u=a, v=(a+b+c)/2, w=−c. The four positive chosen generator directions, allowing inverse orientation, become e1,e2,(2,1,0),e3. The third is not an independent direction: (2,1,0)=2e1+e2. In ordinary exponent Euclidean space the lattice is D3 (FCC), but its *specified boost word metric* has an octahedral stable unit ball, the bipyramid over the parallelogram with vertices ±(0,1),±(2,1). The directions ±(1,0) lie on its edges. Thus the rhombic dodecahedron Voronoi geometry of D3 and the actual eight-generator metric are different objects, not interchangeable pictures.

For integers u,v,w the shortest composition length is exactly
    L(u,v,w)=|w|+min_{t∈{floor(u/2),ceil(u/2)}} [|u−2t|+|v−t|+|t|].
Proof: for fixed net multiplicity t of (2,1,0), the other three net multiplicities are u−2t,v−t,w; the minimum with those counts is the sum of absolute values. Moving t toward u/2 decreases the first term at rate 2 and cannot increase the next two at more than rate 2. Therefore one of the nearest integers is optimal. This gives an explicit integer decoder without any log approximation.

The 42 diagonal (1,1,1) is outside the generated lattice. Even powers 42^(2j) are reachable with minimal length 5|j|; put u=2j,v=3j,w=−2j and use t=j. In particular 42²=1764 first costs five steps, e.g. 4·9²·(7/3)²; exactly 5!/(2!2!)=30 shortest words. The minimizer t=1 is unique at j=1 (departing by |s| raises cost by at least 2 for t≠1). No odd power is reachable, regardless of the length of the composition.

## 2. Exact word sphere polynomial

The number of distinct boosts of length at most R is
    B(R)=(8R³+6R²+10R+3)/3,
and the number at exactly R≥1 is 8R²−4R+4. The spherical growth series is (1+z)²(1+3z)/(1−z)³.

Proof: in the planar layer w=0, for u=2s the length is |s|+|v−s|. Summing over s=−R,...,R gives 2R²+2R+1 sites. For u=2s+1 the condition is one of |s|+|v−s|≤R−1 or |s+1|+|v−s−1|≤R−1. Their intervals in v are nested (centers separated by one and their nonempty radii differ by one). Count the larger interval, separately for positive and negative odd u, giving 2R² more sites. The planar ball is 4R²+2R+1. Since w contributes |w| independently, add the planar balls of radii R−|w|. The claimed polynomial, difference and generating function follow.

Exact BFS to radius18 reached 16,261 distinct points, all matching the explicit metric, and all 19 ball sizes matched B. Initial balls 1,9,37,101,217,401,669. No discrete lattice interpretation on the *real* rapidity line is made: logs of 2 and 3 have irrational ratio by unique factorization, so this group has dense real image even though its graph word metric is proper and discrete.

## 3. A new return-kernel law: −5/16 correction

Choose each of the eight generators equally per step. Let C_(2r) count length-2r words returning to q=1. No odd-length returns occur because every step changes u+v+w mod2. Return requires net multiplicities (−2t,−t,t,0). Therefore exactly
    C_(2r) = sum_{0≤t≤floor(r/2)} (2−1[t=0]) sum_{a+b+c+d=r−2t;a,b,c,d≥0}
        (2r)! / [(a+2t)! a! (b+t)! b! (c+t)! c! (d!)²].
This counts all possible cancellations, including the length-four relation of the planar three generators. In particular C0,C2,C4,C6,C8=1,8,192,6800,286720.

**Asymptotic.** The even-time return probability satisfies
    C_(2r)/8^(2r) = [2/(sqrt(6) π^(3/2))] r^(−3/2) [1−5/(16r)+O(r^(−2))].
Derivation by the Fourier integral coefficient: φ(x,y,z)=[cos x+cos y+cos(2x+y)+cos z]/4, and return probability at t steps is (2π)^−3 ∫_[−π,π]^3 φ^t. Only two modulus-one points on the torus: (0,0,0) and (π,π,π). Near each, covariance Σ=(1/4)[[5,2,0],[2,2,0],[0,0,1]], det=6/64. Expanding log φ around zero to fourth order and scaling by 1/sqrt(t) gives the Gaussian integral times 1+C/t+O(t^-2); outside fixed small neighborhoods the integrand is exponentially small. This follows by Taylor through degree six and Gaussian domination inside shrinking rescaled windows, with the periodic copy contributing equally at even t.

For Y~N(0,Σ^-1), the fourth cumulant expectation is 3 E_s[(s^TΣ^-1 s)^2]−3·3·5. The four direction values s^TΣ^-1s are 4/3,10/3,10/3,4; their squared average is 10. Dividing by 24 gives C=(30−45)/24=−5/8. The two saddle contributions and t=2r give the displayed prefactor and −5/(16r). This is a local CLT for a *new boost composition walk*, not a claim that independent eigenmodes act as successive tournament states.

Exact BigInt evaluation r=0..40, 646,415 multinomial terms, matches the initial values. For r=40, normalized probability after removing the leading coefficient is 0.9922516867878513, and r times its relative error is -0.30993252848595, approaching −0.3125. This numerical convergence is illustrative; the expansion above proves the constant.

## 4. First genuine unpinned flip eigenmode of the 42 diagonal

Q^(−1)(42)=41/43. For a cube with m edge bits, λ=1−2k/m equals 41/43 iff m=43k. On the unrestricted tournament cube m=binom(n,2), the smallest n≥2 divisible condition is n=43 (since n(n−1) divisible by the prime43 iff either factor is), giving m=903 and k=21. It occurs even on the **unlabeled quotient**, rather than only the labeled cube. Construct the 21-edge tree with one degree-three vertex and three arms of lengths 1,2,18; add isolated sites to reach 43. Its nonisolated vertex automorphism group is trivial (the three arms differ), and permutations of isolated vertices induce no orientation sign on edges. Thus the signed Walsh character indexed by its edges has a nonzero S_n orbit average: stabilizers all act with positive sign and distinct supports give independent Walsh characters. Every term is degree21, so the average is an invariant eigenfunction for the arc flip. Hence the mode exists at exactly the first possible n=43. On the pinned Hamilton-spine cube the first size is n=44 for the same reason. This provides a real eigenvalue carrier for the twin-prime numerical echo 41/43, without identifying it with a proof of any prime-gap theorem.

## Archive audit and lenses

* [Riemann's rapidity/number theory source](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/rapidity_numbertheory_s116b.py) uses the same log coordinate; the new theorem distinguishes the real embedding from its graph word metric.
* [Perfectoid isoperimetric source](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/perfectoid_isoperimetric_s92u.py) distinguishes physical flip expansion from arithmetic geometry. The count here is not a flip metagraph expansion result.
* [Gaussian Hamilton-path fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) uses a genuinely different Walsh projection. Here the return correction comes from the complete three-dimensional covariance including its off-diagonal entry.
* [Peer's conditional two-sided address](https://github.com/eliottcassidy2000/each-problem/blob/73403f28e12281423611a9a1375070bfac5b0b6f/collatz/zero-minority-two-sided-stopping-cut-crt.md) likewise prices a real finite word rather than identifying an arithmetic image with a trajectory.

The last rational map language is metaphorical: inverse Cayley and exponentiating twice the rapidity recover rationals. The log of any positive algebraic q≠1 is transcendental by Hermite–Lindemann; q=1 is the exception. A finite or countable input image does not become uncountable under a function. Gelfond–Schneider applies to irrational **algebraic** exponents; the archive's extension to exponent π or e is not justified by those theorems. Unique factorization suffices for rational log independence. A coordinate (1,1,1) in the saturation lattice is not a generated m=10 composition. No Collatz, twin-prime, Fermat-prime or RH claim follows.
