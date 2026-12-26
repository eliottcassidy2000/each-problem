# A genuinely varying-cost Collatz macro family excluded by weighted Mahler

For every integer m≥2, use two parity words P₀=110 and P₁=1^(2m)0^m. Their native lengths and odd counts are (3,2) and (3m,2m); the physical forward affine slopes are 9/8 and (9/8)^m, both strictly above one. Take the fixed word beginning in 1 of the **nonuniform** substitution
```
0 → 1,
1 → 1 0^(m(m−1)).
```
No rational positive integer seed, and indeed no rational 2-adic seed with this parity tape, can follow the prescribed macros. Every finite prefix nevertheless occurs for infinitely many positive integer seeds. This differs from equal-cost binary words or the uniform affine-column ternary construction; neither equal macro costs nor uniform ordinary substitution length is used.

## Weighted coordinates

Give symbol 0 weight 1 and symbol 1 weight m. Both images scale weighted length by m (ordinary symbol counts are not scaled uniformly). For the infinite fixed word, let F(z) be the series with a 1 at each **weighted position** where a symbol 1 begins, and zero otherwise. Let G₀(z) mark the starts of zeros. Since the occupied intervals are of lengths 1 or m and tile the weighted ray,
```
G₀(z)+(1+z+⋯+z^(m−1))F(z)=1/(1−z).
```
Each substitution image has exactly one symbol 1 and it is at the first position. Therefore F(z)=G₀(z^m)+F(z^m), i.e.
```
F(z)=1/(1−z^m) − (z^m+z^(2m)+⋯+z^(m(m−1)))F(z^m).
```
Its coefficient sequence f is zero off multiples of m. For sufficiently large n, f_(mn)=1 if n≡0 mod m; if r=n mod m is nonzero then f_(mn)=1−f_(n−r), since among the preceding m−1 indices just n−r is divisible by m. In particular all sufficiently large multiples of m² have coefficient one.

No eventual period P>0 is possible. The infinitely many ones and support on multiples of m force m|P. Write P=mq and compare f_(mn) and f_(m(n+q)). If q is nonzero mod m, take n divisible by m and choose n+q−(q mod m) divisible by m²; these coefficients are 1 and 0. Thus m|q. Comparing the same identities at n≡1 mod m now shows that q is itself an eventual period on multiples of m and hence everywhere. Infinite descent on P is impossible. By [Fatou's theorem, with proof in Borwein–Coons](https://arxiv.org/abs/0806.1563), the bounded integer-coefficient nonperiodic F is transcendental over Q(z). (A rational generating function with coefficients in a finite set gives an eventually periodic recurrence state.)

## Exact seed and specialization

Write α=8/9. The inverse affine macro maps are x↦αx−c₀ and x↦α^m x−c₁, with c₀=5/9 and c₁=1−(4/9)^m. Sum the inverse carries at their weighted positions, using convergence in Z₂. The unique seed is
```
−5 − [c₁−5(1−α^m)]F(α).
```
The bracket is nonzero: it compares the inverse carries of P₁ and m copies of P₀, which are distinct parity words of the same total length and odd count. Their first different bit gives distinct accepted residue classes modulo 2^(3m) (or check the displayed constants directly). For m=2, P₁=111100, φ(1)=100, and the seed formula reads −5+(20/81)F(8/9).

If F(α) were rational, its scalar functional equation would imply rational values at all α^(m^j), of rational logarithmic height O(m^j): the coefficient of F(z^m) is nonzero at these arguments (its monomials have distinct 2-adic valuations), and the height cost of each backwards solve is O(m^j), summable geometrically up to the given iterate. Choose a nonzero auxiliary polynomial over Q of bidegree at most (D,D) cancelling the first (D+1)^2−1 Taylor coefficients of its composition with F. A nonzero choice exists by linear algebra, and the composition cannot vanish identically by transcendence of F. At α^(m^j) its rational logarithmic height is O(Dm^j)+O_D(1), while its 2-adic valuation is at least 3[(D+1)^2−1]m^j+O_D(1) for sufficiently large j, by the first nonzero Taylor term. The rational height bounds the absolute 2-adic valuation (up to the fixed factor log 2), a contradiction for large fixed D. Thus the seed cannot be rational. Prepending any finite parity word preserves rationality of the seed by its invertible rational affine map.

This is an obstruction for weighted-uniform substitutions with this exact scalar reduction, not for arbitrary variable-cost controls and not a convergence proof.

### Archive links
- [Separated density route](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4007-L4011): separate the coordinate that supports iteration from the misleading ordinary scale.
- [Composite descent can fail despite a good nearby prime case](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26163-L26172): use the actual weighted substitution, not an inference from the number of symbols in each word.
- [Cover core versus star-peeling audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58080-L58090): keep distinct proof responsibilities separate; the parity-address uniqueness is not the rational-value exclusion.
