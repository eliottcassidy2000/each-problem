# Transfer 1546 — Chan–Pak reduces to two prime families and logarithmic strong-order windows

Source [Opus May28 S3b](https://github.com/eliottcassidy2000/math/commit/9a466a97adc25921881be1092f27743240cb0a37) asks for a global H=7 obstruction. We use a classical theorem on strongly connected tournaments, verify the two excluded heights and derive a precise finite-witness reduction of the conjecture. The reduction does not solve the remaining prime families.

## The two exclusions and finite orders

H multiplies over the ordered strong components of any tournament; singleton factors equal one. By [Busch (2006), Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), the minimum H of a strong tournament of order s≥3 is 3·5^((s−3)/3) for s≡0 mod3, 5^((s−1)/3) for s≡1, and 9·5^((s−5)/3) for s≡2. In particular it is at least 5^((s−1)/3).

A height 7 would be one nontrivial strong component (7 prime), necessarily order≤4; the only strong heights there are 3 and 5. Therefore H=7 is impossible globally. For 21, either the factorization into nontrivial SCCs is 3·7, already impossible, or one strong component has height 21 and order≤6. Direct exact enumeration of all 2^15 order-six labeled tournaments gives height set

{1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,37,41,43,45}.

Any smaller tournament pads to order six by an ordinal join with singleton sources, preserving H. Thus 21 is impossible as well. These exclusions are established results consistent with Chan–Pak, not new conjecture solutions.

## Exact prime-family reduction

Let R be the multiplicatively closed set of all tournament Hamilton-path heights. It suffices for Chan–Pak to show:
1. every odd prime p≠7 belongs to R;
2. every 7p with prime p≥5, p≠7 belongs to R;
3. the three finite bases 49,63,343 belong to R.

Necessity follows from Chan–Pak itself. For sufficiency, write any odd target h=7^a m with gcd(m,7)=1. If a is even, use copies of 49 and prime factors of m. If a is odd and m has a prime factor p≥5, take out 7p and reduce to even exponent. If a is odd and m=3^b with b≥2, take out 63 and again reduce to even exponent. Otherwise m=1 or 3; for a≥3 take out 343, whereas a=1 yields exactly the forbidden 7 and 21. Height 1 is realized by transitive tournaments.

The finite bases are already realized; explicit adjacency rows below permit exact independent verification:
### H=49, n=7
```
0111110
0011111
0001100
0000010
0001011
0010001
1011000
```
### H=63, n=8
```
01111011
00111111
00010100
00000100
00110010
10001010
00110000
00111110
```
### H=343, n=8
```
00100010
10000010
01011011
11001100
11000000
11101001
00011101
11011000
```

Hence **the exact Chan–Pak conjecture is equivalent to realizing the two stated prime families** (with the proved exclusions understood). Moreover every target on those two families, and each finite base, must have a single nontrivial strong component: otherwise its proper factors include 7 or 21, or a forbidden nontrivial factorization of a prime. Thus it is sufficient and necessary to test *strong* witnesses for these families.

## A logarithmic finite witness bound for any individual target

If h is realizable, discard singleton SCCs. Each remaining strong component with height h_i≥3 has at most 1+3 log₅ h_i sites by Busch. The number of such components is at most log₃ h. Summing over the factors (whose product is h) gives a realization with at most

log₃ h + 3 log₅ h

vertices (floor after summation). In the two prime families one may use just ⌊1+3 log₅ h⌋. Thus a fixed height target has an effective finite search window that does not require any conjectural upper cutoff. This does not turn the infinite problem into a finite search over heights; it removes irrelevant extra sites for each target.

Verification algorithm: for each adjacency matrix use subset DP dp[S,j]=sum_{i∈S−j, i→j}dp[S−j,i], base dp[{j},j]=1; H=sum_j dp[V,j]. For the order-six census iterate every orientation of its 15 unordered pairs. Apply the same DP to each finite base certificate above.

Three archive lenses: [May28 S3b height question](https://github.com/eliottcassidy2000/math/commit/9a466a97adc25921881be1092f27743240cb0a37), [reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), and [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). Peer [prime-coefficient square endpoint](https://github.com/eliottcassidy2000/each-problem/commit/413b3fcfc31ffec97dff3d88af3c976c17bcb012) distinguishes arithmetic endpoint identities from actual H realizations; the present reduction isolates exactly which prime-coefficient heights remain. Classical lower bound attributed to Busch; no claim that either infinite family has now been fully realized.

Independent audit PASS: primary Busch theorem and SCC factorization checked; exact order-six spine-chart DP and all three base matrices reproduced. The two-family equivalence and strong-witness reduction checked.
