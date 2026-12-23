# S99: exact conditional intercept law and sharp queue-word carry envelopes

**Proved in the critical parity ternary controller of S94/S99 §2.** This is not the cheaper mod-three controller of S99 §§4–5, and does not imply native Collatz convergence. [S99](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/README.md) identifies the 3k+1 pole/tree slots but warns that the terminal valuation contributes differently to the carry. [S94 exact conditional division law](https://github.com/eliottcassidy2000/each-problem/commit/4855ebe8da9b2a93ffd8a5a5363de0352d348eb8) and [S95 its all-odd-arity rate](https://github.com/eliottcassidy2000/each-problem/commit/f01109d2d30dcf079202ceae261ef06fa16d24f3) retain the geometric waits. Here fixed tree population and division clock give a precise bounded **intercept** envelope.

Fix a stopped full ternary queue word b=(b_1,...,b_N), N=3k+1, with k branching bits 1. Under the normalized Haar source the accelerated exponents are a_i=1+b_i+2G_i where G_i are iid geometric on nonnegative integers with law (3/4)4^{-g}, independent of b. For the induced affine map n↦Un+V,
[
U=3^N2^{-N-k-2J},\quad J=\sum_i G_i,
\qquad
V=\sum_{r=1}^N3^{r-1}2^{-r-c_r-2s_r},
]
where c_r and s_r sum b_i and G_i over the last r slots, respectively. Conditional on the fixed b and total J=j, the wait vector is uniform over all weak compositions of j into N parts. Thus
[
E[V\mid b,J=j]=\sum_{r=1}^N3^{r-1}2^{-r-c_r} f_{N,r}(j),
]
with f_{N,N}(j)=4^{-j} and, for r<N,
[
f_{N,r}(j)=\frac{\sum_{s=0}^j4^{-s}\binom{s+r-1}{r-1}\binom{j-s+N-r-1}{N-r-1}}{\binom{j+N-1}{N-1}}.
]
This is exact from the composition count: it preserves the chronological suffix branch register and does not replace the carry by the total clock.

## Pointwise optimal envelope

Write V_0(b) for the same intercept with all G_i=0, and W=3^{N-1}/2^{N+k}. For every valid stopped ternary queue and any p-adic valuation word with total j, the exact range extrema over all such words are
[
 V_{\min}=4^{-j}V_0(b_{\rm late}),\qquad
 V_{\max}=V_0(b_{\rm early})-(1-4^{-j})W,
]
where b_early=1^k0^{2k+1} and b_late=(100)^k0. 

Proof: all suffix wait sums lie between 0 and j. Concentrating j in the final slot makes every suffix wait equal j, minimizing V simultaneously; concentrating it in the first slot makes every proper suffix wait zero, maximizing V simultaneously. For the branches, validity is exactly 1+3B_i−i>0 for every i<N and equality zero at N, where B_i counts branch marks in the first i slots. Hence ceil(i/3)≤B_i≤min(i,k), with the lower and upper prefix envelopes simultaneously attained by b_late and b_early. The suffix count c_r=k−B_{N−r} is minimized at b_early and maximized at b_late. Every term of V is positive and decreases in c_r and s_r, so these joint extrema are attained, not just inequalities. The full suffix coefficient W is independent of b; this yields the formulas above. Every finite positive valuation word occurs on a nonempty odd 2-adic cylinder. The extrema refer to admissible word ensembles, not to selecting an arbitrary word for a particular fixed integer.

For U<1, the sharp common height tariff guaranteeing that **every** such affine word contracts its original source n is n>V_max/(1−U); similarly n<V_min/(1−U) implies none contracts. In the intermediate range the actual suffix order matters. U≥1 makes every positive source rise since V>0. This is an exact first-stop comparison conditional on word and clock, not a guarantee that a given positive trajectory eventually hits a good word.

The two order barriers are distinct: the tree shape controls suffix branch depletion, and concentrated residual waits control suffix division. This relates S90's named-forest root budget, [Shannon's S99 cheaper-controller intercept threshold](https://github.com/eliottcassidy2000/each-problem/commit/456b0411192d24875cca6ce9839b804dad34bc74), and [Littlewood's named inverse growth](https://github.com/eliottcassidy2000/each-problem/commit/c501691ab4476d5679e4f885c34e98fd56502684). The cheaper and critical controller models are deliberately not conflated.

Next: use the conditional intercept law to bound *joint* height-drop failure for the critical tree as N and starting n grow together; a bound on slope alone is not sufficient.
