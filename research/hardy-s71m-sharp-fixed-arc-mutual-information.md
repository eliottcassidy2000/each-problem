# Transfer S71m: exact independence criterion and sharp mutual-information scale for tournament arc banks

Source [opus S71m](https://github.com/eliottcassidy2000/math/commit/d4479d9691330c4482efb5084547480e2efcc706). The archived adjacent pair mutual information around 0.024 bits is a finite n=5 observation, not an asymptotically stable constant.

Let H be the number of directed Hamilton paths in the uniform labelled random tournament T on n vertices. For a fixed set E of observed unordered edges write X_E for their independent fair orientation bits. Let w(E)=sum_v binom(deg_E(v),2) count unordered pairs of observed edges incident to a common vertex, and N=n binom(n−1,2) count wedges of the full K_n.

## Theorem
At every finite n, I(H;X_E)=0 iff E is a matching (including the empty set).
Moreover for any fixed finite observation graph E, embedded on n vertices as n→∞,
I(H;X_E)=w(E)/(2 ln(2) N)+O_E(n^(-4)).
Thus a named wedge has information asymptotic to 1/(ln(2) n³) bits. This is an actual mutual information law, not merely the variance explained by a predictor.

### 1. Exact matching criterion
For a matching, independently swap the endpoints of each observed edge to transport any prescribed orientation vector to any other, leaving the distribution of the remaining uniform bits and the invariant H unchanged. Conditional distributions of H are identical.
For a wedge at vertex v use outward-from-v signs X_va,X_vb and Y=X_va X_vb. The degree-two Walsh coefficient of Z=H/EH−1 on that wedge is −2/[n(n−1)]. Indeed a permutation using both marked edges as its two-edge segment must orient them as a directed path; contract that segment, and there are 2(n−2)! orders, each with this product −1. Every other permutation contributes zero to E[ZY] because some measured sign is not read. Hence covariance is nonzero, making H dependent on those two observed bits and on any containing bank.

### 2. Sharp wedge posterior via the physical score fluctuation
Let W be the sum of the N outward-product wedges. Orthogonality gives EW=0, E W²=N. The degree-two part P2=−2 W/[n(n−1)] equals 1−sum(score_v²)/[n(n−1)] with signed out-minus-in scores. The independently established [uniform Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives E[(Z−P2)²]=O(n^-2) by its factorial energy bound, not an assumed normal approximation.
By permutation invariance all outward wedge posteriors agree:
u(H)=E[Y|H]=E[W|H]/N.
The best mean-square estimator W_hat=E[W|H] is at least as good as −n(n−1)Z/2. The latter has error O(n²). Orthogonal projection therefore gives E W_hat²=N−O(n²), and
E u²=(1+O(1/n))/N.

Also E u⁴≤E[(W/N)^4]=O(N^-2) by Jensen. An elementary fourth-moment count proves this bound: four quadratic sign monomials have nonzero expectation only when every independent edge-bit index has even incidence. Repeated supports pair off (O(N²) ordered quadruples); four distinct supports form a 4-cycle in the simple graph on edge-bit indices. Two opposite support edges determine at most two choices of the other two; hence the number of such quadruples is O(N²). Every sign coefficient has absolute value one.

Since global converse sends both observed signs to their negatives and keeps H fixed, the conditional pair distribution depends only on Y, with the first sign still fair given H,Y. Thus I(H;pair)=I(H;Y). Its exact information formula is
E[(1+u)log2(1+u)+(1−u)log2(1−u)]/2.
For |u|≤1 this is u²/(2 ln2)+O(u⁴) with a uniform absolute constant (the even Taylor expansion has summable nonnegative coefficients). Therefore the claimed wedge asymptotic holds with error O(n^-4).

### 3. Every fixed observation graph
Let k=|E| fixed. For each nonempty subset S⊆E, let χ_S be the product of its reference-oriented signs and u_S(H)=E[χ_S|H]. The posterior density relative to the uniform 2^-k law is 1+δ, δ=Σ_S u_S χ_S. Converse kills all odd |S|; pairwise disjoint two-edge S are independent by the matching argument. For each wedge S the previous estimate applies (up to a known sign).

For each even |S|≥4, let v(S) be the number of sites touched, at least four. Average χ_S over all vertex relabelings before conditioning on H. There are at least binom(n,v(S)) distinct support images; coefficients on the orthogonal sign monomials have magnitude at most the reciprocal of their orbit size (some cancel due to sign stabilizers). Consequently E u_S²≤O_E(n^-v(S))=O_E(n^-4). This bounds the sum of all higher-sector squared posteriors as the bank size is fixed.

On the compact interval -1≤δ≤2^k−1,
(1+δ)log2(1+δ)=δ/ln2+δ²/(2 ln2)+O_k(|δ|³),
including at δ=-1 by continuity. Uniform sign averaging cancels the linear term and sums the squares by Walsh orthogonality. The absolute cubic remainder has expectation ≤O_k(Σ_S E|u_S|³). For wedges E|u|³≤(Eu² Eu⁴)^1/2=O(N^-3/2); for all higher supports use |u|≤1 and E u²=O_E(n^-4). The total error is O_E(n^-4). Only the w(E) wedges contribute the leading constant, proving the theorem. No uniform assertion for growing observation banks is made.

## Exact finite census and entropy firewall
Enumerated all 33,864 labeled boards n=3..6 by literal permutation path tests. In each H-bin, the integer total of W equals N times the corresponding signed wedge count, checking the posterior averaging identity exactly. Also E W²=N exactly. The numerical MI read from those exact integer histograms is:
n=3: 0.31127812446 bits; n=4: 0.06127812446; n=5: 0.02413918591; n=6: 0.01190239262.
The ratio to 1/(2 ln2 N) is 1.2945693,1.0193942,1.0039205,0.9900132 respectively. The constant 0.024 is thus explained at its actual finite rung.

The archived per-arc H entropy cannot converge to a positive constant: H is integer in [1,n!], hence Shannon entropy ≤log2(n!), divided by binom(n,2) tends to zero. Typical information suppression does not tell us how to decode the exceptional high-H boards.

Three archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [single flip Hamilton observer collision](https://github.com/eliottcassidy2000/each-problem/commit/2d0c412c58ff0d3aae78f84f5e7ad3444a2e2710), [fixed-edge optimal linear information bank](https://github.com/eliottcassidy2000/each-problem/commit/afd5c79ff285dc878e5776aa23c3d3d00344ea1b). Cauchy's common-relabeling variance and Shannon's [Wick wedge cycle ladder](https://github.com/eliottcassidy2000/each-problem/commit/dbdce77d072cc635e61a7f04f543df29af690c48) keep the same physical leading fluctuation; the proof here uses it to control the full posterior information of every fixed arc chart. It is not a theorem about the deterministic maximizers or Chan–Pak.
