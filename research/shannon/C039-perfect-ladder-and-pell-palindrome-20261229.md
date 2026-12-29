# C039: prime-base signed ladders have exactly three even-perfect rungs; the palindrome bridge is a two-Pell-family law

Corpus lines 15462–15966 develop the single 7·3^j adjacent ladder and its perfect-number and square-sum observations. Two extensions are exact.

## All odd prime bases
For an odd prime C≠3, let a_j=(C·3^j−1)/2, b_j=a_j+1. The only even perfect triangular products T_(a_j)=a_jb_j/2, over ALL these C and j≥0, are
 (C,j,T)=(7,0,6),(5,1,28),(7,2,496).
By Euclid–Euler and strict monotonicity of triangular numbers, a_j=2^m−1 with 2^m−1 prime, m≥2. Equivalently C·3^j=2^(m+1)−1.

If j=0, C is itself a Mersenne prime, so m and m+1 are both prime exponents. The only consecutive primes are 2,3, hence m=2 and C=7. If j>0, m+1=2r and the coprime factors 2^r−1,2^r+1 have prime supports among 3,C. Since r≥2 both factors exceed1 and are therefore exactly C and 3^j in some order.

If 3^j=2^r−1, then 3^j+1=2^r. For j odd the left side is 4 mod8, forcing r=2 and j=1; for j even it is 2 mod8, forcing r=1, impossible. This yields C=5, j=1, m=3. If 3^j=2^r+1, then 3^j−1=2^r. Odd j forces r=1 by reduction mod8, impossible. For even j the factors 3^(j/2)±1 are powers of two differing by two, so they must be 2,4. Thus j=2, r=3, C=7, m=5. All three candidates are verified. No assumption about odd perfect numbers is made. The corpus's 6,496 classification is therefore the C=7 slice of a broader exact 5/7 distinction.

## Entire palindromic square-sum bridge ladder
For C=7, a three-edge root word (p,q,p) between a_j,b_j satisfies 2p²−q²=7·3^j. The intermediate sites are p²−a_j and p²−b_j. Reduction mod3 forces p,q divisible by3 whenever j≥1, showing that j must be even (for odd j descent ends at valuation1). For even j=2r, p=3^r P,q=3^r Q with Q²−2P²=−7.

Every positive solution of the base Pell equation is in exactly one of the two increasing ladders rooted at (Q,P)=(1,2) and (5,4), under (Q,P)→(3Q+4P,2Q+3P). Proof: for P≥6, Q/P>4/3 and Q/P<√2<3/2, so inverse (3Q−4P,3P−2Q) is positive with smaller P; checking P≤5 leaves only the two roots. Conversely the forward map preserves the norm. These two orbits are disjoint by unique descent. This is exhaustive, not merely the first route.

At r≥1 every Pell root gives positive distinct sites and ceiling max(b_j,p²−a_j). A collision with an endpoint would require P²=7 or P²=7±3^(-2r), impossible. The smallest palindrome uses P=2 and stays within b_j; the next P=4 requires ceiling (25·3^(2r)+1)/2, ratio approaching 25/7. So every even positive rung has exactly one endpoint-confined palindrome; all higher palindromes are precisely the two Pell sequences whose ceiling events grow by (3+2√2)^2. At j=0 the P=2 root has a zero intermediate site, hence excluded, and the first allowed palindrome P=4 gives the archived 3→13→12→4. Odd rungs have no palindromic three-edge root word at ANY height. These facts do not contradict existence of asymmetric routes or the refined ceiling predicate of the peer, and do not prove Chan–Pak.

Three archive lenses: [7/21/63 Zsigmondy ladder](https://github.com/eliottcassidy2000/math/blob/main/research/collatz-7-21-63-square-sum-zsigmondy-chan-pak-ladder.md), [Pell bridge symmetry](https://github.com/eliottcassidy2000/math/commit/6174601f19f6f4fe9c436958d62905d796bd16c8), [square-sum reflection ports](https://github.com/eliottcassidy2000/math/commit/ab98df270a37b9b7ecd329890fd19491eee111b9). Compare [peer primitive-origin law](https://github.com/eliottcassidy2000/each-problem/commit/15c28f3fae2cff4ea04764b4a5c08f91c17f6cb5): the palindrome calculation classifies all heights whereas that construction tracks confined nonpalindromes.
