# Kac return receipts sharpen the stationary finite-memory obstruction to inverse quadratic

24 Dec 2026. Extends [Heraclitus first-repeat finite-memory obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4b5ad301f2a4a2c96ff024a49aace5d8f2edfa3b), [Lagrange's pooled-return nonstationary bound](https://github.com/eliottcassidy2000/math/commit/1597070ce521aa81755188554b90fa9bdcef5a16), and [Parmenides's stationary anchored inverse-cubic bound](https://github.com/eliottcassidy2000/each-problem/commit/ece90f6e45ed6552c9ab587178db4910251cc15f). Stationarity permits a different stopping rule: use the FIRST RETURN TO THE INITIAL STATE, not the first repeat anywhere. Its expected duration and total gap sum obey Kac's cycle identity. This avoids both an unknown first-repeat location and weighting over pairs of locations.

## Theorem

Suppose a stationary nonnegative integer output process with finite mean μ has a time-homogeneous T-state hidden Markov presentation (joint transition and emitted value). For any integer m>=2, H>=1, K>=0, among the first mH outputs the probability of m successive equally long blocks with equal sum, **starting at the first output**, is at least
```
(1 − T/(H+1) − Tμ/(K+1))_+^m / [H(K+1)]^(m−1).
```
In particular for m=2, H=2T, K=floor(6Tμ), within the first 4T outputs this is
```
>= 1/[18 T (1+floor(6Tμ))].
```
For bounded mean this gives Ω(T^(-2)) total-variation separation from an additive-square-free process on that window, in contrast to the prior inverse-cubic estimate. If μ=0 every output is zero and a square occurs immediately. No assumption of bounded alphabet, reversible chain, irreducibility, or aperiodicity is made.

## Proof of return receipt means

If visible initialization alone is stationary, first stationarize the hidden initialization by the same finite-simplex averaging as Parmenides: the average of shifted hidden distributions has a convergent subsequence with invariant limit, and every fixed emitted-word law remains the original stationary law by linearity. It therefore suffices to suppose the hidden chain itself starts in stationarity.

Condition on recurrent communicating class C (the stationary transient mass is zero). Its stationary law is π_C, its stationary mean emitted reward μ_C, and its class size t_C. For a state a in C let τ be the first strictly positive return time to a and S the sum of the τ nonnegative emitted gaps. Finite irreducibility implies τ has finite expectation: from every state there is a positive probability of reaching a within a fixed number of transitions; the finite minimum is positive, giving a geometric tail. Define m_i=E_a[∑_(j=0)^(τ−1) 1[Z_j=i]], the expected occupation before return. Since the cycle starts and finishes at a, the expected arrival counts at times 1..τ equal its departure counts at 0..τ−1; hence mP=m. Also m_a=1 by definition of first return. Uniqueness of stationary probability in the class gives m_i=π_C(i)/π_C(a). Thus
```
E_a τ = 1/π_C(a),
E_a S = μ_C/π_C(a).
```
For rewards use conditioning at each departure: 1[j<τ] is measurable before the transition, the conditional emitted mean depends only on the current state, and nonnegativity permits sum/integral interchange. The invariant mean is finite, so all recurrent-state reward means are finite.

Let w_C be the original stationary mass of class C. Averaging over the actual initial distribution yields
```
E τ = ∑_C w_C t_C <= T,
E S = ∑_C w_C t_C μ_C <= T μ.
```
This is the only new probability input, proved above by occupation accounting rather than assumed from a mixing time.

## Collision at the same first return signature

For each starting state a define q_a(l,s)=P_a(τ=l,S=s). By time-homogeneity and the strong Markov property at the first return, successive returns to a have iid (duration,sum) signatures conditional on a. The truncated mass with 1<=l<=H and 0<=s<=K, averaged over stationarity, is at least p=(1−T/(H+1)−Tμ/(K+1))_+ by Markov and integer thresholds. The probability that the first m return blocks all have the same retained signature is exactly
```
Σ_a π(a) Σ_(l<=H,s<=K) q_a(l,s)^m
 >= p^m/[H(K+1)]^(m−1)
```
by Jensen with nonnegative weights π(a) summing to one at each (l,s). Distinct (a,l,s) alternatives are disjoint since the first return has unique duration and sum. All m blocks are adjacent and fit inside mH; this yields the theorem. With H=2T and K=floor6Tμ, the two Markov tail terms are <1/2 and <=1/6 respectively, hence p>=1/3 and the displayed bound. QED.

The bound concerns the visible ranked-gap process: a positive probability event forbidden under the genuine additive-square-free optimizer gives the same lower bound on TV. It does not rule out infinite-memory approximants, nonstationary hidden models (use Lagrange's different theorem), or settle actual signed power-error limits of Erdős #142.

## Three old mechanisms, new stopping register

- [Plasma sparse-value injection](https://github.com/eliottcassidy2000/each-problem/commit/a9d83ce01433047ea1e55e9fee83b50c2fd1ae05) partitions at a first entrance with exact post-entrance reward. Here the return uses a hidden state, and the reward mean is Kac's occupation measure rather than a height record.
- [S20bc ternary histogram dimensions](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63) thins by the dimension of the observer, not by entire word size; here transferred from a long word to the two coordinates (duration,sum).
- [Alternating-root log and backward source classification](https://github.com/eliottcassidy2000/absolute-shtuka/commit/0866263829c10b0a9bd5fa2faea6133ea7e775cf) distinguishes a named invariant set from its scalar count. Here stationary recurrent classes retain their separate reward means, preventing a hidden reducibility assumption.
- [Lagrange's exact finite-word rank](https://github.com/eliottcassidy2000/math/commit/2d06b2cb225d0fb7b81462c347c9538fa230b982) concerns static independent views, while the repeated signature here is a recurrent conditional independence resource. No implication between the mathematical conjectures follows.
