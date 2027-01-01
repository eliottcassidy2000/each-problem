# Exact geometric product for Haar alternating torsion, odd versus even

2027-01-01. Finite-size Haar matrix identity and conditional Selmer-moment criterion. This is not a proof of the all-curves average-rank conjecture.

Context: [Weil's parity-sensitive contraction](https://github.com/eliottcassidy2000/each-problem/commit/7f1131e15c07bd75620280d629e9cb712f12d95c), [Shannon's persistent dimension gap](https://github.com/eliottcassidy2000/each-problem/commit/4cdfd6ed963343a3bf157f7b0196f34ef52337a6), [Shannon's arithmetic cardinality countermodel](https://github.com/eliottcassidy2000/each-problem/commit/ef8513390f862ea5113f93892d78108985824b40), and [Cauchy's sparse binomial moment threshold](https://github.com/eliottcassidy2000/each-problem/commit/07b2804fe0b1d274070dc7ff55e91f3ba5a22f3f). The [BKLPR model](https://arxiv.org/abs/1304.3971) motivates the alternating-matrix carrier and its alternating-paired torsion law; the following is a direct finite-size scalar computation, not an assertion that the full distribution or the scalar identity is new to the literature.

## The exact law

Let A be an n by n alternating matrix over Z_p whose independent upper triangular entries are Haar, with zero diagonal also for p=2. Put n=2k+epsilon, epsilon in {0,1}, and T=(coker A)_tors. Almost surely the rational rank is n-epsilon by a nonzero Pfaffian polynomial. In the alternating Smith form the finite nonzero invariant factors occur in pairs. Define H=(log_p |T|)/2. Then

    E[z^H] = product_{j=1}^k (1-p^(-(2j-1+2epsilon))) /
                               (1-z p^(-(2j-1+2epsilon))).

Equivalently H is distributed as the sum of k independent geometric random variables G_j on {0,1,...} with P(G_j>=h)=p^(-(2j-1+2epsilon)h). This is equality in law of the scalar *total torsion length*, not an independence assertion about the actual Smith exponents.

In the even case the rates are p^-1, p^-3,...,p^-(2k-1); in the odd case p^-3,p^-5,...,p^-(2k+1). The odd sector loses exactly the first even-sector factor and gains the last one at corresponding k.

## Derivation

Conditional on reduction mod p having radical dimension d, split off the invertible alternating block by a unimodular congruence. Its Schur complement is divisible by p. After division by p it is an independent Haar alternating matrix of size d, because the higher digits of its independent alternating entries remain uniform given the other blocks and the mod-p reduction. Thus H_n = (d-epsilon)/2 + H_d in conditional law.

For d of the correct parity, the exact transition probability is
    P(n,d) = [n choose d]_p * N(n-d)/p^(n(n-1)/2),
where N(2l)=p^(2l(2l-1)/2) product_{i=1}^l (1-p^(-(2i-1))) is the number of nondegenerate alternating forms (one GL/Sp orbit). This includes the diagonal P(n,n)=p^(-binom(n,2)). The recursion determines the ordinary probability generating functions uniquely by induction, from n=0,1: the coefficient of F_n on its right is P(n,n)z^k, less than 1 on 0<=z<1 for n>=2.

Write t=p^-1, Q=t^2, a=t^(1+2epsilon), and (u;Q)_j=product_{i=0}^{j-1}(1-u Q^i). The claimed function is
    F_{2k+epsilon}(z)=(a;Q)_k/(za;Q)_k.
Using the radical count, put d=2j+epsilon and cancel odd factors from the product. Specifically (t;t)_d=(t;t)_epsilon (Q;Q)_j (a;Q)_j, and
    P(n,d)= t^binom(d,2) (t;t)_n /
            ((t;t)_d (Q;Q)_(k-j)).
Then division of the proposed recursion by F_n gives the polynomial identity, with x=za,
    sum_{j=0}^k [k choose j]_Q x^j Q^(j(j-1)) (x Q^j;Q)_(k-j)=1.

For coefficient x^l, apply finite q-binomial expansion to the last product and use
    [k choose j]_Q [k-j choose l-j]_Q = [k choose l]_Q [l choose j]_Q.
The exponent of Q simplifies to binom(l,2)+binom(j,2). Thus the coefficient equals
    (-1)^l [k choose l]_Q Q^binom(l,2)
       * sum_{j=0}^l (-1)^j Q^binom(j,2) [l choose j]_Q.
The final sum is (1;Q)_l, zero for l>=1 and one for l=0. This proves the product law on the probability-generating interval, hence equality of distributions. It also yields its exact convergence region and all scalar moments by geometric series. No asymptotic matrix-size limit was used.

## Sharp size-moment boundary

For a nontrivial sector (k>=1), E|T|^s is finite iff 2s<1+2epsilon for s>=0, and equal to the above product evaluated at z=p^(2s). In particular:

* even: sharp threshold s=1/2;
* odd: sharp threshold s=3/2.

Below the respective threshold the product is uniformly bounded over all n of that parity because the factors approach one with a geometrically summable error. At and above it, already n=2 or 3, respectively, has infinite moment. This strengthens precision-wise mean corank contraction to the exact total torsion tariff. It contrasts with Cauchy's sparse binomial threshold 1/4 for paired torsion size across varying petal depth. The models need not have the same weighted tails.

Further, E[log_p |T|]=2 sum_{j=1}^k 1/(p^(2j-1+2epsilon)-1), uniformly finite, and the parity-shifted variance follows from the independent-geometric sum law. This is the sum over all positive precision levels of the expected excess Smith dimensions.

## An arithmetic target weaker than a first cardinality moment

For the abstract Haar model, let C=coker A and C_h=C/p^h C. For real 0<s<1/2, |C_h|^s <= p^(s epsilon h)|T|^s, so E|C_h|^s <= C_(p,s) p^(s h), uniformly in h and in n, even with mixtures of odd and even sizes. This resolves the model side of Euler's subquadratic-cardinality question without relying on a finite first torsion moment (the even sector never has one).

For actual height-ordered elliptic curves, Kummer gives |Sel_(p^h)(E)|>=p^(h R). Thus the following is sufficient: for some fixed p, s>0, a<2, and unbounded sequence of h, suppose
    limsup_{height X->infinity} E_X |Sel_(p^h)(E)|^s <= C p^(s a h).
Then density of R>=2 is at most C p^(-s(2-a)h), hence tends to zero. Unconditional bounded first-level Selmer mean for p=2 or 5, or a separate such bound for the actual family, implies rank uniform integrability; combined with balanced rank parity this yields average rank 1/2. Alternatively use rank-zero density 1/2. The model supplies a=1 for every s in (0,1/2), but this is not an arithmetic estimate. The [October 6 fixed-twist preprint](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-mean-analytic-rank-of-quadratic-twists-of-elliptic-curves-October-6-2026/build/sections/introduction.tex) concerns a different height population; its stated fixed-base conclusions do not supply the all-curve premise. No claim about pointwise Euler prime exits follows.

## Exact replay

For p=2,3,5,7,11, n=0..24, and z in {0,1/7,1/2,1,5/4,3/2}, evaluated transition counts, exact rational products, and both sides of the scalar recursion. All 750 parameter comparisons matched, involving 5,070 summand evaluations. Row masses matched the full alternating matrix count at all 125 p,n pairs. Replay uses arbitrary-size integer rational arithmetic; the proof is the formal coefficient cancellation above.
