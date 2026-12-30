# A000568 modulo dyadic powers from its odd-cycle partition filtration

Transfer 1459, [opus S14](https://github.com/eliottcassidy2000/math/commit/376455ac23dfa948de5f6c35f4eddb2c985c4f33). The archive's parity explanation by converse pairing is invalid because self-converse classes exist. A stronger arithmetic explanation follows directly from the Burnside orbit formula, without evaluating the entire count.

Let U_n be the number of tournament isomorphism classes, A000568. For an odd partition λ=(l₁,…,l_k) of n with multiplicities m_l, set

f(λ)=(n−k)/2+Σ_(i<j) gcd(l_i,l_j), z_λ=∏_l l^(m_l) m_l!.

Then U_n=Σ_λ 2^f/z_λ. This is the unrooted version of the [pointed Burnside transfer](https://github.com/eliottcassidy2000/each-problem/commit/a3098563d95d315556c9757e6bfc380a86ad84f1). Within a cycle of odd length l there are (l−1)/2 pair orbits; between cycles there are gcd(l_i,l_j). Every summand is a 2-adic integer whenever f≥v₂(z), and valuation comparison uses v₂(z)=Σ v₂(m_l!)≤k−1.

## Odd n≥5: exact valuation and the next two bits

Put m=(n−1)/2. The single n-cycle gives 2^m/n. For k≥5, the valuation relative to m is at least (k−1)(k−3)/2≥4, using gcd≥1 and the bound on the factorial valuations.

For k=3:
- distinct lengths have v₂(z)=0 and relative valuation Σgcd−1≥2, attaining two iff all pairwise gcd's are one;
- exactly two equal lengths u have v₂(z)=1 and relative valuation Σgcd−2; if u=1 this is exactly one, giving partition (1,1,n−2) and contribution 2^(m+1)/(n−2). If u≥3, relative valuation is at least three;
- all equal lengths have common odd u≥3, v₂(3!)=1, and relative valuation 3u−2≥7.

Therefore if T(n) counts unordered triples of *distinct positive odd*, pairwise coprime integers summing to n, then in Z/8Z

U_n / 2^m ≡ n^(-1)+2(n−2)^(-1)+4T(n) (mod 8).

In particular v₂(U_n)=m and U_n/2^m≡n+2 (mod 4). n=3 has U_3=2 and the same valuation directly.

## Even n≥8: totient reads before any full partition sum

Put m=n/2. The k=2 terms (a,b) with a+b=n have relative valuation gcd(a,b)−1−1[a=b]. Distinct coprime pairs contribute 1/(ab) modulo four; distinct noncoprime pairs contribute zero modulo four. The equal pair, if present, has a=b≥5 (odd), so contributes zero modulo four. For k=4, the relative valuation is at least 4−v₂(z); for n≥8 equality v₂(z)=3 can only occur for four equal odd lengths ≥3, which increases the gcd sum above its lower bound by ≥12. In all other cases v₂(z)≤2. Hence k=4 contributes zero modulo four. For k≥6 the bound is still stronger, relative valuation at least (k²−4k+2)/2.

There are φ(n)/2 unordered coprime pairs. Each has a,b odd; ab≡−1 (mod 4) when n≡0 mod 4, and ab≡1 when n≡2 mod 4. Consequently

U_n / 2^m ≡ ε_n φ(n)/2 (mod 4), ε_n=−1 if n≡0 mod 4 and +1 otherwise.

Thus v₂(U_n)≥m, and equality holds exactly for n=2p^a with p an odd prime congruent to 3 mod 4. When v₂(φ(n))=2 the valuation of U_n is exactly m+1. The special n=4,6 give U_4=4 and U_6=56, valuations 2 and 3.

This proves the archived evenness theorem for every n≥3, and gives an elementary valuation and bit classifier on two infinite subfamilies. It does not give the exact valuation for every even n with 8|φ(n).

## Exact finite replay

Enumerate every nondecreasing odd partition of n. Compute the integer sum Σ (n!/z_λ) 2^f and divide by n!. A BigInt replay through n=50 confirmed both mod-four formulas in their stated ranges; examples v₂(U_8)=5, v₂(U_14)=7, v₂(U_16)=10, v₂(U_40)=26. The formula for the odd mod-eight bit follows from the valuation sieve above, not from fitting those values.

## Connections

This is a growing sieve on orbit partitions: to read a dyadic residue one needs only low-defect odd partitions, as in the prior [rooted merge expansion](https://github.com/eliottcassidy2000/each-problem/commit/a3098563d95d315556c9757e6bfc380a86ad84f1) but with 2-adic rather than real dominance. A marked partition and its fixed-versus-moving support also recalls the [cyclotomic/common-modulus Smith observer](https://github.com/muaddiberrant/math) and rule-90 bit read, without identifying those subjects. A further target is an efficient all-bit compiler of U_n modulo arbitrary 2^r at fixed excess above floor(n/2).
