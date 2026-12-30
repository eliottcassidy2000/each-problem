# Exact dimension and physical endpoint-fibre budget for the reverse first-crossing law

**Proved for the normalized reverse-first-crossing IFS and its marked physical shell, not ordinary Collatz convergence.** This sharpens the [singular IFS entropy upper bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/9c0d310cbd88ac071cf41b7b4ba4fc527e7ab050), [finite typical residue bank](https://github.com/eliottcassidy2000/each-problem/commit/678baad91c330e97a63f0448e2849a5636e5271c), and [actual marked shell transport](https://github.com/eliottcassidy2000/each-problem/commit/0a21ed7a555a7fc2e179b518b900d81c1d224a32). The decisive additional mark is the **normalized real affine carry**, which has a uniformly bounded positive moment and prevents exponential loss of word information.

## 1. Negative real drift and bounded normalized carry

Let W be the source's reverse prefix-free first-crossing words (proper debt <=0, terminal debt 1,2,3). Each has odd depth m, total halving count K and probability p_w=2^(-K)/q. Use the corresponding forward affine map
    phi_w(x)=(3^m x+B)/2^K = (x+U)/V,
    U=B/3^m, V=2^K/3^m.
The source establishes E exp(c m)<infinity and exact bounds on q, A=sum m 2^(-K), D=sum terminal-debt 2^(-K). Therefore mu=E m=A/q, kappa=E K=(7A-D)/(4q), H=word entropy=log q+kappa log2, all finite. The rigorous source bounds give kappa/mu<1.571<log_2 3, so
    E log V=kappa log2-mu log3<0.
Using mu>3.5 and log2<.6932, log3>1.0986 gives E log V<-.03 (the log bounds follow from the usual atanh series). In particular typical forward words expand real height, despite contracting ternary addresses.

The normalized carry of one block satisfies U=sum_{i=1}^m 2^(k_1+...+k_(i-1))/3^i <=2^K. For r independently chosen words in chronological forward order the composed map has normalized carry
    U_[r]=U_1+V_1 U_2+...+(V_1 ... V_(r-1)) U_r.
For a sufficiently small alpha>0, E[V^alpha]<1 by negative logarithmic drift and exponential integrability. Also E U^alpha<infinity since K<=7m/4. By subadditivity (0<alpha<=1) and independence,
    E U_[r]^alpha <= E U^alpha / (1-E V^alpha), uniformly for all r.

Here even an explicit albeit small alpha works: alpha=10^-7. The source's stopped tilt gives E(1.017)^m <= (25/26)/q<1.2. We have |log V|<1.1m, log(1.017)>.016 and m² exp(-.008m)<=62500. A Taylor remainder estimate gives
    E V^alpha <= 1-.03 alpha + alpha² (1.1²)(75000)/2 <=1-2.5*10^-9.
We used E[m² exp(1.1alpha m)]<=62500 E exp(.016m)<75000. Similarly E U^alpha<=1.2. Thus E U_[r]^alpha<5*10^8. The enormous constant is not needed for asymptotic dimension, but the bound is explicit.

## 2. Exact clock-fibre count

At fixed total (m,K), distinct legal lists of r W blocks have distinct integer carries B. To prove this, distinct lists have distinct concatenated words: reverse the concatenation and parse W, which is prefix-free in reverse time. A complete forward accelerated word specifies a length-K shortcut parity word, hence one residue class modulo 2^K. Its numerator congruence is 3^m x+B=0 mod 2^K; equal m,K,B forces the same parity residue, so the words are identical. This argument does NOT require W to be prefix-free in forward time.

For arbitrary starting unit x, the composed landing y modulo 3^m is 2^-K B. For any fixed residue of y and fixed (m,K), there are at most floor(L)+1 compatible words with U_[r]<=L: the carry B is confined to [0,L 3^m], and its residue mod3^m is fixed. At shorter observation depth n<m, this maximum increases by at most 3^(m-n). At depth n>=m it does not increase, even if x varies arbitrarily. The same bound applies to the number of actual source/clock pairs landing at a single actual integer endpoint, because an affine word with a fixed landing determines at most one source.

This supplies an endpoint-level information budget, not just a likelihood ratio between starting clocks.

## 3. Exact dimension, not only an upper bound

Let nu be the stationary unit law of the normalized IFS, and n_r=floor(r mu). Start independently from nu and apply r independently sampled maps, so the landing has law nu. For any fixed small delta>0, Chernoff bounds (finite exponential word lengths) and the carry moment prove that the following good list conditions fail with probability O(exp(-c_delta r)):
    |m-r mu|<=delta r, |K-r kappa|<=delta r,
    U_[r]<=3^(delta r).
On good lists, every list has probability at most exp(-r(H-delta log2)) and at least exp(-r(H+delta log2)). The total clock pairs (m,K) number O(r²). By the exact fibre bound, for any residue mod3^n_r at most O(r²) 3^(2 delta r+O(1)) good lists can possibly land there, uniformly in starting x. Thus the good submeasure of any such residue is at most
    exp(-r[H-delta log2-2delta log3-o(1)]).
Also the number of good lists is at most exp(r(H+delta log2)); each has image covered by at most 3^(delta r+O(1)) residues at depth n_r. Hence the good submeasure is supported on at most exp(r[H+delta log2+delta log3+o(1)]) residues.

Fix epsilon>0 and choose delta small. For the lower local-information bound, any residue of mass >2exp(-r(H-epsilon)) has at least half its mass in the bad submeasure; summing those atoms gives probability O(exp(-c_delta r)). For the upper bound, the probability of landing in a residue of mass <exp(-r(H+epsilon)) is at most the bad mass plus the size of the good bank times this threshold, again exponentially small. Both exceptional probabilities are summable. Borel-Cantelli yields for nu-almost every y
    -log nu(y+3^n_r Z3)/n_r -> H/mu.
Since successive n_r differ by a bounded amount, monotonicity of cylinder masses interpolates to every integer n. Thus the stationary law is **exact dimensional**:
    dim_H(nu) = H/(mu log3)
              = [q log q+(7A-D)log2/4]/[A log3]
              approximately 0.93663486.
This is equality, not the former upper bound alone. The usual identification of the almost-sure cylinder exponent with measure Hausdorff dimension follows directly by covering with ternary cylinders: the upper direction uses the large-mass cylinders, and the lower direction restricts to a positive-mass set with the uniform small-mass bound at every sufficiently fine scale. No uniqueness of infinite coding or open-set condition has been assumed. Finite collisions may occur, but the carry budget proves there is no exponential entropy loss.

## 4. Transfer to the actual marked height shell

The peer's physical shell theorem samples marked (x,K) pairs at fixed r and K<=M=(15/16)log2 X. Its word law differs from the corresponding iid capped law by O(X^-1/16), and cap failure under iid is exponentially small in r. Here r=Theta(log X). For any fixed delta>0, the carry bound shows that only an O(X^-c) fraction of eligible marked pairs have U_[r]>X^delta, for c>0 (possibly very small). For all the remaining pairs, a specific physical endpoint y has at most
    O((log X)^2 (X^delta+1))
preimages as marked pairs, summing the fibre bound over m,K<=M. At a fixed clock the loss is only X^delta+1. This is independent of whether the roots converge; the only input is membership in the stated marked ensemble. Consequently for any delta>0 the overwhelming good part of the shell has at least |shell|/(O((log X)^2 X^delta)) distinct actual endpoints. A selector occupying a nonvanishing fraction of that shell inherits this bound after removing the same exceptional tail; a selector concentrated entirely on discarded events need not.

There is an exact exponent balance explaining why the singular bank does not by itself force abundant physical meetings. On typical lists the real landing is y=(3^m/2^K)(x+U_[r]) with m≈r mu, K≈r kappa, and the sparse bank has exp(rH+o(r)) residues at ternary depth m≈r mu. Each such residue has O(X*2^-K) physical slots in the landing interval. Multiplying, the information-scale capacity is
    X exp(r(H-kappa log2)+o(r)) = X q^r exp(o(r)),
exactly the marked population exponent, not an exponential deficit. The fibre estimate makes this balance genuine up to subexponential factors on the good bank. One cannot solve the first-birth selection problem by claiming that typical modular compression necessarily collapses exponentially many physical roots into the same endpoint. A proof must exploit the **semantic birth selection or non-typical arithmetic collisions**; neither its coverage nor its likelihood ratio is proved here.

Three archive lenses: [the quantitative carry allowance on growing checkpoint charts](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange-collatz-same-chart-clock-multiplicity-excursions-20261225.md) separates height and clock multiplicity; [bounded multiplicity moment marks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-cycle-172-bounded-multiplicity-moment-marks.md) motivates turning a bounded fibre into an entropy loss; [Zeckendorf count-weighted carry-gap compression](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hadamard-zeckendorf-carry-gap-sharp-compression-law.md) separates count-weighted marks from the physical phase law. The present proof applies to the actual reverse-crossing ensemble, not ordinary paid-return records, and the full Collatz question remains open.
