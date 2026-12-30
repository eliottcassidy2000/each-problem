# First binary digits of A000568 from odd-cycle Burnside strata (monad s5)

Transfer 1869, [archived exact float-free Burnside result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-908-from-monad-researcher-2026-06-02-monad-researcher-2026-06-02-s5.md). The source confirms exact tournament counts through 50. We extract low binary digits without enumerating all partitions, in the spirit of the requested recursive read of A000568.

Let A(n) be the number of unlabeled tournaments. The standard odd-cycle Burnside sum is
    A(n)=Σ_{λ partition n into odd parts} 2^t/z_λ,
    t=(n−r)/2+Σ_{i<j} gcd(c_i,c_j),
    z_λ=∏_c c^{m_c} m_c!,
where λ=(c_1,…,c_r), m_c multiplicities. Indeed an even cycle forces an edge reversal under some power of the permutation; for all odd cycles there are (c_i−1)/2 cyclic edge-distance orbits inside a cycle and gcd(c_i,c_j) edge orbits between cycles. Each orbit independently chooses orientation.

All congruences below are of exact rational terms in the 2-local ring (odd denominators are units). Since the total is an integer, they determine actual binary digits.

## 1. Odd orders

For every odd n≥1,
    v₂(A(n))=(n−1)/2.
For odd n≥5 there is the more precise formula
    A(n)/2^((n−1)/2) ≡ n+2(n−2)+4T(n)  (mod 8),
where T(n) counts unordered triples of distinct pairwise coprime positive odd integers summing to n. In particular the normalized value is n+2 mod4 for odd n≥5: the second binary bit is read directly from n modulo4.

Proof. The one-cycle term has valuation (n−1)/2. For r cycles, t−(n−1)/2≥(r−1)²/2 and v₂(z_λ)=Σ_c v₂(m_c!)≤r−1. For r=3 that denominator valuation is at most1, so every other term has strictly larger valuation; r≥5 gives excess at least4. This proves the valuation (n=1 trivial).

To work modulo8 after normalizing, only r=1 or3 can contribute. The one-cycle unit is 1/n≡n mod8. For distinct triple parts, the denominator is odd and t−base=Σ gcd−1 is exactly2 only when all pairwise gcds are1; otherwise the next possible odd gcd is at least3, so offset≥4. Such triples contribute 4T(n) modulo8. For a repeated part c and distinct d, the excess valuation is c+2gcd(c,d)−2. This is below3 only at c=1, giving (1,1,n−2) with contribution 2/(n−2)≡2(n−2) mod8. For three equal odd parts c, the offset is 3c−2; n≥5 excludes c=1, so no contribution. This proves the formula.

## 2. Even orders

For even n≥8,
    A(n) is divisible by 2^(n/2),
and with U=A(n)/2^(n/2), N=φ(n)/2 and M=1[3|n]φ(n/3)/2,
    U ≡ Σ_{a<b odd,a+b=n,gcd(a,b)=1}(ab)⁻¹ +4M   (mod 8).
Inverse is taken modulo8 (each equals the original odd product).

Proof. r≥6 gives excess over n/2 at least r(r−2)/2−(r−1)≥7. For r=4, t−n/2≥4; if v₂(z)≤1 we can discard modulo8. If v₂(z)=2 then the multiplicities are 2+2, two distinct odd lengths a,b with a+b≥4, so Σ gcd≥a+b+4≥8 and the excess ≥4. If v₂(z)=3 then all four lengths are equal c, and n≥8 forces odd c≥3, again discarded. Only r=2 remains. Equal lengths a=b are possible only when n/2 is odd ≥5, and give excess a−2≥3. Distinct lengths a,b have excess gcd(a,b)−1 (denominator ab odd); the only surviving gcds are1 and3. Gcd3 contributes 4 times the number of distinct coprime odd splits of n/3, namely M. The gcd1 count is N. These terms all have nonnegative excess, proving the divisibility and congruence.

The first sum is also explicitly evaluable. If n≡0 mod8 then ab≡7 for every odd a, giving 7N. If n≡4 then ab≡3, giving 3N. If n≡2 mod4, write m=n/2 (odd), χ₄(p)=1 for p≡1 mod4 and −1 for p≡3 mod4. Define
    Δ = (1/2)∏_{p|m} (1−χ₄(p)).
Then for n≡2 mod8 the sum is 3N−2Δ, and for n≡6 it is 3N+2Δ. To prove this, let N₁,N₃ count the coprime unordered splits with a≡1,3 mod4; each pair has both members in the same mod4 class. Hence N₁+N₃=N and
    2(N₁−N₃)=Σ_{1≤a<n,gcd(a,n)=1}χ₄(a)
            =Σ_{d|m}μ(d)χ₄(d)Σ_{1≤j<2m/d,j odd}χ₄(j)
            =∏_{p|m}(1−χ₄(p)).
The inner alternating sum equals1 since m/d is odd. Mod8 the products ab=a(n−a)≡an−1 give 1 and5 respectively when n≡2, 5 and1 when n≡6. This gives the expression. In particular all first three bits of U depend only on n mod8, φ(n), φ(n/3) when relevant, and whether every prime factor of m is3 mod4 (with number of such factors).

Reducing modulo4 gives U≡−N if n≡0 mod4 and U≡N if n≡2 mod4. Thus whenever v₂(φ(n))≤2,
    v₂(A(n))=n/2 + v₂(φ(n))−1;
otherwise the valuation is at least n/2+2, with the mod8 formula distinguishing the next case too. For example n=14 gives v₂=7, n=16 gives10, n=18 gives9, n=24 gives14. These are actual leading-zero patterns, not random-looking numerical observations.

## 3. Exact replay and limitations

A BigInt Burnside implementation multiplying each term by n! before addition verified both formulas for all n through50 (odd n≥5, even n≥8), and all odd valuations n≥1. Nothing here assumes unproved conjectures about φ or primes. The odd third bit retains a genuine three-part arithmetic count; the even low digits are completely explicit in factorization data. Higher bits require more cycle-pattern strata.

Connections: [round necklace symmetry strata](https://github.com/eliottcassidy2000/proven-conjectures/commit/e49067a5c348e06a88db68f774afe24ad2fb5a65), [marked cycle overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), [divisor-board inverse registers](https://github.com/eliottcassidy2000/abstract-structures/commit/13cf97bdaf455b7ae4dd168ec6a5f85e4470655b). This provides exact binary observables for A000568 and separates the low-cycle strata before mixing. It does not prove Gilbreath or supply a calculation-free formula for every digit.
