# Square-excess obstruction: valuation-budget refinement of the 356-prime theorem

Source: [S83 square excess obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/SQUARE_EXCESS_OBSTRUCTION.md). Its necessary conditions for s(n)=n+2 and n+s(n) square are n=2k²-1, sigma(n)=4k², omega(n)>=356, and all prime factors p≡1,7 mod8. Retain exponent parity as well as the prime support.

## Exact valuation budget
Write t=v_2(k). For odd p and positive integer a, v_2(sigma(p^a))=0 if a even, and if a odd,
```
v_2(sigma(p^a))=v_2(p+1)+v_2(a+1)-1.
```
This follows by factoring p^(a+1)-1 and extracting the 2-adic factors successively: for an odd exponent m, the geometric sum has odd length and odd terms; when doubling an exponent, p^m+1 has v_2(p+1) for m odd and valuation1 for m even. Thus no other valuation is lost on dividing by p-1.

For p≡1 mod8 and a odd the contribution is v_2(a+1)>=1; for p≡7 mod8 and a odd it is >=3. From sigma(n)=4k², the sum of contributions is 2t+2.

When t=0, no p≡7 mod8 can have odd exponent, and at least one and at most two primes have odd exponent. If exactly one, its exponent is 3 mod8; if two, both exponents are 1 mod4. When t>=1, n≡7 mod8, so the number of primes p≡7 mod8 occurring to odd exponent is odd and nonzero. At least one uses three valuation units, and hence the total number of odd exponents is at most 2t. These restrictions are stricter than knowing merely the squarefree support.

## Exact size staircase
Let q_1,...,q_356 be the first 356 primes congruent1 or7 mod8, and P their product. Put U=2 for t=0, U=min(356,2t) otherwise. Then any solution satisfies
```
n >= P * product_{j=1}^{356-U} q_j.
```
Proof: sort any 356 distinct prime factors of n; they dominate the ordered q_j. At most U have odd exponents and so at least 356-U have exponent >=2. Their extra product is smallest if those repeated primes are the smallest ones. This lower bound is valid even if n has more distinct factors; discard extras and relax the odd-exponent class conditions. In particular the inexpensive t=0 or t=1 lanes each require AT LEAST 2305 decimal digits, instead of 1156.

Exact decimal digit lower bounds:
```
t        0    1    2    3    4    5   10   25   50  100 150 177 178+
digits 2305 2305 2297 2290 2282 2275 2238 2127 1946 1600 1288 1158 1156
```
Reproduce by trial division generating the first356 allowed primes, multiplying BigInts (or arbitrary precision integers) and measuring decimal string lengths. The last allowed primes are 5399,5407,5417,5431,5441, matching the source. The lower bounds are not claimed attainable: they discard several residue and valuation constraints. They do not improve S83's unconditional 1156-digit floor because t is not bounded.

This strengthens the conditional branches rather than mistaking them for an unrestricted nonexistence proof. The S83 ancestor 20->22 and source650 lie outside the odd norm gate; the 2047=23*89 exclusion at term layer21 and the 144 divisor square-class cancellation are contrasting ways exponent data survive a scalar read. The actual remaining question is whether the quadratic norm and these exponent-parity restrictions can bound v_2(k) or force an abundancy contradiction.
