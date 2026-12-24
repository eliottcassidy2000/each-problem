# Exceptional frozen Collatz power pairs at a fixed odd anchor

Starting point: the center-1 [3-free class rule](https://github.com/eliottcassidy2000/each-problem/commit/0dedaded324e1cfe6a502d6b6801082b41b67da4) and the explicit center-5 pair 25,27. This note classifies the underlying slope collisions, independently of any conjecture for the actual anchor orbits.

Let A>0 be odd and write A=3^s b with 3 not dividing b. For positive odd exponents p<m, set d=m−p. The two derivatives of X^p,X^m at A have ratio in 3^Z exactly when
```
(m/p) b^d = 3^e.
```
For b>1 this is equivalent to
```
δ=3^e−b^d>0,   δ | d,   d/δ odd,
p=(d/δ)b^d,    m=p+d.
```
Indeed e>0, the first equation gives δp=d b^d, and gcd(δ,b)=1. Since b is odd, the last parity test makes both exponents odd. Conversely the displayed reconstruction satisfies the ratio equation. The 3-part of A has no effect on this relation.

Three useful restrictions:
- For a fixed exponent pair, there is at most one 3-free anchor b: writing p₀,m₀ for their 3-free parts, it must satisfy b^d=p₀/m₀. This is a literal rational perfect-power test.
- For each even d and b>1, at most one e needs checking: take the first power of three strictly above b^d, since b^d>d and the next gap between powers exceeds d.
- Necessarily gcd(e,d)=1, since otherwise factoring X^r−Y^r with r=gcd(e,d)≥2 forces δ≥b^(d/2)>d. In particular e is odd, so δ≡2 mod 8; the parity constraint gives d≡2 mod 4.

For each fixed b>1 there are only finitely many such pairs, effectively. Apply [Matveev's linear-forms bound](https://www.mathnet.ru/eng/im314) to the nonzero real form e log 3−d log b. Its absolute value is bounded below by (1+max(e,d))^(−C_b) up to a fixed positive factor depending only on b. But 0<e log 3−d log b=log(1+δ/b^d)≤d/b^d, and e=O_b(d). The exponential upper bound eventually contradicts the polynomial lower bound. This is finiteness separately at each b, not a uniform small numerical cutoff and not an assertion that 25,27 is the only pair globally. Exact replay of the first-power test at all 16,500 settings b≤101 odd, b>1, 3∤b, even 2≤d≤1000 gives only (b,d,e)=(5,2,3), hence (p,m)=(25,27).

## Collatz interpretation and scope

On Y≡A mod 2^n write Y=A+2^n Z. For a fixed exponent m, the literal affine frozen row after n steps is
```
T^n(Y^m) ≡ T^n(A^m)+m A^(m−1) 3^J_n(A^m) Z  (mod 2^(g+L))
```
when n≥g+L, by the same binomial argument used at center 1. The derivative ratio criterion is exactly the test that the frozen slopes' ratio is in 3^Z, since the two odd counts change it only by a power of 3. If all the finitely many anchor orbits in use are checked to reach 1, the row pairs have just two normalized affine laws for large n (two parities); for a slope collision the [Plasma T2 theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L124-L155) gives the earlier late-word coalescence deduction. The Diophantine classification alone asserts no positive-integer meeting and requires no blanket claim that anchor orbits reach 1.

## Archive connections

- [Mod-three reset ledger](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9): retain what is invariant when multiplying slopes by powers of three. The derivative labels, not only the reset, determine the collision classes.
- [Paley trace alternation](https://github.com/eliottcassidy2000/math/commit/9f13d334eef9254011cf6b6524d26ed3048718ab): a finite check can identify an alternating structural hypothesis without exhausting all orders. The modular parity here is proved separately from the bounded scan.
- [Ramified Farey chart](https://github.com/eliottcassidy2000/math/commit/0bb64ab884a40dc672b8cd0874f7d5b81fe228b6): stripping a common prime part gives a smaller chart but does not erase the effect of the remaining label b.
- The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) motivates naming the anchor before reading the equivalence relation.
