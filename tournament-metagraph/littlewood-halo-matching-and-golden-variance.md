# Exact typical halo degree and golden-contact variance

Transfer 1280: [Opus S236b deep taxonomy](https://github.com/eliottcassidy2000/math/commit/323ef7db92a058960f73199130661339bb768686). Use the one-arc simple edit graph, with converse merged unless specified. SC means self-converse; halo means non-self-converse with an SC edit neighbor.

Put m=floor(n/2), M=binom(n,2), L=(M−m)/2. Let S_n be the number of SC classes. In the folded graph the number of inner-halo vertices is asymptotic to S_n L/2 as n→∞; almost every halo vertex has exactly two SC neighbors. A typical SC class has exactly L distinct halo neighbors (not 2L). In the ordinary unmerged graph the halo count is twice the folded count, and its typical SC black degree is 2L. In particular almost every uniform NS folded vertex is outer sea.

## Proof

Apply the [reflected chart near-automorphism estimate](https://github.com/eliottcassidy2000/each-problem/commit/4c13d131f45425ee804b108a0e0bf5fd60d3ea9e) with h=4. All but exponentially small fraction ε=O(n^10 2^(−n/4)) of SC classes have representative T with unique reversing involution rho and no nonidentity relabeling within four edits.

A nonmate arc e belongs to the two-element orbit {e,rho(e)}. Its single reversal T^e is NS: any reverser sigma would produce an automorphism rho sigma within two edits of T, thus sigma=rho, which cannot reverse an orbit with exactly one arc toggled. In the ordinary graph T^e and T^f are isomorphic only when e=f, by near-automorphism rigidity. In the folded graph one may also identify the converse, which after applying rho is T^{rho(f)}; hence exactly L distinct folded NS neighbors.

Every SC neighbor of T^e is represented by T^{e,f} (including the case f=e giving T). Any reversing involution sigma of that board gives rho sigma within four edits of T, hence sigma=rho. The edit set {e,f} must then be rho-invariant, so f=e or f=rho(e). Both work, giving distinct SC classes by rigidity. Thus every halo reached from a good SC class has exactly two SC neighbors. Halo seen only from bad SC classes has at most M ε S_n vertices, and total incidences with bad SC classes at most M ε S_n. Double-counting black incidences therefore gives the number of folded halo vertices (L S_n+O(M ε S_n))/2. Ordinary halo comes in converse pairs, so its count doubles.

For outer sea: the total number of folded classes is at least 2^M/(2n!). Every SC class has a representative in the fixed reflecting involution chart of size 2^((M+m)/2), so S_n is at most that number. Since the halo has at most M S_n vertices, its density is bounded by 2M n! 2^(-(M−m)/2)=2^(-Omega(n²)). The same bound handles S_n itself.

## Exact variance of the golden contacts at even order

Use the [golden-spine mean](https://github.com/eliottcassidy2000/each-problem/commit/9a2f46287e6acf8dcf4e75fc032c36f40f8fb957): for n=2m, each mate-edge flip is score-preserving exactly when S_i=0, where S_i is a sum of independent lazy ±1,0 variables over other pairs. On one marked pair site ij the variables (U_ij,U_ji) are uniform on (+1,0),(-1,0),(0,+1),(0,-1), independently of other pair sites. Let G=sum_i 1[S_i=0]. For m≥2 let a=binom(2m−4,m−2)/4^(m−2), b=a(m−2)/(m−1), p=(a+b)/2. Then p is the one-vertex probability, while the joint probability for any two distinct i,j is exactly ab: after removing ij their sums are independent, and one must hit 0 and the other ±1.

Thus Cov(I_i,I_j)=ab−p²=−(a−b)²/4, and

    E G=mp,
    Var G=mp(1−p)−m(m−1)(a−b)²/4.

The limiting variance is sqrt(m/π), and the relative standard deviation is of order m^−1/4. Restricted Burnside from the generic cube theorem gives exponentially small absolute errors in the first two moments on uniform SC classes (both chart G and class golden degree bounded by M). Hence the actual golden degree divided by sqrt(m/π) tends to one in probability. Neither the covariance nor this concentration formula proves a Gaussian limit. At odd n, nonmate exceptional transitions can still occur but mean golden degree vanishes.

## Scope
The exact halo degree concerns ordinary physical single flips, not native whole-free-bit complement lines or the archived 81% “uphill” statistic, which depends on class-ID order in the code: reversing ID order interchanges uphill and downhill without affecting the graph. The intrinsic signed gradient at a vertex uses both incidences, not that arbitrary global orientation.
