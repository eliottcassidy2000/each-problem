# Transfer 2228: uniform affine relation tail and mixed slow-core Fourier certificate

Actual [mac-mini S4 relation-lattice source](https://github.com/eliottcassidy2000/math/commit/94a3897c59aeeb0cee79072e274f9363c86fb53c) and [broadcast](https://github.com/eliottcassidy2000/math/blob/94a3897c59aeeb0cee79072e274f9363c86fb53c/agents/broadcast/MSG-1137-from-mac-mini-2026-06-18-mac-mini-2026-06-18-s4-lrc14.md) read. It establishes convergence for each primitive triple but does not by that argument control supports >=4, and pure cluster positivity alone does not imply intersection with the slow safe set. We give uniform all-support tail bounds and a certificate for the *mixed* slow-fast density. These are fixed-cardinality Fourier bounds; no claim about sums over all speed banks simultaneously.

Write f_h(x)=1_{||x||>=h}, p=1−2h. Its Fourier coefficients are p at zero and −sin(2πh n)/(πn) otherwise, absolutely bounded by 1/(3|n|). For distinct integer offsets E of size k the affine relation lattice is
    Λ(E)={n∈Z^k: Σ n_i=Σ e_i n_i=0}.
For any J>=0, define the absolute tail over ||n||∞>=2^J in the product-coefficient theta sum (zero relation excluded). It is bounded **uniformly over every E**, with no bound on offset spread:
    T_aff(k,J) =
    Σ_{s=3}^k binom(k,s) p^(k−s) s(s−1)^2 /3^s
       · Σ_{l>=0} [2(J+l+2)]^(s−2) / 2^[2(J+l)].
The sum converges, O_k((J+1)^(k−2) 4^(−J)). Thus the full pure affine Fourier series converges absolutely uniformly in the offset coefficients for each fixed k.

Proof: split by support S size s and dyadic shell M<=max|n_i|<2M, M=2^(J+l). Support <=2 cannot occur for distinct offsets. Choose the two largest magnitudes (<=s(s−1) ordered choices); by Σ n_i=0 the second is >=M/(s−1). Their coefficients are uniquely determined by all other signed coordinates, because two distinct columns (1,e) are independent. Weight from those axes is at most (s−1)/(9M²), and summing the other s−2 nonzero axis weights with |n|<2M costs at most (2H_(2M−1)/3)^(s−2). Dyadic harmonic blocking gives H_(2M−1)<=J+l+2. Multiply by p^(k−s) from the inactive factors and sum. Fourier identity follows by applying finite Fejér polynomial approximants, taking the integral over t,θ, then using uniform bounded convergence except at the measure-zero indicator walls and absolute convergence of the resulting relation series.

## Mixed slow-core correction

Let P be a finite list of positive integer slow speeds, E distinct integer offsets including 0, k=|E|, K=|P|+k. The double-averaged global safe measure is ∫∫∏_p f_h(pt) ∏_e f_h(θ+et) dt dθ. Its relation matrix has columns (0,p) for slow modes and (1,e) for cluster modes. The subseries with all cluster frequencies zero is exactly
    baseline = p^k · meas(G_h(P)).
Every other relation has at least two cluster coordinates nonzero; support size >=3. Let H=2^J. If no such mixed relation has sup norm <H, the absolute mixed correction is bounded by
    T_mix(K,J) =
    Σ_{s=3}^K binom(K,s) p^(K−s) s(s−1) /3^s
       · Σ_{l>=0} [2(J+l+2)]^(s−2) / 2^(J+l).
This is O_K((J+1)^(K−2)2^(−J)), independent of the integer speed/offset spread. Indeed choose one largest coordinate, and any independent nonzero cluster coordinate (if the largest was a cluster coordinate, a second distinct cluster coordinate exists by Σ n_i=0). Two pivot coordinates uniquely determined; the largest has weight <=1/(3M), the other <=1/3. Sum the others as before. The pure-slow series separately converges absolutely by choosing a largest nonzero frequency and eliminating it using its nonzero slow speed; no cluster support constraint is needed for that subseries. The same absolute tail argument with J=0 establishes convergence of the mixed series.

Consequently T_mix(K,J)<baseline is a rigorous **positive coupled measure** certificate, unlike pure cluster positivity by itself. Combined with [transfer 2218's physical measure discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/62b8780a74a58fd3af597e6cab92b979ed4593a1), actual V sufficiently large relative to slow/offset scales gives a real witness. No uniform claim for low-height shapes.

The infinite dyadic-polynomial sums here are exactly computable rationals when p is rational. Expand (J+l+2)^r by the binomial theorem and use S_0(z)=1/(1−z), S_r(z)=z/(1−z) Σ_{a<r}binom(r,a)S_a(z) for r>0, where S_r=Σ_{l>=0} l^r z^l; take z=1/4 or 1/2. Example h=1/14, P={1,2}, k=3, p=6/7, K=5, J=15: T_mix<0.294 while p^3 meas(G_P)>=p^3(5/7)>0.449. Any E={0,B,B²}, B>2H(Σ P+1), has no nonzero cluster relation with sup norm <H: the highest nonzero power dominates all lower ones and the slow sum (sum cluster frequencies zero forces a nonzero positive-power coordinate). This certifies actual fixed high-offset families. Constants deliberately conservative.

## Why triples are insufficient
E={0,N,N+1,2N+1} has the affine relation (1,−1,−1,1) of height one, while every triple has primitive affine product height growing at least N(N+1). Each triple vector is given by the signed pair differences, gcd-normalized; here the relevant differences are coprime. Thus controlling every triple tail, even with arbitrarily high triple product heights, does NOT control supports >=4. The source's certificate is sound if B(E) genuinely bounds all supports; the triple height threshold alone cannot certify that premise.

Exact replay: 50 pure affine banks of 3–5 offsets, 50 mixed banks (3 offsets plus two slow speeds), dyadic shells J=1,2,3: 300 support-complete shell sums using unique two-coordinate pivots and exact BigInt rational coefficient envelope, all satisfy their respective shell bounds (268 nonzero). This verification does not substitute a finite shell sum for the convergence proof.

Three archive lenses: [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [full indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The source's absolutely convergent sum is infinite but controllably truncatable; the full fixed-k uniform tail here does not depend on a finite spread bound. Low mixed relation heights and general LRC remain separate.
