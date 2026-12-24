# S298: Fermat-number receiver for primitive balanced preparation at exact dyadic targets

Source: [S298 marked preparation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/README.md), which ensures infinitely many primitive return words by a common multiplicative-order period. We give the entire primitive phase condition on a Fermat-indexed subfamily, and an all-rung density bound independent of factoring.

For root moved exactly one place (l=1), set r=m−2≥1, z=2^r. Its actual marked state has d=3+4z, q=1+2z, δ=2+z, and R^kNR (k≥1) returns t=2^k d+q−δ, b=3t+2δ. The tournament is strong and starts at exactly H=2^m+1. Since t odd, primitivity gcd(t,2δ)=1 is equivalent to
  gcd(2^(r−1)+1, 5·2^k+3)=1.
Indeed δ=2(2^(r−1)+1); modulo δ we have d≡−5 and q≡−3. This has periodicity 2(r−1) for r>1.

## Fermat-indexed exact test
Take r−1=s=2^a, m=s+3, F_a=2^s+1. Every prime p dividing F_a has exact multiplicative order ord_p(2)=2s, since 2^s≡−1 and the order divides 2s, a power of two. Neither 3 nor 5 can obstruct the gcd (if either divides F_a then 5·2^k+3 is a unit there).

Thus p contributes either no forbidden phase or exactly one forbidden phase modulo 2s; it contributes iff the unit −3/5 belongs to the order-2s subgroup. Equivalently, p|5^(2s)−3^(2s). Consequently
  **every k≥1 is primitive iff gcd(F_a, 5^(2s)−3^(2s))=1.**
This is an exact single modular exponentiation/gcd certificate, no factorization or enumeration over the 2s branches required. It certifies every physical return parameter simultaneously, not merely a first finite window.

For a≥2 (s≥4), p≡1 mod 2s implies p≡1 mod8, hence 2 is a quadratic residue mod p (standard supplementary law). Its order then divides (p−1)/2 so p≡1 mod 4s. Each distinct prime factor contributes at most one bad phase, regardless of its exponent. Thus among all 2s phases the number of bad ones is at most log(F_a)/log(4s+1). The primitive density is ≥1−log(F_a)/(2s log(4s+1)), tending to one even without Fermat primality.

Moreover, for a≥1, m=s+3 is odd and r=s+1 odd, so δ≡1 mod3, t≡−2^k−2 mod3 and b≡2 mod3. Balanced native-controller entry is precisely even k among primitive phases. Among the s even phases the primitive density is ≥1−log(F_a)/(s log(4s+1)) for a≥2. No matter how F_a factors, the legal balanced phase rate tends to one.

## A proper-factor obstruction
For s≥5 any bad phase yields a PROPER nontrivial factor of 2^s+1 by gcd with 5·2^k+3. Reduce k to j modulo s, with sign according to the half-period. If 2^s+1 divided 5·2^j±3, 0≤j<s, either j=0 gives a number of absolute value≤8, or j≥1 gives an odd positive number smaller than 3(2^s+1); its quotient must be one. In the +3 case, 5·2^j=2^s−2 forces j=1 and then 2^s=12, impossible. In the −3 case, 5·2^j=2^s+4 forces j=2 and then 2^s=16, outside s≥5. In particular any Fermat prime with a≥3 is all-k primitive. The converse is false: the modular gcd certificate may be one for composite Fermat numbers too.

## Exact replays
Direct enumeration of every k mod 2s at a=0,...,12 matches the gcd test; only a=2 has a forbidden phase, namely k=6 mod8, gcd17. At a=0,1 all phases pass. Separate exact modular exponentiation/gcd results for a=0,...,15 are [[0,"1"],[1,"1"],[2,"17"],[3,"1"],[4,"1"],[5,"1"],[6,"1"],[7,"1"],[8,"1"],[9,"1"],[10,"1"],[11,"1"],[12,"1"],[13,"1"],[14,"1"],[15,"1"]]; this proves all-k primitive physical return families through a=15, except the explicit a=2 phase, without assuming any unverified primality. Reproduce with BigInt modular repeated squaring for bases 5 and 3, exponent 2s, modulus (1<<s)+1, followed by Euclidean gcd. The direct enumeration tests consecutive powers of 2 mod that same modulus.

Archive roots: S263 infinitely independent Fermat response species, S252 Fermat lift budget, S292 primitive CRT avoidance. Fermat's S6064 two conjugate norm clocks and Hardy's S309 migrating coprime reference count show the same need to read a specific actual modular receiver. Here the order is exactly a power of two and the entire bad phase bank collapses into a single gcd.

No proof that there are exactly five Fermat primes, nor an unrestricted Chan–Pak proof. The target family and legal return geometry are inherited; the complete Fermat-phase criterion and near-one density are the new result.

### Additional exact replay
The same fast gcd check extended to a=16,17,18,19 (modulus at a=19 has 524,289 bits). All four gcds equal 1, so all k are certified on every rung a=0,...,19 except a=2's single excluded phase. No primality assertion follows.
