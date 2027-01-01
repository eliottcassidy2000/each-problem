# Three distinct split primes are necessary for a doubly-primitive positive taxicab number

Source: [THM-463, kind-pasteur S1 cubic lens](https://github.com/eliottcassidy2000/math/blob/8eb7757b8b490ab96d5596f7d6daaf0640ffabb1/01-canon/theorems/THM-463-two-cube-representations-are-a-divisor-property-on-the-split-axis.md). The archived divisor criterion and inert-confinement theorem have a sharper prime-power allocation. They give a structural, non-enumerative proof of the smallest doubly-primitive positive taxicab number, independent of the classical finite Ta(2) search.

For coprime positive x,y put d=x+y, m=x²−xy+y², n=dm. Then gcd(d,m)=gcd(d,3) exactly, because m=d²−3xy and gcd(d,xy)=1. Hence every split prime power p^a in n, p≡1 mod3, lies wholly in one of d or m. Inert prime powers lie wholly in d by THM-463. The ramified prime is also exact: if 3 divides n, then v_3(n)≥2 and v_3(d)=v_3(n)−1, v_3(m)=1. This follows because 3|m iff 3|d and primitivity gives v_3(m)=1 then.

Write n=δ L Π_i P_i with δ=1 if 3∤n, δ=3 otherwise; L contains all inert prime powers and 3^(v_3(n)−1) when applicable, and the P_i are the distinct full split prime-power blocks. Every primitive representation corresponds to a subset J with
d=L Π_(i∈J) P_i.
There are only 2^r candidate divisors for r distinct split primes, instead of τ(n). The actual candidate test is still THM-463's integral square criterion; full allocation alone does not guarantee a representation.

For positivity, n<d³≤4n: the lower inequality is strict since xy>0, and the upper comes from the discriminant. Hence the accepted subsets J form an antichain: strict inclusion multiplies d by at least 7, while the entire allowed interval of d has ratio at most 4^(1/3)<2. In fact complementary accepted subsets are impossible if n≥16: their divisors would satisfy d₁d₂=L n/δ, so
(L n/δ)^3 = (d₁d₂)^3 ≤16 n²,
thus n≤16(δ/L)^3≤16. The last inequality holds since L≥1 if δ=1, and L≥3 if δ=3.

If r≤1 an antichain has size ≤1. If r=2 an antichain of size two must consist of the two singleton subsets, which are complementary; n≥7·13>16 excludes them. Therefore a doubly-primitive positive taxicab number necessarily contains at least THREE DISTINCT split primes, even allowing arbitrary inert content or a ramified factor. Consequently n≥7·13·19=1729. Both pairs (1,12) and (9,10) are coprime and attain this bound. This proves the least doubly-primitive positive taxicab number is 1729 using only the prime allocation and positivity, no exhaustive search. It strengthens the precise structural content of the archival 1729 bridge.

For any n, the number of primitive positive representations is at most binom(r,floor(r/2)) by Sperner's theorem (or its usual permutation-chain proof). The additional complementary-pair exclusion is a separate constraint; no claim of attaining the Sperner bound is made.

This does not prove the minimum among all positive representations with nonprimitive pairs by this argument alone, nor a general higher-taxicab classification. Signed cube representations need not obey the antichain interval.

Archive lenses: [actual split-axis criterion](https://github.com/eliottcassidy2000/math/commit/8eb7757b8b490ab96d5596f7d6daaf0640ffabb1), [Sidon seam and repeated pair](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [named shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Here the two norm factors share only the ramified prime, which yields a Boolean allocation rather than independent exponent choices.
