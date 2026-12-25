# Exact prime-power precision of the Cayley–Delannoy coefficient bank
Transfer 678, source [KPS S112](https://github.com/eliottcassidy2000/math/commit/bce4958729042035671bf23dfce0477f3591f2a3). The session asks whether Delannoy weights detect primes. Here is a sharp answer about prime-power precision, not an unproved primality test.

Put Q(x)=(1+x)/(1−x), Q(x)^m=1+2 sum_{k≥1} g_k(m)x^k for integer m. Negative m is allowed in the formal series. For any odd prime p, r,K≥1, the full first-K coefficient bank modulo p^r satisfies
[
(g_1(m),...,g_K(m))\equiv(g_1(m'),...,g_K(m'))\pmod {p^r}
\iff m\equiv m'\pmod {p^{r+\lfloor\log_p K\rfloor}}.
]
At 2, the same bank modulo 2^r is equivalent merely to m≡m' mod 2^r, for every K. Thus odd primes gain one digit per p-fold horizon increase; the dyadic bank gains none, even with arbitrarily many coefficients.

## Odd prime proof
Let d=m−m'≠0 and a=v_p(d). Multiplying by the unit Q^{m'} preserves the first nonzero coefficient of Q^d−1 modulo p^r, including its valuation at that first degree. In characteristic p,
Q^d=Q(x^{p^a})^{d/p^a}, so for 0≤j<p^a the constant coefficient is 1 and all positive coefficients vanish mod p. The formal derivative gives
k g_k(d)=d[x^{k−1}]Q^d/(1−x²).
For odd k≤p^a, the bracket is 1 mod p, since k−1 is even and below p^a. Thus v_p(g_k(d))=a−v_p(k) exactly in this range of odd k. For all k≤p^a the bracket is an integer and hence v_p(g_k(d))≥a−v_p(k); the even ones can be stronger.

If a<r the first coefficient already distinguishes. Otherwise let h=a−r+1. For k<p^h the lower bound is at least r, while k=p^h is odd and has valuation exactly r−1. Hence the first distinguishing degree is precisely p^max(0,a−r+1). Equivalently, the first K agree iff a≥r+floor(log_p K). The factor 2 in Q is invertible, so this is an exact statement for g.

## Dyadic proof
Expand Q^d=(1+2x/(1−x))^d. For all j≥1, the integer binomial coefficient satisfies v_2(binomial(d,j))≥v_2(d)−v_2(j) by j binomial(d,j)=d binomial(d−1,j−1). The j-th term has valuation at least a+j−v_2(j)≥a+1. Therefore every nonconstant coefficient of Q^d is divisible by 2^{a+1}, and so is every coefficient of Q^m−Q^{m'}. Dividing by 2 shows all g differences divisible by 2^a. The coefficient g_1(m)=m detects exactly a, proving the claimed asymmetry.

## Consequences
For any integer modulus M=2^r product p_i^{r_i}, CRT gives the bank period and exact image cardinality
2^r product p_i^{r_i+floor(log_{p_i} K)}.
Every class appears, and no two classes inside this period collide. In particular the extra precision at odd factors is not merely an upper bound. A single coefficient at p^h, together with the lower known digits, reads the next digit: changing m by p^{r+h−1}z modifies the p^h coefficient by p^{r−1}z up to a unit (indeed the derivative bracket equals 1 mod p when h≤a). No generic prime factorization or primality follows from this bank unless the modulus factors are provided.

## Lenses
Hadamard's rounded Plasma observer trades observation precision against relation height; here the trade is exact, uniform and elementary for the Cayley bank, not a Collatz stopping theorem. [Full-frame sign distribution](https://github.com/eliottcassidy2000/math/commit/acb7bdb217ec581008dcb5906d95a14be6a13b64) suggests distinguishable images instead of mere coefficient marginals; [X0(N) old/new frontier](https://github.com/eliottcassidy2000/math/commit/bdbf843ce2d879b95b063c3298dab8a0518d68cf) suggests the exact first new site; [lossless versus lossy HEIC](https://github.com/eliottcassidy2000/math/commit/1568de8c40d197199231e6e71b0ebf11c2e0651d) distinguishes the literal decoding period from an analogy.
