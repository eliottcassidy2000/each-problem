# All-suffix denominator responses distinguish every marked valuation word

Source: [S101 continuation state and symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session101_denominator_connections_20261029/continuations/CONTINUATION_STATE_AND_SYMMETRY.md). Its finite-menu residue responses are exact, but it explicitly leaves the minimal all-suffix denominator quotient unidentified. This theorem closes that quotient for a fixed odd multiplier b>=3 and unrestricted positive-valuation suffixes.

For a nonempty word u write its affine map F_u(x)=(A_u x+C_u)/B_u, A_u=b^k, B_u=2^H. Its reduced fixed-point denominator is
d(u)=|B_u-A_u|/gcd(C_u,B_u-A_u).
There is never a zero rational gap. Appending a suffix v means actual composition F_v∘F_u followed by reclosure, not forwarding the old periodic source.

**Theorem.** If two nonempty words u,w have d(uv)=d(wv) for EVERY finite positive-valuation suffix v, then u=w. In fact suffixes using only letters1 and2 together with repetitions of u suffice to separate any two marked states. Thus no nontrivial exact denominator-only quotient is closed under the full suffix grammar, at fixed b.

## The finite-field separator
For an odd prime p not dividing b, all affine maps reduce to invertible affine maps of F_p. The semigroup of positive words in f_1(x)=(bx+1)/2 and f_2(x)=(bx+1)/4 is a group: on a finite set, the inverse of each permutation is some positive power of it. This group contains the scaling S(x)=2x=f_1∘f_2^(-1), and the translation by 1/2, namely S∘f_1∘S^(-1)∘f_1^(-1). Indeed conjugation doubles the intercept of f_1 while keeping its slope; composing with its inverse subtracts the original intercept. Therefore it contains all additive translations modulo p, by iterating that nonzero shift. Every inverse F_u^(-1) is also a positive word in f_1,f_2, since f_a=S^(-(a-1))∘f_1 for every a>=1. This supplies a finite constructive positive-valuation suffix for each required group element, without an assumption of random phase reachability.

Case 1: distinct rational slopes A_u/B_u and A_w/B_w. Choose an odd p not dividing b or the nonzero cross difference A_u B_w-A_w B_u; there is such a prime. Let the suffix v reduce modulo p to translation by 1/2 composed with F_u^(-1). Then F_v∘F_u has slope one and nonzero intercept modulo p; equivalently p divides its closing gap and does not divide its carry. Thus p divides d(uv). But F_v∘F_w has slope different from one modulo p, so p does not divide its closing gap and hence does not divide d(wv). This distinguishes the responses.

Case 2: equal rational slopes. Since b is odd>1 and B a power of two, equality forces equal k and H and hence A_u=A_w, B_u=B_w. If C_u differs from C_w, choose odd p not dividing b or their difference. Use v reducing to F_u^(-1). Both composed slopes are one and their closing gap is the same actual integer Delta. The first carry vanishes modulo p, the second does not, since their difference is the unit A_v times (C_u-C_w). Therefore v_p(d(uv))<v_p(Delta)=v_p(d(wv)). This separates even though both unreduced denominator gaps are identical. If C_u=C_w, the source's exact carry decoder reconstructs all valuation letters from k,H,C and hence u=w.

The constructions yield finite words, since inverses of the two generating permutations can be implemented by positive powers with exponent at most p(p-1)-1 (the full affine group order is p(p-1)); no efficient short-word bound independent of the inputs is asserted.

## Boundaries
The separator works for the full unrestricted suffix grammar. It may use many letters, and the resulting periodic source need not be positive or integral; requiring such guards changes the grammar and might allow a smaller quotient. This theorem does not turn a denominator into a descent function and proves no new cycle exclusion. Instead it shows that arbitrary future denominator information is as discriminating as the entire marked word, despite a single closed denominator usually losing most of that information.

The S101 rotations 133,331,313 with 175/175/7 were a finite hostile; the S100 eventual-root ternary divisibility obstruction, S89 aligned pair residual transports, and S95 CRT shared-source kernels supply three exact analogies. Here affine-group inverse and translation furnish the actual separating operation, rather than an assumption that equal marginals can be recombined.
