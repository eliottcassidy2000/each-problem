# Transfer 632 — S36: the critical six-dependent torus cannot be tiled

[Actual S36 source](https://github.com/eliottcassidy2000/math/commit/eecdb7097826d55d9f4d20ff8684a9b200d93053) and [reflection](https://github.com/eliottcassidy2000/math/blob/eecdb7097826d55d9f4d20ff8684a9b200d93053/07-reflections/the-covering-min-and-the-gcd-refinement.md) read. The numerical primitive covering gap 14/183 was not proved by the grid search; even a complete tight-locus classification at 1/14 would not by itself entail that specific larger uniform gap. The [prior dense-core exact theorem](https://github.com/eliottcassidy2000/each-problem/commit/5bb9cd603bc9e0a30a655ea27b9fa563fb3e66c1) is restricted. To attack the measure route, strengthen [S35's six-relation obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9242fb731194253d31db16e9a744c2fb489d3ddf) by proving strictness of the *critical* conditional union bound.

## Critical codimension lemma
Let K be a connected subtorus of T^(d+k), all coordinate characters nontrivial. Choose d independent coordinate characters x. Take h=1/[2(k+1)], p=2h. Haar of x is uniform independent. For a dependent character y there is a primitive integer relation b y=sum c_i x_i mod1, b>=1, c not all zero. The image of K on (x,y) equals the corresponding connected kernel (same dimension d; primitive relation). Conditional on all x, y is uniform on the b solutions. Similarly, for any c_i!=0, deleting x_i and retaining y and the other x leaves d independent uniform coordinates, and x_i is uniform on |c_i| solutions.

Choose j with c_j!=0. The *overlap event*
E_y = {||x_j||<h, ||y||<h, ||x_i||>h for every i!=j}
has strictly positive Haar measure.

Proof: choose real lifts of x_j,y in (-h,h), others in (h,1-h). If every c_i except c_j is zero, x_j=y=0 is an interior solution with the other coordinates arbitrary. Otherwise the interval of possible values of b y-sum c_i x_i has length p(b+|c_j|)+(1-p)sum_{i!=j}|c_i|>=2p+1-p=1+p>1, so contains an integer in its interior. This supplies a point in the desired open box on the connected kernel, hence positive measure.

Let B be the event all x are safe. Conditioning on the other d-1 x as in S35 gives P(y bad, others safe)=p(1-p)^(d-1). Subtract the literal overlap E_y to get P(y bad AND B)=p(1-p)^(d-1)-P(E_y), ignoring null boundaries. Summing over k dependent coordinates, k p=1-p holds exactly at this critical h. Therefore
P(all coordinates strictly safe)>=sum_y P(E_y)>0.
This is unconditional at critical codimension, not just the subcritical union estimate. Neither a probabilistic independence assumption nor a choice of a favorable rational phase is needed.

## A uniform tiny but explicit floor for 13 coordinates, codim<=6
For k=6, d=7 and h=1/14, p=1/7. Put A=13*50000^7, c=1/A. For every dependent y its overlap event above has measure >=c:

- If b>=14, conditioning on all x gives bad-y fraction at least p-1/b>=p/2, so P(E_y)>=p^2(1-p)^6/2.
- If |c_j|>=14, exchange x_j and y by projecting to the other independent coordinates plus y, giving the same bound.
- If some |c_i|>=2 with i!=j, project onto the other x plus y, all uniform. The missing x_i has safe fraction >=1-p-1/|c_i|>=5/14. Hence P(E_y)>=p^2(1-p)^5*(5/14).
- Remaining finite coefficient box: b<=13, |c_j|<=13, other |c_i|<=1. Shrink each of the above real intervals inward by rho=1/1000. If another coefficient is nonzero, the linear image still has width at least 8/7-2rho*(13+13+6)>1. If not, x_j=y=0 and the other x=1/2 are in the shrunken intervals. In either case choose a solution with each coordinate at least rho from the relevant original endpoint. Vary all seven independent x by at most eta=1/100000, taking the same continuous y branch. Its movement is <=eta*(13+6)/b<rho. The corresponding x-box has measure (2eta)^7 and this y branch has conditional probability 1/b>=1/13. Thus P(E_y)>=(2eta)^7/13=c.

The three large-coefficient bounds exceed c by elementary comparison. Therefore safe mass>=c for codim six. For codim<=5 use S35's much larger explicit subcritical bound. This argument does not rely on finite enumeration of the relation matrices.

## Seven independent bounded relations required near tightness
Choose h'=h+c/52. Each nontrivial coordinate is uniform, so moving the threshold from h to h' loses at most 2*13*(h'-h)=c/2 of Haar measure. Hence every such subtorus of codim at most six still has Haar safe mass >=c/2 at h'. Define f to be 0 on ||x||<=h, 1 on ||x||>=h', linearly interpolated. Its Fourier coefficient bound is 1/(pi^2(h'-h)k^2), as in S35. Take integer
H=10^6 A^2.
Then the uniform Fourier tail of one factor is <104A/(9H)<12/(10^6 A). Twice the 13-factor truncation error is <c/4 (telescoping bounded factors). As before choose U the rational span of all actual relations of max-norm <=H; K annihilates the saturated lattice. For rank<=6 the short Fourier modes average identically on the physical circle and K. Consequently physical strict safe measure >c/4.

Thus for any 13 positive integer speeds with strict safe measure <=1/(4A), including any tight or failing bank at 1/14, there must be **at least SEVEN rationally independent exact integer relations with coefficients bounded by H**. The remaining finite rational spaces have dimension <=6, not seven as in S35. The coefficient bound is intentionally enormous. This improves the theoretical structural reduction, not the computational cutoff or the conjectured 14/183 covering lower bound.

The same modular argument as S35 applies to prime q>7! H^7 and nonzero speeds modulo q: pivot minors make the short rational span equal to the short modular relation test. A covering bank forces seven independent bounded modular rows. Independent uniform nonzero residues thus have probability O(q^-7) of no strict witness: at most (2H+1)^(13*7) possible ordered row banks and each has probability <=(q-1)^(-7). This is an asymptotic theorem, not a finite-prime success guarantee.

## Scope and connections
[Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) retain the common physical branch; [fat holes versus thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) motivates the protective interior box; [finite Frobenius Gram rank versus integral projector costs](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) distinguishes actual relation rank from one approximate scalar moment. The [Gauss composite local pinning](https://github.com/eliottcassidy2000/each-problem/commit/a14983903a3ea0e09abb1f2693532c62b1d446b3) is a different literal congruence restriction: here the critical overlap arises on a connected global subtorus. A proof of full six-free-coordinate rigidity is still missing.
