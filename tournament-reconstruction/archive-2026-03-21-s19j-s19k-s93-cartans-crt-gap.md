# Archive transfer 722–724: exact height CRT gaps and the integral Cartan seam

Source sessions: [722: S19j, size-five modular gap](https://github.com/eliottcassidy2000/math/commit/30952d0f0384fb2e95f2106106ab68335d3fa74f), [723: S19k, four proposed modular levels](https://github.com/eliottcassidy2000/math/commit/7de46d8a7882492336f3c3fefa2ca1685defff8b), [724: S93, Cartan and adelic agenda](https://github.com/eliottcassidy2000/math/commit/fa3186cf9aa400c8c0d5071cb479974e4ed74601). These indices refer to the pinned chronological manifest, not peer counters.

## What the height residues actually retain

The attainable Hamilton path counts at order five are $\{1,3,5,9,11,13,15\}$, so mod five misses exactly 2. At order six the attainable set is $\{1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,37,41,43,45\}$. For orders $n=3,4,5,6$, the least positive difference set of normalized heights $(H-1)/2$ (that is, the set of all nonzero positive pair differences) is the entire interval $[1,D]$, with $D=1,2,7,22$ respectively.

For any modulus $q$, the literal $H$ residues separate the attainable heights iff $q/\gcd(q,2)$ divides none of those positive differences. Thus when the difference set is full, the criterion is just $q/\gcd(q,2)>D$. The smallest working modulus is respectively $3,3,9,23$. In particular a prime-power dial beats every smaller combined CRT product at order five, but the perfect parity-height coordinate would not reconstruct any other tournament feature. This corrects the archive's sufficient product rule if read as necessary, and the statement that 7 is the unique odd number in $[1,15]$ congruent to 2 mod 5 is indeed true. The exclusion of 7 is a finite spectrum fact, not a deduction from naming the Petersen graph.

This retains the gap in S19j and treats S19k's modular group, cusp/Eisenstein split, and independence-coefficient identification as separate analogies, not consequences of CRT. A single residue pair for one scalar cannot be promoted to a read of independent cycle-packing coefficients.

## The integral Cartan seam

For every integral matrix $X$, let $S=X+X^\top$ and $A=X-X^\top$. Over the rationals these recover $X$ by division by two. Over the integers the image consists exactly of symmetric $S$, alternating $A$, and the constraints $S_{ii}\equiv0\bmod2$ and $S_{ij}\equiv A_{ij}\bmod2$ for each $i<j$. Equivalently if the diagonal is recorded directly as $X_{ii}$, the integral split has one independent $\mathbb Z/2$ defect per unordered pair and no diagonal defect. For four vertices that is precisely six independent seam equations; the dimensions 6 and 10 by themselves miss them. Reconstruction $X_{ij}=(S_{ij}+A_{ij})/2$, $X_{ji}=(S_{ij}-A_{ij})/2$ proves necessity and sufficiency and gives the Smith factors $1,2$ independently at every pair.

This is the precise two-part gluing operation from S93; ordinary transpose splitting supplies neither a confidence calibration nor a Hecke action. Also compare [the separate endpoint conservation law](https://github.com/eliottcassidy2000/each-problem/commit/1b68f09a69d8bf22dd17d84f195c8c334d68b09d): its two endpoint vectors are genuinely different data, whereas CRT channels above all reencode a single height. A next test is the first order whose normalized height differences have an interior hole; then the minimum arithmetic dial need no longer follow the diameter.

## Exact replay recipe

For each of the $2^{\binom n2}$ labeled arc assignments, initialize $d[\{i\},i]=1$. For every unused $j$ reachable from $i$, add $d[S,i]$ to $d[S\cup\{j\},j]$. Sum $d[[n],i]$ over $i$ and deduplicate over all assignments. Compute each positive normalized difference and check whether all integers from one to the maximum occur. The counts above use all 33,864 labeled boards across orders 3 through 6.
