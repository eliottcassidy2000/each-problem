# Signed mutual-runner rational-clock threshold: the sharp exponential constant

2027-01-01. Extends Hadamard's [n-grid census](https://github.com/eliottcassidy2000/each-problem/commit/97df32fbebb4897feda2adbb36450119d9c00e19), Neményi's nearby-denominator upper bound and unsigned prime-bank second moment (Slack 1798774758.302499). The result is for the fixed-n large-height limit of distinct labeled positive integer speed tuples and then n→∞, with signed pairwise clearance ≥1/n among m=n−1 movers. No continuous pointwise LRC theorem is claimed.

**Theorem.** Let Q_n=(κ√n)^n, fixed κ>0, rounded down. The probability that some reduced rational time of denominator ≤Q_n admits independently signed mover positions with clearance ≥1/n tends to 0 if κ<1/√2, and tends to 1 if κ>1/√2. Same limits after primitive gcd conditioning. Equivalently log Q/(n log n) has threshold 1/2 and the first exponential constant is 1/√2. The boundary κ=1/√2 and polynomial factors are open.

## 1. Upper fence

At a fixed reduced time j/q, put r=ceil(q/n), u=q−rm. A legal signed m-set of sites requires u≥0; its count is (q/m)binom(u+m−1,m−1) by rooted cyclic gap compositions (m rotations per set). Each set accounts for at most 2^m m! original labeled residue tuples. Its probability is therefore ≤2^m ∏_{i=1}^{m−1}(u+i)/q. For r≥2, u≤r and q≥rm, so each factor is ≤(i+2)/(2m). Through q≤n³ all extra times therefore cost O(poly(n)e^{−n}); r=1 only q=m or n and their probabilities tend to zero by the earlier exact census. If q>n³ then u≤q/n, and the product is at most n^{−(m−1)} exp(n m(m−1)/(2q)) ≤ exp(1/2)n^{−(m−1)}. The entire high-clock union costs O(Q² 2^m/n^{m−1}); for κ<1/√2 this tends to zero.

## 2. Folded signs retain their full exponential gain

This is the new ingredient. Work first with continuous independent uniform positions on the circle. Write M=n^4, take unsigned clearance h=1/n+2/M, and slack U=1−mh>0. The unsigned probability is U^{m−1}; conditional on it, the root point (label 1) is uniform and independent of the uniform m-simplex of excess gaps. This follows from the uniform density on the ordered circular spacings anchored at that label.

Write the ordered locations as t+i/m+U(S_i−i/m), i=0,...,m−1, where S_i is the partial sum of the normalized excess gaps. These are the order statistics of m−1 independent uniform points. For each fixed δ=1/100 the probability that max_i |S_i−i/m|≤δ tends to one; e.g. divide [0,1] into a fixed mesh and apply the weak law at the mesh endpoints. Therefore each location is within δ/m of its evenly spaced grid position.

Impose also that the fractional part of −2mt lies in [1/4,3/4]. Its conditional probability is exactly 1/2 by the uniform root. The reflected locations lie within δ/m of the second grid t+i/m+Δ, where Δ is between 1/(4m) and 3/(4m). Partition the circle into m cells starting at t+i/m−1/(8m). Each cell contains precisely one original and one reflected site; the two possible sites in a cell are at distance ≤(.75+2δ)/m <1/n for large n. Hence any signed selection of m points with clearance ≥1/n must have one in every cell. If it mixes the first and second sheets, some cyclic transition is from the higher (second) sheet to the lower (first) sheet. Their consecutive gap is ≤(.75+2δ)/m<1/n. Thus mixed choices cannot succeed. Only the two globally constant sign choices can be good.

Let G be this positive-measure typical subset of the unsigned clearance-h event. Its measure is ≥(1/2−o(1))U^{m−1}. Its 2^m coordinatewise sign images have multiplicity at most two, by the just-proved sheet obstruction. Their union is signed clearance-h and has probability ≥(1/2−o(1))2^{m−1}U^{m−1}. Since U=1/n−2m/M and m∼n, U^{m−1}=(1−o(1))n^{−(m−1)}. In particular a fixed c>0 suffices for a lower bound c 2^m n^{−(m−1)}. This recovers the entire exponential factor 2^m, not merely a sign-averaged marginal.

To get a product-cell event E, partition the circle into M equal bins and take all labeled products that contain a point of the above signed clearance-h union. Any point in these products retains clearance ≥1/n using the same signs (each position moves <1/M). E has continuous measure at least the preceding lower bound. For a huge prime q, each grid bin has q/M+O(1) points, hence the probability p_q of E under uniform independent residues is ≥(1−M/q)^m vol(E). In particular it has the same exponential lower bound uniformly in q∈[Q/2,Q].

## 3. Prime-bank second moment (elementary lattice variant)

Each nonzero j mod a prime q is a possible clock. For j'/j=a mod q, count bin intersection |I∩a^{-1}J| using the lattice Λ_a={(x,y)∈Z²:y≡ax mod q}, covolume q. Apart from O(H²) ratios, where H=n^8, its shortest Euclidean nonzero vector has length ≥H: every short vector has |x|,|y|≤H and x≠0 mod q, giving at most one ratio y/x. Also the shortest length is O(√q) by pigeonhole. A shortest lattice vector is primitive in the lattice, extend to a basis and reduce the second basis vector along the first by integer multiples. Its perpendicular length is q/λ; hence a fundamental parallelogram has diameter O(q/λ), by the preceding upper bound on λ. Counting lattice points by disjoint fundamental parallelograms in the rectangle enlarged by their diameter gives
```
|I∩a^{-1}J| ≤ (q/M+2+O(q/H))²/q
             ≤ (1+O(n^{-4}))(q/M²).
```
The same bound relative to the product of the marginal grid probabilities holds after dividing by q since each bin has q/M+O(1) points. Coordinates are independent; summing over all pairs of disjoint labeled bin products in E gives joint probability ≤(1+O(n^{-3}))p_q² for all good ratios. Exceptional ratios cost at most p_q each.

For Z=number of successful nonzero j, EZ=(q−1)p_q, EZ²≤O(H²)(q−1)p_q+2(q−1)²p_q². Thus by Cauchy the prime-bank success probability is ≥c' min(1,q p_q/H²). This does not assume independence of clocks at the same prime.

Distinct prime banks are independent exactly by CRT in the large-height limit for every fixed n,Q. The ordinary prime number theorem supplies ≫Q/log Q primes in [Q/2,Q]. Therefore their summed success intensity is at least a constant times
```
(Q/log Q) min(1,Q·2^m n^{−(m−1)}/n^16).
```
For Q=(κ√n)^n this tends to infinity whenever 2κ²>1, because Q²·2^m/n^{m−1}=Θ(n²(2κ²)^n). Independence gives failure ≤exp(−intensity)→0. Distinct-speed restriction costs zero in the fixed-n large-height limit, and primitive conditioning follows by dividing by the primitive density 1/ζ(m)→1.

Sources: [completeness order versus diameter](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) suggests the shortest-vector diameter surrogate; [coprime danger-set permutation](https://github.com/eliottcassidy2000/math/commit/13a1e9c62e35dbc29b1579eb3a8d77a0f03cdd85) distinguishes unit clocks from independent events; [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) motivates keeping the marked residue sheets. The sign gain is a literal two-sheet obstruction to mixed orientations, not a numerological analogy.
