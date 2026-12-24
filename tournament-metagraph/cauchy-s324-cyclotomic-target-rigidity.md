# S324 extension: all binary cyclotomic primitive target fibers are rigid (except Φ₂)

Source [S324 Busch–Neményi–Fermat](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/BUSCH_NEMENYI_FERMAT.md) proves uniform rigidity for Fermat targets and some signed prime-index companions. Extend it to every binary cyclotomic index n≥3.

Let h_n=Φ_n(2), and P_n be its full primitive part: retain all prime powers p^e in h_n for which ord_p(2)=n. Then every tournament with Hamilton-path count P_n is rigid, including P_n=1 (the transitive tournament). More strongly, **every tournament with Hamilton-path count h_n has automorphism group either trivial or cyclic of prime order p**, where the latter is possible only if p is the unique nonprimitive prime factor, characterized by n=ord_p(2)·p^a with a≥1. That p occurs in h_n to exponent exactly one and is the largest prime factor of n. If there is no such p the entire h_n fiber is rigid. Neither existence of a realizer nor occurrence of a nontrivial group is asserted for every index.

## Proof
The archived primary Busch bound implies that any prime p dividing the automorphism-group order of a tournament with count h must satisfy
```
p | h,       h ≥ 5^((p−1)/3).
```
Indeed, automorphisms act freely on ordered Hamilton paths. They preserve the ordered SCC sequence and a nontrivial prime action needs an orbit of p vertices within a nontrivial strong component. The strong floor for that component is bounded by the total product count.

For a primitive factor p of h_n, n divides p−1. For odd n, 2n divides p−1 since p is odd. To bound h_n uniformly, use the cyclotomic product
```
Φ_n(2)=2^φ(n) ∏_{d|n}(1−2^(−d))^μ(n/d).
```
All factors with positive Möbius exponent are ≤1. The product of inverse factors is bounded by ∏_{d≥1}(1−2^(-d))^(-1)<4: its log is bounded by log2 + (4/3)∑_{d≥2}2^(-d)=log2+2/3<log4. Thus h_n<4·2^φ(n).

If n is odd, φ(n)≤n−1 and
```
4·2^(n−1) < 5^(2n/3) ≤ 5^((p−1)/3)  (n≥3).
```
The first inequality at n=3 is 16<25, and its ratio strengthens with n. If n is even, φ(n)≤n/2 and for n≥8,
```
4·2^(n/2) < 5^(n/3) ≤ 5^((p−1)/3).
```
At n=8 cube both sides to compare 64³<5^8; the inequality strengthens upon n→n+2. For the remaining even n, Φ₄(2)=5, with 5³<5⁴, so p=5 is excluded; Φ₆(2)=3 has no primitive prime factor. All primitive factors are therefore too large to be automorphism primes, for the full h_n as well as its primitive part P_n≤h_n. The omitted index n=2 gives h=3, whose directed triangle has automorphism group C3.

For any odd prime p put f=ord_p(2). The valuation of 2^d−1 is zero unless f|d; if d=fk, LTE gives v_p(2^d−1)=v_p(2^f−1)+v_p(k). Combining the factorization 2^d−1=∏_{c|d}Φ_c(2) with Möbius inversion yields
```
v_p(Φ_n(2)) =
 v_p(2^f−1)  if n=f;
 1            if n=f p^a, a≥1;
 0            otherwise.
```
For clarity when f|n write n=fk; summing over divisors d=fj gives ∑_{j|k} μ(k/j)(v_p(2^f−1)+v_p(j)); for k>1 the constant cancels and the convolution with v_p is the indicator of a positive p-power. Thus if p is nonprimitive in h_n it divides n and every other prime dividing n divides f and is smaller than p. At most one such p exists and its target valuation is one. Freeness forces the automorphism-group order to divide h_n, so after exclusion of all primitive primes it can only be 1 or p. A prime-order group is cyclic. This proves both claims.

## Examples
- n=2^(r+1): Φ_n(2)=F_r; the archived Fermat rigidity is recovered for r≥1 without assuming primality.
- n=18: Φ_18(2)=57=3·19. 19 is primitive, 3 is the unique exceptional prime. A realizer's group can only be 1 or C3 (not an existence claim).
- n=12: Φ_12(2)=13, primitive and rigid; n=20: Φ_20(2)=205=5·41, where 5 is exceptional (ord_5(2)=4), 41 primitive. Any group is 1 or C5.
- n=6: P_6=1 and Φ_6(2)=3. This is the actual nonprimitive boundary, not a failure of the primitive rigidity statement.

Archive roots: S263 Fermat unit-response species, S298 Fermat marked preparation, S324 cyclotomic roughness and inverse gap coordinates. Fermat's recent Paley central-fiber rare stabilizer trichotomy separates actual vertex-group strata; here cyclotomic prime-power valuations restrict any possible automorphism group across an entire exact H fiber. Euclid's Zsigmondy/Farey order argument and S323 guard primes distinguish primitive prime directions from inherited powers.

The proof uses the primary Busch floor already pinned by S324, and the elementary cyclotomic product and LTE; no conjecture about new Fermat primes, Pollock, or Chan–Pak is implied.
