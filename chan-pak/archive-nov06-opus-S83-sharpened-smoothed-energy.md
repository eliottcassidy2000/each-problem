# Nov 6 opus S83: smoothed-energy asymptotic at the cube-root scale with logarithmic refinement

Sources [THM-4887 smoothed energy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4887-one-apex-energy-at-scale-two-to-the-n-over-three.md), [THM-4890 symmetric two-block law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4890-one-apex-collision-balance.md). We use the classical [Erdős–Turán discrepancy inequality](https://projecteuclid.org/journals/proceedings-of-the-japan-academy-series-a-mathematical-sciences/volume-64/issue-1/On-the-Erd%C3%B6s-Tur%C3%A1n-inequality-on-uniform-distribution-I/10.3792/pjaa.64.27.pdf) and elementary affine congruence counting.

Let N=2^n, X_n=[N/2,N), and E_n(Δ)=#{v,v' in X_n:|g(v)−g(v')|≤Δ}. The old upper bound at Δ=0 is O(n N^(4/3)) and the exact energy conjecture remains linear.

**Theorem.** Uniformly for 0≤Δ≤2^(ceil(n/2)−1),

    E_n(Δ) = 2(1−ln2) N Δ + O(N^(4/3) (ln N)^(2/3)).

Thus the exact leading coefficient at every scale Δ≫N^(1/3)(ln N)^(2/3) up to the square-root scale is 2(1−ln2)=.61370563888..., matching the old measured ~.61−.63. At Δ=0 this improves the logarithmic factor in the collision upper bound, yielding Ω(X^(2/3)/(ln X)^(2/3)) distinct physical Hamilton counts up to X. The power2/3 itself has not increased; linear energy and positive density are open.

## 1. Average strip discrepancy uniformly under shifted rational slopes

Let h,h' range over integers P≤h,h'<2P. Fix arbitrary real a,a'∈[0,1] and α=(h+a)/(h'+a'). Let J≤2P. Uniformly over all contiguous subintervals of at most J integer indices and translations, the total (summed over h,h') discrepancy of the progression α j modulo1 is O(P² (ln(2P))²).

Proof: for any integer 1≤r≤P and 0<t≤1/2, the condition ||rα||≤t implies for some integer k∈[0,3r],

    |r h−k h' + r a−k a'| ≤ (2P+1)t.

For fixed k let d=gcd(r,k), including d=r at k=0. The integer form rh−kh' is divisible by d and has O(Pt/d+1) possible values in the displayed interval, whose CENTER is independent of h,h'. For each value its integer solutions in the P-square lie on one progression, with h' stride r/d; there are O(Pd/r+1)=O(Pd/r) possibilities. Hence the count for k is O(P²t/r+Pd/r). Sum k and use Σ_(0≤k≤3r)gcd(r,k)≤O(r τ(r)), where τ counts divisors (group by divisors). Thus

    #{h,h':||rα||≤t} = O(P² t+P τ(r)).

Integrate the tail of min(J,1/(2||rα||)) over its positive levels: its average over h,h' is O(log(2J)+(J/P)τ(r)). This includes exact resonances by taking the cap J. The elementary geometric sum bound for any contiguous subinterval of length at most J is min(J,1/(2||rα||)). Apply unnormalized Erdős–Turán with cutoff P. It bounds the discrepancy (uniform over interval and translation) by O(J/P+Σ_(r≤P) |sum exp(2πirαj)|/r). Averaging as above and using

    Σ_(r≤P) τ(r)/r ≤ (1+ln P)^2

proves the claimed total bound. The constant is independent of the two shifts, and the starting/ending points of the tested interval and its translation may vary with h,h'. This is the gain over the prior per-strip +1 term: it prices the average denominator only after counting the actual two-dimensional congruence.

## 2. Keep a small modular cylinder to reduce the perturbation

Take C=2^floor(n/2), P=2^(ceil(n/2)−1), so PC=N/2 and C is comparable to P. Write v=hC+l and c=C_m(l) its bit-reversed complemented suffix, a bijection on [0,C). The exact symmetric two-block law is

    g(v)=g(h)+h c+g(c)−1+[h odd][c odd].

For an auxiliary power-of-two M≤C (take M≥4 for sufficiently large n), partition c into residues i modulo M. For each i let a_i=1−the reversed low-log2(M)-bit fraction of i. The elementary binary-product approximation gives uniformly

    g(c)=a_i c + O(C/M+ln(2C)).

To see it directly, g(c)=1+c−(c mod2)−Q(c), and the usual bit formula Q(c)=c·reverse_fraction(c)+O(log(2+c)). Omitted low-bit fractional tail beyond log2 M changes the product by at most C/M. This is the sole low-block approximation; no random model for the remaining bits is assumed.

Define V(h,c)=(h+a_i)c+g(h)−1. For every v, |g(v)−V(h,c)|≤K_0(C/M+ln(2C)) for an absolute K_0. We can consequently sandwich the exact energy between energies of V at widths Δ±2K_0(C/M+ln(2C)); if the lower width is negative, the zero lower bound suffices.

## 3. Count every approximating strip

Fix the residues i,i' of c,c', and write c=i+Mj, c'=i'+Mj', 0≤j,j'<J=C/M. For width W≤P+O(C/M+ln C), divide the difference inequality by M(h'+a_i'). It has the form

    |α j+z−j'|≤t,  α=(h+a_i)/(h'+a_i'), t=W/[M(h'+a_i')].

The translation z is bounded by an absolute constant, because i,i'<M, g(h),g(h')=O(P), and h'≥P. For our eventual M≥4, t<1/2. Interior j for which the center αj+z is in [0,J−1] form a contiguous interval with number

    J min(1,1/α)+O(1).

At most O(1) additional j outside that interval can lie within t of either endpoint. For interior j the nearest integer is an allowed j' and at most one qualifies, exactly when ||αj+z||≤t. Hence the count is

    2 W C/(M² max(h+a_i,h'+a_i')) + O(1+discrepancy).

Apply step1 for each fixed residue pair, noting that translations and j intervals may depend on h,h'. Sum all M² residue pairs, all h,h'. Replacing max(h+a_i,h'+a_i') by max(h,h') costs O(W C) in the total sum. Finally

    Σ_(P≤h,h'<2P) 1/max(h,h') = 2P(1−ln2)+O(1).

This follows by summing over the larger h (or integrating the monotone harmonic sum). Therefore the approximating energy at width W equals

    4 P C W (1−ln2) + O(W C + P² M² ln²(2P)).

Sandwich the true energy using step2 and PC=N/2, P,C comparable to sqrt N. Choose M a power of2 nearest (C/(ln(2P))²)^(1/3), raising it to4 if necessary. Then

    E_n(Δ)=2(1−ln2)NΔ
             + O(N(C/M+ln C) + N M² ln² N + CΔ)
           =2(1−ln2)NΔ + O(N^(4/3)(ln N)^(2/3)).

For the possibly negative lower width, the nominal main term is already bounded by the stated error. For small n an enlarged absolute constant covers the finite exceptions. This proves the theorem. Cauchy-Schwarz gives |g(X_n)|≥(N/2)²/E_n(0), and since all these physical counts lie ≤N, choosing a dyadic N≤X proves the distinct-count bound.

## 4. Exact numerical controls

Generated g through 2^22 by the integer recurrence, histogrammed each full length-n bank, and counted near pairs by cumulative sums (no pair search approximation). Thirty exact comparisons at n=12,14,16,18,20,22 and widths 0, floor(N^(1/3)), floor(N^.4), floor(N^.45), floor(sqrt N) agree with former small-scale evidence. At n=22 the normalized ratios E_n(Δ)/(NΔ) at widths161,445,955,2048 are .6173065,.6142861,.6136988,.6138520. The exact zero-width energy is6,838,220. These finite controls are not used to justify the asymptotic. The method still stops at cube-root scale up to the logarithmic refinement; exact collisions require stronger micro/macro correlation control.

## Crosswalk
- [Section tournament / chip-firing (June1 S539)](https://github.com/eliottcassidy2000/math/commit/53a5268c6589f105c523e8479e3aad4d4f0014b6): switch vertex/cell choices to keep the target-visible local transport. Here low residues fix a fractional slope, and the actual arithmetic lattice of h,h' is the useful counting frame.
- [Desert localization (July5 S86)](https://github.com/eliottcassidy2000/math/commit/18012009f98f47e576352d4c9495a87a6c11e4dd): isolate thin coincidence loci instead of charging every denominator. The affine form rh−kh' bounds the exceptional pairs uniformly.
- [Bounded charge exact elimination (July20 S357)](https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983): replace a huge set of unknowns by the true joint invariant. Here gcd(r,k) and the fixed low-digit slope are the precise strip coordinates rather than independent random residuals.
- [Shannon exact moving-slot n^(2/3) threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798067542215109): marked correlation matters at a scaling threshold, though the laws differ; here averaging denominator resonances gives an actual scalar energy power bound and the extra logarithmic exponent.

Next: exploit the exact local self-energy below the new cube-root smoothed window, rather than eliminate it by the O(C/M) approximation. Full collision linearity remains open.
