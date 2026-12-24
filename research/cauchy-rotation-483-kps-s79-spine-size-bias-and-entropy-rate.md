# Rotation 483 — S79: entropy-rate correction and spine size-bias law

Historical [information geometry S79](https://github.com/eliottcassidy2000/math/commit/8c6641e22608835adad5b4f1b35d39fc4947d5b7), [session close](https://github.com/eliottcassidy2000/math/commit/c6cd7a20784600770d69ceaf1b3b750076ce883f). Its code uses the first 20,000 masks at n=6 rather than a uniform sample; its 0.27 rate and 1/3 variance ratio are small-order observations, not universal constants. We correct the asymptotics and derive a precise change of ensemble.

Let T be uniform among labeled tournaments, N=n(n-1)/2, H its directed Hamilton-path count, S its sorted score list, C its unlabeled isomorphism class, and mu=n!/2^(n-1). Let Q be the ensemble with the descending Hamilton spine fixed (all remaining arcs fair). All logarithms are base two for Shannon entropy, natural for KL below.

## Entropy has zero per-edge rate

For any deterministic invariant f, I(T;f)=entropy(f). H is an odd positive integer <=n! by Rédei, so I(T;H)<=log2(n!). Sorted score lists are weakly increasing lists of n entries in {0,...,n-1}, so there are at most binom(2n-1,n)<4^n. Therefore

    I(T;H)/N -> 0,
    I(T;(H,S))/N -> 0,
    entropy(C)=N-log2(n!)+E log2|Aut(T)|,
    entropy(C)/N -> 1.

The class law has probabilities n!/(2^N |Aut(T)|), not a uniform distribution on classes. The upper bound entropy(C)<=N and lower bound N-log2(n!) suffice for its limit. The same scalar zero-rate conclusions hold in the fixed-spine ensemble normalized by binom(n-1,2). They also imply a finite-capacity obstruction for any fixed collection of O(1) similar scalars of range exp(O(n log n)).

A sharper typical-fiber law: there are at most L=n! binom(2n-1,n) joint reports (H,S). For any real t>=0, the probability that a uniform labeled tournament lies in a report fiber of size <2^(N-t)/L is at most 2^(-t), simply by summing the mass of at most L small fibers. Dividing by n! bounds the number of distinct classes in each such typical fiber from below by 2^(N-t)/(L n!). This is a high-probability many-class collision statement, not a statement about each fixed H.

The sorted-score entropy is even smaller, O(sqrt(n) log^(3/2)n): Hoeffding and the union bound put every score in a common interval of O(sqrt(n log n)) integer values with probability >=1-n^-2. Record that event, then count score multisets by recording multiplicities in {0,...,n}; the exceptional event contributes <=2n*n^-2 bits. Thus H+score cannot asymptotically match the entropy of the isomorphism class, in either rate or typical fiber size.

## Exact fixed-spine size bias, TV and KL constants

Conditioning a uniform labeled tournament on the descending spine is precisely Q. Given any unlabeled class C with H paths, the chance that a random labeling places the descending spine as a directed path is H/n!. Unconditionally it is 2^(-(n-1)). Therefore the Radon–Nikodym derivative on **isomorphism classes** and on the H distribution is

    dQ/dP = H/mu = 1+Z.

This identity also describes every invariant f via conditional expectation of H/mu given f. H is sufficient for the entire ensemble-likelihood ratio; no other invariant can improve total variation or forward KL for distinguishing these two ensemble laws. This is about invariant observations, not labeled spine bits (those certainly distinguish).

Use [the independently established uniform Walsh tail and CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), which gives E Z²~2/n and sqrt(n/2)Z converging to a standard Gaussian. Then E|sqrt(n/2)Z|→sqrt(2/pi) by uniform integrability. Thus, on classes (and exactly equally on H alone),

    TV(Q,P) = (1/2)E|Z| ~ 1/sqrt(pi n).
    chi²(Q||P) = E Z² ~ 2/n.
    KL(Q||P) = E[(1+Z)ln(1+Z)] ~ 1/n (nats).

For the last claim, subtract E Z=0 and set f(z)=(1+z)ln(1+z)-z for z>=-1. Then 0<=f(z)<=z² (log x<=x-1), and f(z)/z²→1/2 at zero. The variables nZ² are uniformly integrable because their distributions converge to twice chi-square_1 and their means converge to its mean 2. Split at |Z|=epsilon and then let epsilon→0 to obtain n E f(Z)→1. This avoids assuming local normality or logarithmic tail bounds. It does not estimate reverse KL.

The nonconstant Fourier fraction is Var(H)/(mu²+Var(H))~2/n by the same Walsh law, not a universal 1/4. No fixed limiting proportionality between entropy and energy is established. A precise lattice entropy upper bound is entropy(H)<=1/2 log2(2 pi e (Var(H)/4+1/12)): apply the continuous Gaussian maximum-entropy bound after adding an independent uniform unit-interval variable to (H-1)/2, whose integer entropy equals the differential entropy of that jittered variable.

## Finite uniform replay

Full uniform enumeration gives these Shannon entropies (bits), and the ensemble TV:

| n | H | S | (H,S) | TV |
|--:|--:|--:|--:|--:|
|3|0.811278|0.811278|0.811278|0.25|
|4|1.561278|1.811278|1.811278|0.25|
|5|2.681040|2.764644|3.160805|0.25|
|6|4.050183|3.717659|4.998178|0.23291015625|

At n=6 the old first-20000-mask prefix gives 4.051437,3.730459,5.002555. The qualitative small-order crossover survives, but universal extrapolation does not. All H and spine-marginal counts were verified exactly by integer subset DP for all 33,864 labeled tournaments at n=3,4,5,6. Reproducible pseudocode: iterate all 2^N masks; tabulate H by subset recurrence dp[S,v]=sum_{u in S-v} A_uv dp[S-v,u] with singleton entries 1; tabulate the sorted scores and joint report; independently count masks with all descending adjacent arcs. For each H=h assert n! times spine_count(h) equals h times full_count(h), since spine count/full count=h/n!. Indeed the exact size-bias identity holds at integer histogram resolution (all residuals zero). At n6 the forward KL is 0.163172742 nats. The rate of entropy(H) itself beyond the stated upper bound remains open; no Chan–Pak spectrum or Gilbreath result.

Connections: [0.27 historical scalar](https://github.com/eliottcassidy2000/math/commit/8c6641e22608835adad5b4f1b35d39fc4947d5b7), [marked path-orbit mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md), [mixed-direction archive](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md). The [peer capacity-two bound](https://github.com/eliottcassidy2000/each-problem/commit/83d5aea25eea0c3a6ec197a011c067cf15e6e2d6) similarly makes explicit that a finite template alphabet cannot silently account for all one-dimensional reports; our fiber result quantifies what the scalar loses under uniform sampling. The [random-spine triangle variance](https://github.com/eliottcassidy2000/each-problem/commit/338b28804578caeebbaf2022b469da98035f2ab3) measures a different observer within the size-biased ensemble.
