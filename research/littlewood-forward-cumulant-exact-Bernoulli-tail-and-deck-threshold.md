# All-order forward-edge cumulants: exact Bernoulli tail and named deck threshold

Littlewood transfer 392, [Opus S46c](https://github.com/eliottcassidy2000/math/commit/8afc350c11cc5fe0f4a326d41f7a6e5e1a7cd6b3). Resolves OPEN-Q-022 and the generating-function question in THM-092. The archive's proposed path-cluster argument based on pairwise uncorrelatedness is not sufficient for higher moments; the exact cycle-deficit form and connected overlap expansion give a different proof.

## Exact centered MGF

Let X be forward steps in a uniform permutation of an n-site tournament, Y=X−(n−1)/2. Put

    U(t)=2sinh(t/2)/t,
    b_j = B_j (n−2j)!/n!,
    L(t)=sum_j b_j t^(2j),

where B_j is the weighted odd-directed-cycle packing deficit (each cycle weight 2, deficit (length−1)/2); B0=1. This is the already-established [master Eulerian deficit transform](https://github.com/eliottcassidy2000/each-problem/commit/472a051a9e9fb8ce20d2e82ff343bf786765340d). Write beta_r for the ordinary Bernoulli numbers to distinguish them from B_j.

**The exact formal series is**

    E exp(tY) = U(t)^(n+1) ( L(t) + R(t) ),

    R(t)=(-1)^n/n! sum_{r even, r>=n+1}
             t^r/(r−n−1)! sum_j B_j beta_(r−2j)/(r−2j).

In particular the Bernoulli correction arrives strictly after degree n. This separates the ordinary Eulerian fluctuations from the full weighted packing register through linear-in-n Taylor degree, not just fixed low degrees. It continues to all higher degrees with the displayed exact tail.

Proof. Let A_m be the transitive Eulerian polynomial. The known formula is

    F_T(x)=sum_j B_j (1−x)^(2j) A_(n−2j)(x).

Use A_m(e^t)=e^(−t)(1−e^t)^(m+1) sum_{q>=1} q^m e^(qt), initially for real t<0. The sum is the m-th derivative of 1/(e^(−t)−1). Its Laurent expansion is −1/t−1/2−sum_{k>=1} beta_(2k)t^(2k−1)/(2k)!. Differentiation gives its leading term (−1)^(m+1)m!t^(−m−1); the remaining terms start at 2k−1>=m. Multiplying by the centered prefactors converts (1−e^t) into −e^(t/2)tU(t), cancelling exponentials. The leading term for j is B_j m! t^(2j) U^(n+1)/n!. The other terms have index r=2k+2j, and 2k−1−m=r−n−1 since m=n−2j; signs are all (−1)^n. This proves both the formula and its analytic extension around zero.

## Cumulant hierarchy, explicit fourth and sixth

All centered odd cumulants vanish by symmetry. Since log U has even derivatives beta_(2k)/(2k), for 2k<=n the exact cumulant is

    kappa_(2k)=(n+1) beta_(2k)/(2k) + (2k)! [z^k]log(sum_j b_j z^j).

Thus for n>=2:
    kappa2 = (n+1)/12 + 2 b1  (at n=2 b1=0).
For n>=4:
    kappa4 = −(n+1)/120 + 24 b2 − 12 b1².
For n>=6:
    kappa6 = (n+1)/252 + 720(b3−b1 b2+b1³/3).

Here b1=2 c3/(n)_2, b2=(2 c5+4 d33)/(n)_4, b3=(2 c7+4 d35+8 d333)/(n)_6, with d33, d35, d333 counting unordered disjoint triangle pairs, triangle–pentagon pairs and triangle triples, respectively. Set absent grades to zero. The archived n5,n6 fourth raw-moment values follow after restoring the mean. Every later cumulant follows log of the polynomial L plus the exact R; e.g. when n is odd, the first correction is at r=n+1 and its contribution to kappa_r is (r)! (−1)^n/n! times the inner Bernoulli sum. The same first-correction statement applies r=n+2 when n is even. Thus no cutoff assumption on moment order is hidden.

The triangular relation is invertible: cumulants through even degree 2k<=n determine B1,...,Bk by formal exponentiation, and conversely. For odd n, the highest nonzero grade (n−1)/2 is reached within this range; for even n, the highest grade (n−2)/2 is reached one rung earlier than n. In particular the entire forward polynomial can be recovered from just those even cumulants without numerical root fitting.

## Why the actual (2k+1)-vertex *deck* suffices, despite disjoint cycles

A grade j packing may occupy up to 3j sites, beyond 2j+1. It is not valid to discard those disjoint contributions because disjoint-step indicators are pairwise uncorrelated. However one can reconstruct them from a smaller induced-subtournament deck using connected overlap.

Use the unnormalized auxiliary packing polynomial P(z)=sum B_j z^j. Its polymers are literal odd directed cycles, with activity 2 z^((length−1)/2), and overlap forbids simultaneous selection. The connected overlap expansion of log P (as in [the all-length cycle-gas correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), with changed activities) retains only connected occurrence graphs. For each connected collection of defect j, choose a spanning tree of overlaps and add the cycles in tree order. Each new cycle shares at least one vertex, so the union contains at most 1+sum(length−1)=2j+1 distinct vertices. Repeated cycle occurrences are allowed in the log, but can only reduce support size. The coefficient can be counted separately on its literal union, so the entire induced (2k+1)-deck determines these connected sums through j=k; smaller decks are recovered by counting extensions and dividing by their common binomial factor. Exponentiate to recover B1,...,Bk. Therefore a deck of size min(n,2k+1) really suffices to recover all cumulants through 2k.

This corrects the justification, not the final intended hierarchy. The normalized log L itself has finite-population factorial weights and is not the same connected gas log; perform the connected expansion on P before normalizing.

The size-five requirement at fourth degree is sharp: on five vertices use masks 40 and 41, lexicographic i<j, bit 1 for i→j. Both have the same four-deck (one source-plus-cycle, one cycle-plus-sink, three strongly connected 4-cards; no transitive cards) and c3=4. They differ c5=3 vs 2 and F=[15,18,54,18,15] vs [13,26,42,26,13]. Thus all first three moments coincide but the fourth cumulant differs by 2/5, since F difference is 2(x−1)^4. At second degree the three-deck is sharp because TT3 and C3 share the two-deck. The all-order optimality of the deck size at higher grades is not claimed.

## Replay

Independently build directed Hamilton cycle counts for each odd vertex subset by anchored subset DP, then construct B by choosing either an uncovered least vertex or an odd cycle through it, recursing on the complement with weight 2. Compute F by endpoint forward-count DP. On 40 deterministic labeled tournaments at each order n=3..9 compare all coefficients through degree 12 in the scaled MGF E exp(t(2X−n+1)), using exact rational Bernoulli coefficients and factorials. All 3,640 comparisons agree, including degrees beyond n. The four-deck collision is verified by direct permutation enumeration and score-type classification of every named 4-card.

Three archive lenses:
- [Pair-normalized Pascal cap](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122): falling factorial normalizations are real finite-population effects, not innocent rescalings of the polymer log.
- [Simplicial face-count registers](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391): extracting counts on literal connected union supports gives a finite named deck sufficient for the cumulants.
- [Von Staudt/Bernoulli chain](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50): the Bernoulli correction here first appears above n rather than being assumed to vanish at all orders.
- The earlier [connected overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) used ordinary cycle length and determinants; defect grading and Eulerian cumulants are the new transfer.

Next: is the (2k+1)-deck threshold sharp for every k, with witnesses tying the full 2k-deck but splitting weighted grade k? The fourth-level collision is not an all-degree construction.
