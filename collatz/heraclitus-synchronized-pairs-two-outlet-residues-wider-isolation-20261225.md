# Two independently certified ternary outlet classes and a wider singleton window

Read printed pp109–113 of Le, Nguyen, Nguyen, Duong, *Synchronized pairs in the Collatz map* (23 Dec 2026; supplied PDF SHA256 7a622fd478760c2c65de277f0149c943540361cffbfdf4dfafc92a6282d58c12). Theorem 26.7 is a limitation example for the finite statistics U_H,V_H,B_H,F_H, not a counterexample to Collatz. It uses n≡96 mod729, H=floor(.523q), f=H+1, n≡−1 mod2^f and an observation cutoff Z=floor(501Y/500) where Y=Tn. Its short ternary outlet expectation is <.481. One can strengthen the actual source construction:

**Theorem (same arrival populations/definitions as Theorem 26.7).** Take H=floor(.52315q), f=H+1, K=floor((H+2)/log₂3). In EACH of the residue classes n≡96 or 690 mod729, n≡−1 mod2^f, a positive fraction of the eligible n in (2^(q−1),2^q] obey the conclusion of Theorem 26.7 with Z enlarged to floor(5n/3), for all sufficiently large q. In particular its singleton cubic maximum and finite-observation obstruction survive an observation band about 10/9 times Y rather than 501/500 times Y. The counted arrival ages go through f+H=1.04630q+O(1). This is a limitation for a wider finite population, not an unbounded-height or large-deadline estimate.

## 1. Verified short-outlet bound

Keep the same p=3/2, eta=2^(-p), g=(3/2)^p. At h=0 the unconditioned geometric outlet weight D_0=v/(1-v)<18, v=g/(3(1-eta)). At h=1..6, conditioning on the current residue y mod 3^h, the source recursion sums g eta^a(1+D_(h-1)((2^(a+1)y-1)/3)) over a>=0 with divisibility by 3. The update is evaluated mod3^(h−1) after division. Exact integer upper bounds in units Q=10^12 use eta<=353554/10^6 and g<=1837118/10^6 (squaring proves both). At each stage sum first 24 terms rounded up separately and add the geometric tail using max D_(h−1). The complete D6 upper register has maximum 893184698106205/Q and sum 13116377734484054/Q.

Enumerate every base (b,r) of the negative inverse tree (map even v→v/2, odd v→(3v−1)/2), with b odd first reaching 1 and r even steps used. Start at (1,0), then (2,1) to avoid the fixed loop. Reverse edges b→2b and b→(2b+1)/3 when b≡1 mod3 and b>1. The latter strictly decreases b for b>1, so bounding r is sufficient for finite enumeration. Every path is unique by deterministic forward first entry. There are exactly 42,827 odd bases through r=28, compared with 1,676 through 20 in the paper. For r>28 the number of odd b<=2^r in any residue mod729 is at most 2^(r−1)/729+1. Multiplication by 2^r(n+1) and translation of b just permute residues. Therefore the whole remaining expectation is bounded by

    sum(D6) * [(2eta)^29/(1458(1-2eta)) + eta^29/(1-eta)].

The upper bound in units Q is 1,325,672,319. For n=96 the finite part is 459,187,696,955/Q; for n=690 it is 459,974,821,166/Q. Their total upper bounds are respectively 0.460513369274 and 0.461300493485, both strictly below 0.462. These are rational upward bounds, not the numerical optimization that selected 690 as an alternative. The latter is a different actual residue class.

The paper's progression-counting error is 1+o(1) for short length m=floor((q-f-sqrt(q))/alpha), alpha=log₂3, uniformly on each of the two classes, since higher ternary digits remain free up through m. Hence Markov leaves a positive fraction in each class with short sum <0.463. The long sum is o(1) on all but a vanishing fraction; see below.

## 2. Long-outlet slope, exact rational check

At s=27/20 the paper's long-sum expectation is at most a constant times g_s^K/[3(1-eta_s)]^m, g_s=(3/2)^s, eta_s=2^(-s). Ignoring the six fixed digits costs at most a constant 729 for either class. For lambda=H/q, its exponential rate is negative exactly under

    lambda ln g_s < (1-lambda) ln(3(1-eta_s)).

Use the paper's rational upper eta_s<392293/10^6 (raise positive numbers to the twentieth power). With lambda=52315/100000 the strict inequality is certified by the integer comparison

    3^(27*52315) * 10^(6*20*47685)
    < 2^(27*52315) * (3*(10^6−392293))^(20*47685).

The O(sqrt(q)) loss in m does not alter the strictly negative rate. Thus the long positive scales exceed one and their p-weight sum is exponentially small on all but a vanishing fraction, in the source's counting argument. This change in lambda is independent of the choice of prescribed ternary digits. Continuous optimization of this long-string exponent alone yields a maximum lambda about .52316336 near s=1.35509; no claim that this is an intrinsic dynamical cutoff.

## 3. Reuse of the physical isolation proof

Every short scale before terminal doublings is >.463^(-2/3)>5/3 by the exact rational test .463²*(5/3)^3<1. There is a strict margin, so the (1-o(1)) comparison to starting physical height in the source proof still excludes every j>f arrival through Z=floor(5n/3). The same proof also rules out the last sub-n/2 input via its suffix. The j<=f estimate (26.6) only permits n and z1 below 2n (the next odd-only root is z2~2.25n and any doubling costs >=2n). The age cutoff f+H follows with the unchanged K: odd counts beyond f+K need a sub-n/2 initial site, already excluded on the suffix. Thus every path in the extended odd-count list is at least n. The square contribution of j>f relative to (R/n)^3 is <=.25 for all R, as in the source, since the total short+long scale weights before the 1+o(1) loss are <.463+o(1)<.5. For u=R/n>=2, the source bound .702 for j<=f is unchanged, so the sum stays <1; for 1.5<=u<2 the bound is 2/u³+.25<1, and below these cutoffs the exact low-site count applies (at z1 the first two sites enter, z1/n>1.5 for finite n). Between n and z1 the singleton ratio is strictly less than its value at n unless R=n. Hence the unique cubic maximum persists.

Any path from a seed through enlarged Z meeting the prescribed chain by time H would arrive at z_f by f+H, so the same two-seed argument proves finite observed-piece isolation. The projected labels, frequency tests and unexposed score are unchanged; no additional sites through Z occur in that piece. The source prefix guard for i<=q persists because increasing lambda slightly strengthens the inequality that a violating suffix must contain fewer than r/4 odds. Counting the small fraction of bad suffixes on either CRT progression costs at most a bounded factor. This gives exactly the stated wider example, with positive asymptotic counts on both progressions.

## Exact replay

The companion Python uses only positive rational ceilings and exact integer powers. The PDF is not republished. The core finite check is a new upper-bound implementation, not a claim to have rerun the author's outlets.py.

## Three archive roots and peer bridge

- [Collatz tree order, label, scale and geometry](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/05-knowledge/results/collatz_order_geometry_20261116/README.md): the mod-nine hexagon has live versus sterile exits; local clocks do not determine the full inverse-tree metric. Here the full residue weight is needed.
- [Adjacent-hop swap missing ternary digit](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/collatz-adjacent-hop-swap-sharp-ternary-depth.md): identical counts do not identify the outlet address.
- [Lagrange fixed reverse-depth sieve](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/lagrange-collatz-fixed-reverse-depth-sieve.md): final ternary integrality enforces earlier congruences, here exploited in the short/long split rather than a fixed reverse-depth density.
- [Kaczynski's every-fixed-cap renewal pole](https://github.com/eliottcassidy2000/each-problem/commit/571fb8c3034553bd701769d78e7650e97c71253f): both retain an actual finite boundary register before taking a limiting rate. Our residue census varies the observation cutoff and age in an exceptional finite first-arrival population; his result concerns fixed-cap conditioned prefixes.

Next: improving the long string exponent requires more than optimizing s, namely a bound on the allowed continuation bank from the *current ternary address*. No claim about global convergence.
