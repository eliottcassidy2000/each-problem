# KPS Nov 9 S19 extension: joint real-height, radical-inverse, and defect law for every base

Source [THM-5085 fixed-port tail formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s19_fixed_port_tails_20261109/PROOF.md); fixes a physical core with (h0,R0,Δ0,d=h_u), base x≥2, and an arbitrary binary tail with bridge address N=Σ_i 2^(i−1)1[bridge i]. The source exact count is
```
h = h0 + (x/2)(R0 N + Δ0 (N mod2) − d f(N)),
R = 2^L R0 − d rev_L(N).
```
Here f is S217's binary pair function: f(2n)=f(n), f(2n+1)=f(n)+n+(n mod2). Its pair coefficient at gap j is 2^(j−1)+1[j=1], exactly the source's Q(I).

Write v_L=rev_L(N)/2^L and U_L=N/2^L. The exact retained defect identity is
```
2(h−h0)/x = N(R0−d v_L) + d δ_L + Δ0(N mod2),
δ_L=Nv_L−f(N).
```
Take uniform L-bit addresses, including leading zeros. Then
```
(U_L,v_L,(δ_L−L/8)/sqrt(L)) ⇒ (U,V,Z)
```
where U,V are independent uniform [0,1], Z is independent Normal(0,7/192). The Gaussian constant is inherited from [S217 Walsh defect](https://github.com/eliottcassidy2000/each-problem/commit/866327a1c2593507fb6e20321f508cc536df9f41); the new result integrates it into every fixed-port base and keeps its independence of the real height axes.

Proof: fix K. The first K and last K bits are independent and determine U_L,v_L to precision2^(−K), for L>2K. Conditioning on them changes only a finite boundary part of δ_L: the Walsh quadratic from S217 has absolutely summable interaction weights, so deleting the 2K pinned bits changes its value by a bounded O(K) deterministically, uniformly in L and in the other bits. The untouched middle is an independent fair word of length L−2K, with the same centered Gaussian limit by S217. Thus for every fixed K the normalized residual is asymptotically independent of both K-bit coordinate cylinders. Approximate bounded continuous functions on the compact square uniformly by such cylinders and let K→∞. A pinned leading bit to enforce unique final-bridge addresses changes U to uniform[1/2,1]; a pinned trailing bit conditions V to a half interval; the same independence proof applies. This also proves asymptotic independence after conditioning on any fixed real height window with positive limiting mass and boundary of probability zero, by weak convergence.

Consequently
```
(2(h−h0)/(x·2^L), R/2^L) ⇒ (U W,W), W=R0−dV.
```
For a nonsink core, R0>d (a nontrivial root path contributes positively). Put a=R0−d,c=R0. The unpinned limit Y=UW has explicit density
```
p_Y(y)= (1/d) log(c/a), 0<y<a;
        (1/d) log(c/y), a≤y<c;
        0 otherwise.
```
For a=0 the density becomes log(c/y)/d for 0<y<c. The limit is not uniform even when the marginal digit addresses are. Its mean is (R0−d/2)/2; second moment (R0²−R0 d+d²/3)/3. The retained logarithmic height correction, after subtracting the *actual* N(R0−dv_L), has independent Gaussian fluctuation of variance d²·7L/192 with leading mean dL/8. No Gaussian assertion for uniform distinct attained h, or for a fixed target inverse, is implied.

## Ordinary capacity, retaining the boundary correction

For a nonsink core with a>0, count unique integer addresses N≥0 (not arbitrarily repeated terminal sinks) whose resulting h≤X. The defect is O(log(N+2)) by the sharp S217 run bound. Thus address size ≤2X/(xa)+O(log X). Among addresses N≤CY, with Y=2X/x and fixed C>1/a, the pair (N/Y,v(N)) is asymptotically Lebesgue on [0,C]×[0,1] in counting measure divided by Y: fixing the first K bits of v selects an ordinary residue class mod2^K, asymptotically equidistributed in every scaled N interval. The boundary u(c−dv)=1 has area zero, and the exact defect divided by Y tends uniformly to zero. Therefore the number of qualifying addresses is asymptotic to
```
(2X/(xd)) log(R0/(R0−d)).
```
This recovers the fixed-bank capacity integral (earlier modular capacity work credited) and identifies why the base changes only the scale, not the limiting controller. At R0=d the argument fails, correctly: a sink-rooted transitive source with all bridges can keep a constant count along infinitely many addresses. For a finite nonsink core bank, summing the capacities is only an upper bound on distinct attained integers, because collisions are physical. No finite-bank cofiniteness claim.

Cross-links: S183 independent binary-product limits, S217's exact quadratic Walsh correction, and S225 joint CRT law retaining a common branch. The peer Hadamard S5962 sevenfold real brackets similarly retain the reverse-complement address before pricing height. The present continuous limit controls words and height windows, but does not automatically give independence of odd-modulus residues, solve the two-root-change height-conditioned law, or prove ternary Chan–Pak.
