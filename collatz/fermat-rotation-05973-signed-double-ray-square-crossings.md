# S5973 — Closed form of signed Collatz double rays and square-sum crossing

**Status:** all-order theorem on the compressed *signed overlay*, not positive Collatz convergence or Chan–Pak. Rotation pass 38/7425, base 1271. Source [UNION](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/six_tutte_collatz_20261116/UNION.md); also COUNTS and SIX. The archive proves that after removing an alternating doubling perfect matching and compressing residual three-edge paths, the odd positive n>=3 form double rays, with minima density 1/6 among integers. We identify every address and a square-sum crossing exactly.

**Theorem 1.** Let m>=3 be a minimum, equivalently both v2(3m-1),v2(3m+1) are odd. The full double ray is the disjoint pair of arms
```
p_k=2^k(m+1)-1, q_k=2^k(m-1)+1, k=1,2,...,
```
with common root m. In particular m is 3 or 5 mod 8. The address of any odd n>=3 is recovered in one closed form:
- If both valuations odd, root n and depth zero.
- If v2(3n-1) even, set n+1=2^a r, r odd, and e=1 if v2(3r-1) even, else e=2. Root is 2^e r-1, depth a-e, plus arm.
- If v2(3n+1) even, set n-1=2^a r, r odd, and e=1 if v2(3r+1) even, else e=2. Root is 2^e r+1, depth a-e, minus arm.

Proof: a plus up-edge from x, with odd anchor valuation v2(3x+1), leads to child 2x+1. The child's opposite anchor is 2(3x+1), even valuation, and its same-sign anchor has valuation one, since 3(2x+1)+1=2(3x+2). Hence + sign persists forever. Minus sign similarly persists (3(2x-1)-1=2(3x-2)). At every nonminimum the unique smaller parent is the inverse of the sign on its arm; iterating strictly decreases until a minimum. For a plus ray, v2(3n-1)=v2(3r*2^a-4), equal to 2 for a>=3, equal to 2+v2(3r-1) at a=2, equal to 1 at a=1. If a=2 isn't the minimum, v2(3r-1) is even and the a=1 vertex is indeed minimum, because its other anchor has valuation 1+v2(3r-1). This proves the formula; the minus formula is obtained by the corresponding +4 and +1 expressions. The exceptional n=1 boundary is excluded. The minimum congruences follow because the non-unit anchor has odd valuation >=3.

**Depth law.** Let R(X)=# minima <=X. Source R(X)=X/6+O(log X). At depth k>=1, exactly R((X+1)/2^k-1)+R((X-1)/2^k+1) labels <=X, by the two explicit arms. Therefore fixed depth has density 1/(3*2^k) among all integers. Conditional on odd integers, P(depth=0)=1/3, P(depth=k)=2/(3*2^k) for k>=1. These probabilities sum to one, and the limiting mean depth is 4/3. To justify convergence of means, depth>=k uses at most two signed dyadic progressions at each level with count O(X/2^k+1); depth <=log2 X, so the finite tail contribution is O((K+1)2^-K + (log X)^2/X) for cutoff K. Thus mean convergence is not just pointwise fixed-depth counting.

**Theorem 2 (square-sum at equal 2-adic height).** For the two arms, p_k+q_k=2^(k+1)m is NEVER square: m is odd 3 or 5 mod 8. Now align the valuations of the two shifted addresses, k+v2(m+1)=l+v2(m-1), requiring k,l>=1. Then:
- For m≡3 mod8, l=k+1 and p_k+q_l=2^k(3m-1). It is square iff k is odd and 3m-1=2^t u^2 for odd t>=3, odd u with 3 not dividing u. Equivalently minima of this type are exactly m=(2^t u^2+1)/3.
- For m≡5 mod8, l=k-1 and p_k+q_l=2^l(3m+1), never square. Indeed v2(3m+1)=t odd, and if its odd part were a square u², reduction mod 3 would give 1=2^t u²=-1 (u not divisible by 3). Contradiction.

For differently aligned heights this theorem makes no claim, beyond the necessary even minimum valuation when the two shifted valuations differ. The m=3 double ray gives EXACT square edges 7–9,31–33,127–129,511–513 at successive odd k, exactly the paired same-exponent Mersenne/Fermat-shaped edges in [Hardy S223](https://github.com/eliottcassidy2000/each-problem/commit/559561bda005bd150e068aedaf8243c404cc7654). m=11 gives a different genuine crossing 23+41=64. This is a literal structural link, not merely coinciding numbers.

Replay: 50,000 odd labels from 3 through 100001, compare root formula and depth to repeated parent steps, zero differences; 22,493 square-sum checks for minima below 10000 and depths 1..7, zero differences. Three other source hooks are the 3→10→5 carry mapping to 7→21→11, the Fano flag stratum 21 of the 63 nonzero coordinate pairs, and the same seven-adic six-beat clock of (128^n-125^n)/3 and (32^n-27^n)/5. These are distinct signed and arithmetic structures; neither the double-ray classification nor its square edges settles either individual Collatz sheet.
