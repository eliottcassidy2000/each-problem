# Plasma polynomial samples: an effective long-word late-window regime without Diophantine separation

Source reading receipt: [polynomial_samples.tex L261–520](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/polynomial_samples.tex#L261-L520), pinned blob 939f044ca32675356dd7c35b75369523fc349fa3. Text read: weighted Euler identity and regular boxes, monomial-word reduction, sparse word proposition including fractions with word-dependent interval cuts, S-unit/subspace-theorem frequency separation, bin-preserving first difference, maximal-weight monomial mixed differences, signed-product divisor multiplicity, beginning of final rational approximation. Next unread line 521. The source's general small total length bound is ineffective at the separation step. The following restricted one-polynomial multiple-run regime is independently effective and permits longer words.

## Setup and precise late regime

Fix a weighted integer polynomial Q, top weight D, weights w_j>0, a normalized box on which partial_j of its leading form is bounded away from zero for one chosen j, and all coefficients/weights fixed. Observe the exact other coordinates, the j-bin on a grid of normalized mesh X^(−b) with 0≤b<w_j, and j-residue modulo q=X^o(1). Work on full bins (edge fragments addressed below). Write N=log₂X, r₀=ceil(N^(2/3)), c_t=3^(t/2−r₀)2^(−t), γ=1−(log₂3)/2. For a fixed number of runs i, with s_i=γt_i/N, λ_i=l_i/N, use α_i=2^(−l_i)c_{t_i}. Each circular coordinate {α_i Q(n)} jointly encodes its run word floor(c_{t_i}Q(n)) mod 2^l_i and its fractional part. Partition it into J_i≤2^(l_i+o(N)) intervals, allowing the within-word partition to depend on that word. Let η>0 be fixed. Assume
```
D−w_j+η ≤ s₁,
s_i+λ_i ≤ D−b−η         (each i),
s_(i+1) ≥ s_i+λ_i+η     (in order of increasing t).
```
Then the joint law of the requested interval indices tends in TV to independent uniform-circle indices, also independent of the observed bin, residues and exact other coordinates. Conditional TV on each full bin/residue/other-coordinate card is O(X^(−η+o(1))), with **effective elementary bounds** explicitly given below; no S-unit theorem, Fourier truncation, or high-degree Weyl differencing needed. For b>0, the two partial edge bins cost O(X^(−b)) in average TV; for b=0 the finite positive-size fragments at box edges satisfy the same bound with altered fixed constants. This proves a special case, not the arbitrary sparse multivariate monomial-word law.

The extra real-clock separation s_(i+1)−s_i≥λ_i+η is stronger than the source's positive gap of binary source cells. In this regime one may spend total word length almost w_j−b in N units (subtract the fixed margins per run), rather than the small unspecified c of the general proposition. In particular for one variable of weight one, a single late run can have length nearly (1−b)log₂X, and several well-separated late runs can share that total budget.

## Elementary interval discrepancy lemma

Fix the other physical coordinates and one full bin, an interval I of continuous j-length L_x asymptotic to X^(w_j−b). The image Z=Q(I), of length L_Q comparable to X^(D−b), is an interval since |∂_j Q| comparable to X^(D−w_j), uniformly on the box for sufficiently large X (by fixed polynomial coefficient bounds and the chosen leading derivative). The map is monotone. The pushforward of the uniform continuous law on I has density g=1/(L_x|∂_j Q|), bounded by K/L_Q. Its total variation is O(K D₀/L_Q), since the derivative of g can change sign only at zeros of the second derivative polynomial (degree bounded); handle a constant derivative directly. Constants are effective once the box derivative lower bound and polynomial are specified.

For a nonnegative bounded-variation density f supported on a subinterval and a rate α, the periodization density of {α Z} is α^(−1)Σ_k f((k+u)/α). Compare this Riemann sum on mesh 1/α to the integral of f, including zero outside its support. Uniform error is at most (Var(f)+2||f||∞)/α, where variation may instead be taken on the support interior; this follows by summing the mesh-interval oscillations and endpoint jumps. It consequently bounds the L¹ discrepancy for *any* partition of the circle.

For the rate α_i, conditioning on all slower partition indices j>i cuts Z into at most O(1+Σ_(j>i) J_j(α_j L_Q+1)) intervals. On each interval apply the preceding estimate to the original unnormalized g restricted there; sum, using its total variation plus at most two jumps per cut. This gives average conditional TV error
E_i ≪ (1+Σ_(j>i) J_j(α_j L_Q+1))/(α_i L_Q).
The factor J_i does not enter this error. Multiple disconnected intervals carrying the same slower indices can only lower the error after merging. Telescoping from slowest to fastest using TV contraction shows that the continuous joint law differs from the product of uniform-circle partition laws by at most Σ E_i.

For the actual j-grid with progression q, a joint cell preimage in I is a union of intervals, cut by at most O(1+Σ_i J_i(α_i L_Q+1)) endpoints across all cells. On each such interval, lattice count differs from length/q by at most 2. Normalizing by the full bin's number of grid points and summing yields
E_disc ≪ (q/L_x)(1+Σ_i J_i(α_i L_Q+1)),
including the effect of count normalization. This is valid for arbitrary interval widths, including very small word-dependent cuts; their count, not their minimum width, is the budget. These two displayed estimates give an explicit finite effective bound for the total TV. In the above regime all summands are X^(−η+o(1)): J_i α_i≈c_{t_i}, α_i L_Q≥ X^(η+o(1)), and for j>i, J_j α_j/α_i≤X^(−η+o(1)). Also J_i≤X^(w_j−b−2η+o(1)). The subpower factor 3^(−r₀) is explicit. No claim that this regime reaches the difficult earlier-time or dense-cell source theorem.

## Finite controls

For Q(n)=n², n∈[2^N,2^(N+1)), q=3, two simple dyadic control scales c_i=2^(−ceil(1.2N)),2^(−ceil(1.6N)) and l=max(1,floor(.1N)), each run word is joined with four fractional intervals. Direct finite integer cell counts against uniform independent cells with the exact residue distribution yield TV approximately .0721817,.0389395,.0160573,.00835425,.00771524 at N=12,14,16,18,20. These use dyadic control multipliers rather than the source's 3-power multiplier; the elementary proof covers either. They are not Collatz orbit frequencies.

```js
let table=[];for(let N=12;N<=20;N+=2){const X=2**N,e1=Math.ceil(1.2*N),e2=Math.ceil(1.6*N),l=Math.max(1,Math.floor(.1*N)),J=4*2**l,q=3,counts=Array.from({length:q},()=>Array(J*J).fill(0)),sizes=Array(q).fill(0);for(let n=X;n<2*X;n++){let a=Math.floor(n*n*4/2**e1)%J,b=Math.floor(n*n*4/2**e2)%J;counts[n%q][a*J+b]++;sizes[n%q]++}
let tv=0;for(let u=0;u<q;u++)for(let v of counts[u])tv+=Math.abs(v-sizes[u]/(J*J))/(2*X);table.push({N,J,e1,e2,tv});}return table
```

Three archive connections:
- [Decimal clock proof portfolio](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/05-knowledge/results/decimal_clock_proof_portfolio_20261209.md): ordered interval queries and bounded variation control the total boundary price, not the minimum cell width.
- [Reciprocal-phase carry depth](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/hardy-littlewood-reciprocal-phase-carry-depth-thresholds.md): locally short intervals trade rounding against oscillation. Here the late derivative is small enough to pay for rounding directly.
- [Chan–Pak prescribed carries and missing intervals](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/chan-pak-carry-placements.md): fixing a coordinate residue does not force coverage of physical targets. Our conditional law is only for the interval word read and the fixed late regime, not any individual arithmetic target.

The next need is to bridge from real-separated late windows to closer dyadic windows without ineffective cancellation. This partial result does not prove the general polynomial orbit mark theorem or the Collatz conjecture.
