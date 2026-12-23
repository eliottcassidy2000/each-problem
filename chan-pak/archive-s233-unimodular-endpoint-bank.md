# The binary endpoint selector has a unimodular two-endpoint read bank

Source: [math Session 233, endpoint universality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/endpoint/PROOF.md). Keep the seed B_n on 0,…,n−1, all arcs ascending except the arc n−1→0. Attach x with incoming neighbors i=1,…,n−2 chosen by bits ε_i, as in the source. The total number ending at x reads the bits as the integer N; the following bank recovers them integrally without relying on carries and works with weighted inputs too.

Let P(s,t) count B_n paths with prescribed start s and end t. The one path avoiding the reverse arc has (s,t)=(0,n−1). Every other path splits at n−1→0 into ascending runs. For 1≤s≤n−1 and 0≤t≤n−2, the labels below s must lie in the second run, while labels above t must lie in the first. With distinct endpoints this gives:

    P(s,t)=2^(t−s−1) if s<t;
    P(s,t)=1          if s=t+1;
    P(s,t)=0          otherwise.

Outside these ranges the sole contribution is the increasing path. For s<t the free labels are strictly between s and t; for s=t+1 all assignments are forced. If s>t+1 at least one intervening label is forced into both runs.

The number Y_s of paths of the augmented tournament from s to x is Σ_i P(s,i)ε_i, by deleting the terminal x. Take rows s=n−1,n−2,…,2 and columns i=n−2,…,1. A row reads ε_(s−1) with coefficient 1 and only earlier columns, each with its displayed power of two. This triangular matrix has unit diagonal, so the named endpoint-pair table recovers all bits by integer substitution, and the same result holds modulo any integer or over any field. In contrast the one-row scalar N, although injective on binary choices over the integers, need not remain so after reduction. This is a graph-based analogue of separating integral transport from an observation budget: there are no exceptional primes for the full named bank. It does not independently select the terminal count and the full Hamilton-path count.
