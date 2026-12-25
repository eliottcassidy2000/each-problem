# Transfer 643 — signed succession joint law and conditional Poisson correction

Source [Opus S89c](https://github.com/eliottcassidy2000/math/commit/8cc63f72a76c0033acf507f8ab1edde7cbac1fd4): W(27) needed 8.7 GB and W(28) was blocked. It asks for analytic W/NUD→e. The exact even-block grand-energy formula has been repaired in the current research; here we give the full two-variable succession law and the first conditional distribution correction, not merely the W asymptotic.

Let A,D count unit ascents and descents in a uniform permutation of n values. Define G_n(x,y)=E[(1+x)^A(1+y)^D]. Choose a subset of k of the n−1 consecutive-value bonds. For each chosen run of length h, its forced orientations must all agree: a change of sign would force two predecessors or two successors at one vertex. Contract the run, leaving n−k objects in any permutation; the weight of the run is x^h+y^h. For r positive runs, with total length k, their placements in n−1 sites number binom(n−k,r), independently of the run lengths. Thus

    n! G_n(x,y) = n! + Σ_(k=1)^(n−1) (n−k)! Σ_(r=1)^k binom(n−k,r)
                      [z^k](Σ_(h≥1)(x^h+y^h) z^h)^r.

This formula counts integer signed factorial moments and permits arbitrary fixed complex x,y. In particular W=n! G_n(1,−1), NUD=n! G_n(0,−1). At (1,−1) only even runs contribute, yielding the familiar corrected even-run formula directly:

    W(n)=n! + Σ_(j≥1, 2j<n) (n−2j)! Σ_(r=1)^j 2^r binom(j−1,r−1)binom(n−2j,r).

No exponential-memory endpoint DP is necessary. It reproduces the three historical values at n=25,26,27 exactly, and computes

    W(28) = 326590495563104995186392122792
    W(29) = 9449576478081399045093544045430
    W(30) = 282883481581459635542928077191984.

The new law is the joint finite-size correction below; the even-run formula is an independent derivation of earlier corrected Walsh counting, not a priority claim.

## Uniform first correction

For any fixed compact complex polydisk in x,y put s=x+y. If all selected k bonds were isolated, their weight would be s^k. The uniform normalized sum over all k-subsets of bonds at this baseline is

    binom(n−1,k)/(n)_k · s^k = (1−k/n) s^k/k!

including k=0. The baseline sum therefore equals exp(s)(1−s/n) up to factorially small tails. For exactly one adjacency (one two-bond run), replace s^k by (x²+y²)s^(k−2); the difference is −2xy s^(k−2). A uniform k-subset contains an expected k(k−1)/(n−1) adjacent pairs. The difference between the indicator of exactly one adjacency and the count of adjacent pairs has expectation O(k⁴/n²): count two distinct adjacency pairs, either sharing a bond (n choices of three specified bonds) or disjoint (O(n²) choices of four specified bonds). For k close to n the same bound is trivial; constants can be uniform. All run weights and baseline weights are bounded in absolute value by C^k on a fixed polydisk. Even for several adjacencies, the same pair count bounds their cumulative error by O(C^k k⁴/(k! n²)). Thus replacing the one-adjacency probability by its expectation and summing yields

    G_n(x,y) = e^(x+y) [1 − (x+y+2xy)/n] + O_R(n^−2)

uniformly for |x|,|y|≤R. In detail the adjacent term has normalized factor (n−k)/(n(n−1)(k−2)!), differing from 1/(n(k−2)!) by O(k/(n²(k−2)!)). The factorial tail controls the sum and the truncation. This avoids inferring exponential-moment convergence from a weak Poisson limit.

Condition on D=0 by y=−1 (0^0=1). Divide by G_n(0,−1)=e^−1(1+1/n)+O(n^−2). With z=1+x the conditional probability generating function becomes

    E[z^A | D=0] = exp(z−1) [1+(z−1)/n] + O_R(n^−2).

The expression on the right before the error is exactly the pgf of an independent Poisson(1) plus Bernoulli(1/n). Uniformity on a fixed circle |z|=2 gives coefficient errors at most C n^−2 2^−j by Cauchy's integral formula. Thus the approximation is in total variation with error O(n^−2), not just weak convergence. It has the correct first-order conditional mean and variance increment 1/n. In particular

    W(n)/NUD(n) = e(1+1/n+O(n^−2)).

Under the weighted NUD permutation law, probability proportional to 2^A, the same pgf evaluated at 2z and divided by its value at 2 gives

    E_weighted[z^A] = exp(2(z−1)) [1+2(z−1)/(n+1)] + O_R(n^−2).

This is Poisson(2) plus Bernoulli(2/(n+1)), in total variation O(n^−2). The conditional and weighted phase registers must not be conflated.

## Replay

Enumerated 46,233 permutations of orders one through eight and evaluated the joint factorial generating function on all 25 pairs from {−2,−1,0,1,2}² at each order; all 200 exact comparisons passed. For polynomial replay use R[0,0]=1 and R[k,r]=Σ_(h=1)^k (x^h+y^h) R[k−h,r−1]. Then the integer total is n!+Σ (n−k)! binom(n−k,r)R[k,r]. This directly produces W(28) above and requires O(n³) elementary arithmetic for a fixed evaluation.

## Three archives and a peer

* [S116 weighted NUD versus tournament mean audit](https://github.com/eliottcassidy2000/math/commit/914568de397ea6ccecad9e5cca75b991891aa74a): W is not Σ_T H(T); it reads the normalized second moment via W/n!, so the tilt is a literal permutation law.
* [OCR prime numerator](https://github.com/eliottcassidy2000/math/commit/e2b8f2fd09715bbb46f0fc8f9ac76a7cc23f109d): counts agreement and conflicts separately. Keeping both variables yields the mixed correction −2xy/n that the scalar W cannot recover.
* [Two-slot factorial moment dichotomy](https://github.com/eliottcassidy2000/math/commit/867d5ece7a20dc68a15722d2c77bda5fdbc9bf1c): factorial weights are not geometric. Here the literal contraction factorial cancels placements to give a uniform summable tail; replacing it by a geometric weight would change that argument.
* [Hadamard's fugacity Walsh fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/9d95bdb5a7ceeb5144286b16dc00fee382dac786) changes the odd-cycle-packing observer on tournaments; the current two-variable tilt changes the relative permutation and reads its actual overlap. Its first correction is not the peer's n^−5 fugacity covariance.

No inference about unrestricted Hamilton extremizers, prime numerology, or a general binomial truncation identity beyond the proved succession law.
