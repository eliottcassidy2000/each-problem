# Euler problem 11: an unconditional logarithmic-logarithmic short-square obstruction

2026-12-31. User-supplied screenshots report an almost-all short-square estimate, a class-number proportion, and a conditional prime-pair fluctuation calculation, none of which is an all-N proof. [Michel Hua's recent Euler survey, Problem 11](https://hexagonmath.org/pdf/2612.07130v2#page=5) lists the original conjecture E566 as open and reports Vantieghem's checks; it explicitly discusses the original convention allowing 1 as prime. For modern primes N=3 is an exception; the genuine assertion starts N=11.

## Exact marked equivalent

For N=8n+3 and a=2k+1 with k≥0,
    p=(N−a²)/2=4(n−k(k+1)/2)+1.
Thus the problem is whether n is always a sum of a triangular number and (p−1)/4 for a prime p≡1 mod4. Every prime candidate p is odd and ≡1 mod4. Its representation as sum of two squares gives, with odd b,c, b²+c²=2p, and hence N=a²+b²+c². Conversely a marked odd-square triple works exactly when (b²+c²)/2 is prime. If R(N) counts positive a giving prime p, then exactly 16R(N) ordered signed triple representations have the *last two* squares giving a prime: two signs for a and eight ordered signed representations of 2p, since 2p has exactly eight representations for p≡1 mod4. This distinguishes the screenshot's class-number denominator from the remaining primality numerator. No uniform positive fraction has been proved here.

## Theorem: a uniform very-small-root strategy fails at superlogarithmic scale

There exists an absolute c>0 and arbitrarily large positive integers N≡3 mod8 for which none of the positive odd integers
    a ≤ c log N log log N
gives a prime (N−a²)/2. Equivalently the least successful square-root parameter, when it exists, exceeds this scale. This is NOT a counterexample to Euler: the full range extends to sqrt(N). Nor does it contradict an almost-all bound N^(1/12+eps).

Proof: choose Y large, H=floor(Y log Y), and require N≡1 mod every odd prime ℓ≤Y, N≡3 mod8. For a=2k+1,
    N−a² ≡ −4k(k+1) mod ℓ.
Thus the base bank already kills every k∈[0,H] for which an odd prime ℓ≤Y divides k(k+1), including k=0. The survivors are the literal consecutive-integer sieve set
    R={1≤k≤H : gcd(k(k+1), product_(3≤ℓ≤Y, ℓ prime) ℓ)=1}.
For each odd prime ℓ the two excluded residue classes 0,−1 are distinct, including 3 and 11. Consequently the dimension-two Selberg upper-bound sieve gives |R|=O(H/log²Y)=O(Y/log Y). For clarity only sieve primes up to H^(1/10) are needed, which are ≤Y for sufficiently large Y. For each squarefree odd d the count of simultaneous forbidden classes is H·2^ω(d)/d+O(2^ω(d)) by CRT; these are exactly the standard two-residue sieve densities and errors. The usual upper-bound estimate at a fixed small power of H is therefore uniform; see [Kedlaya, The Selberg sieve](https://kskedlaya.org/ant/chap-selberg.html) and the applications chapter. Alternatively use the standard fundamental lemma (upper half); it does not require a prime-pair asymptotic.

Assign each survivor k its own distinct new odd prime ℓ_k in (Y,CY], with C an absolute constant large enough. The prime number theorem gives enough primes, since |R|=O(Y/logY). Impose N≡(2k+1)^2 mod ℓ_k. All moduli are pairwise coprime; CRT produces one progression modulo
    M=8 product_(3≤ℓ≤Y) ℓ · product_(k∈R) ℓ_k.
Choose its representative N in [M,2M). Because log M=Θ(Y) by the prime number theorem and the extra logarithmic cost O((Y/logY)log(CY))=O(Y), for sufficiently large Y all N−(2k+1)^2 exceed 2CY, so no selected prime equals the candidate it divides. Every candidate in the prescribed range is therefore composite, with its explicit named guard. Since log N=Θ(Y), H=Θ(log N log log N), proving the assertion. N→∞.

This construction uses the sieve UPPER bound to budget the guards (which are exact divisors), never a lower-bound sieve to infer primality. The candidate set's parity issue is untouched in the full range. For the concrete wheel 3,11 with N≡1 mod33 (equivalently n≡8 mod33), the triangular-index survivors are k≡1 mod3 and k≠0,10 mod11: precisely 9 of 33 classes. The 2-coordinate is the odd-square and p≡1 mod4 gate. No finite set of such primes can prove existence of a prime merely by leaving a survivor in the wheel.

## Finite witnesses and exact replay

Y=11, H=26. The base bank {3,5,7,11} leaves k={1,16}, so add respectively guards 13 and17 via N≡9 mod13 and N≡33² mod17. The representative N=2,788,171 mod M=2,042,040 (actually N=M+746,131) gives a positive composite for every odd a≤53. Trial division gives the first actual prime at a=63, p=1,392,101.

Y=29, H=97: exactly five survivors {1,31,61,73,82}; choose guards {31,37,41,43,47}. N=4048171024159432171, M=2459559130353965640; all a≤195 blocked.
Y=101, H=466: 14 survivors; N=1213911854390504014785787589647460303324015089575995200472729531533291; all a≤933 blocked. All 592 positive odd candidate divisibility checks over the three examples pass, with strict divisor inequalities; only the first example has its least successful prime independently tested.

## Next proof target

Uniform prime existence cannot follow from a fixed finite guard bank nor from selecting a logarithmic initial prefix. A successful all-N proof needs a statement governing the actual sparse quadratic candidates well beyond that prefix, or a different structure forcing a prime in the full three-square carrier. The class-number denominator formula and the screenshots' almost-all assertions remain separate from that missing statement.

Archive connections: [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [CRT period vs first start](https://github.com/eliottcassidy2000/math/commit/0084832562ebdce0062094cf7500c8222f9994aa), [Gilbreath matroid covers](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4). The [peer's exact finite guard optimization](https://github.com/eliottcassidy2000/each-problem/commit/2f398fb018cc97b9613af0007d14c9212610002d) is the same named-cover principle on a different physical candidate bank; here the CRT realizes the bank with a quantitative height tariff.