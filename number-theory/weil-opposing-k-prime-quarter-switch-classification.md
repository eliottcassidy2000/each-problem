# Opposing k-switches of distinct prime parents

A switch replaces one unordered pair of distinct primes by a disjoint pair, increasing sum by k>0 and decreasing product by k. Equivalently it keeps the translated product (a+1)(b+1) invariant.

**Exact parametrization.** The new pair consists of the extremes, hence write the two pairs as (a+r,a+s) and (a,a+r+s+k), 0<r<s. Then the switch exists iff
    rs=k(a+1)
and all four displayed entries are prime. To prove the ordering, if the higher-sum pair has smaller or equal least element and larger greatest element, it contains the extremes. If instead it has larger least element and smaller greatest element, then writing its endpoints as (u+d,v−e) relative to (u,v), with d>e≥0, the product change d v−e u−de is positive because v−e>u. If both its endpoints are larger then the product is also larger. Thus smaller product and larger sum force the outer pair. Subtraction now gives product loss rs−ak, proving the equation.

If k is odd, parity forces the unique even prime among the four to be a=2. Consequently every odd-k switch is obtained by factoring 3k=rs, retaining the pairs (2+r,2+s) and (2,2+r+s+k) when all three remaining entries are prime. Both r,s must be odd. For k=1 the only distinct factor pair is 1,3, recovering the Catalan quartet and translated product 24. For even k all four primes must be odd; r,s are even and rs=k(a+1).

**Conditional infinite family.** For every odd parameter k with 3k+2 and 4k+3 prime, the r=1,s=3k branch gives the actual quartet (3,3k+2) versus (2,4k+3). Their sums differ by k and their products by −k. Equivalently set k=2t+1, then the two variable primes are 6t+5 and 8t+7. These forms are an admissible pair: at p=2 both are units; at p=3 the first is constantly 2 and the second excludes one class; at p≥5 at most two classes are excluded. Dickson's conjecture for these two linear forms implies infinitely many odd-k switches. Their common shifted product is (4)(3k+3)=3(4k+4)=12(k+1), so their common sum-plus-product height is 12k+11.

This proves a concrete conditional link to simultaneous primes, without assuming Catalan's perfect-power theorem. It does not imply that the invariant heights are all attainable Hamilton counts, and the infinite-prime statement is explicitly conditional.