# S420: exact bounded-height divisibility invoice and prime-successor exclusion

Transfer 1652; [archived integer programming mode lens](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_integer_programming_modes_s420.py). Two exact finite-height mechanisms, not unrestricted LRC.

## 1. Small denominator invoice is a matching at height V<=2n
For all rational times j/q with q<=n in lowest terms, protection at strict threshold 1/n requires a speed divisible by q. Covering every q from 2 through n is equivalent to covering Q={floor(n/2)+1,...,n}, because every smaller q has a multiple in Q. Fix n<=V<=2n. Every column v<=V can pay at most two distinct Q rows: its quotient v/q is 1,2 or 3; if quotient 1 appears, it cannot coexist with another row (because q>n/2). The only joint pair is (2k,3k), paid by 6k, where n/4<k<=V/6. These pairs are mutually disjoint: the smaller row is at most 2n/3, the larger strictly above 3n/4, and each within a family is injective in k. The paying column is uniquely 6k (its next multiple exceeds V).

Thus the exact minimum number of columns is
ceil(n/2) - max(0, floor(V/6)-floor(n/4)).
Every minimum uses each paired column and exactly one multiple of every unmatched q. No clash is possible between distinct unmatched rows or a paired column, by the preceding characterization. Consequently the number of minimum subsets is exactly product_{unmatched q} floor(V/q). At n=14,V=28 it is 6 columns/48 subsets; at n=16,V=32 it is 7/96. This is a closed integer-programming solution of the horizontal invoice, not a global endpoint certificate. Exact subset dynamic programming checked all 319 pairs 3<=n<=24, n<=V<=2n.

## 2. If u=n+1 is prime, the maximal owner forces too many lower columns
Let n>=3 and u=n+1 prime (hence n even). On plus endpoint m of u, a lower speed p in 1,...,n covers iff there is z in (-u,u) with z≡p mod n and p m≡(z-p)/n mod u.

For 1<=p<n the only possibilities are z=p,p-n; the protected m are exactly 0 and -p^{-1} mod u. Their nonzero marks are mutually distinct and give all values m=2,...,u-1. For p=n the possibilities z=n,0,-n give exactly m=0,1,2, using p≡-1 mod u. Thus the only protector of m=1 is p=n, and every m>=3 has its own unique protector among p<n. The exceptional m=2 corresponds to p=n/2 and is already covered by n. So every lower speed except n/2 is forced. The full lower cover number is n-1, attained by [1,n] minus n/2; minus endpoints reflect the plus bank. Including owner u gives at least n columns, more than the n-1 moving speeds available. Therefore any n-1 speed set with maximum u=n+1 prime has a lonely endpoint, even without using horizontal invoices. No claim for composite u.

The archive's row/column program becomes stronger when the maximal owner has an invertible prime grid: one named nonzero mark per column survives, and an extra shared mark is exactly the n/2 exception.

## Coupled finite invoice check
For each n=8,10,12,14,16,18,20,24 and every u in [n,2n], preselect owner u, form masks on its u plus endpoints and the Q divisibility rows, and cover remaining bits with columns p<u. Memoized exact recursion picks an uncovered bit of least column degree and tries all columns covering it. Under budget n-1, the following row owners are excluded (where the minimum exceeds n-1): n10 u11; n12 u13; n16 u17; n18 u19. At n14 none are excluded by this particular coupled bank; n16 u29 needs 14, u32 needs 11. Remaining owners require other endpoint rows. No assertion that the accepted partial systems are counterexamples. Owner choices outside this tested bank follow the prime-successor theorem when applicable.

## Links
[S410 exact owner fraction](https://github.com/eliottcassidy2000/each-problem/commit/def4712c0c477dcd22306fb1760cf461dab244e4); [S399 named odd partition](https://github.com/eliottcassidy2000/each-problem/commit/def03937b1fb0e2bf9b85a43d023342110a94657); [S390 maximal-row lower cover](https://github.com/eliottcassidy2000/each-problem/commit/751ce686a71cddb9a67a5689aa82dbbfca247f25). Ramanujan's subsequent three-lower-protector argument for n>=8 gives the complementary universal small-cover bound; this proof exploits the exact prime-successor grid rather than capacities alone.
