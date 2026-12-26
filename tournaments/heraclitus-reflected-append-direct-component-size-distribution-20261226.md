# Reflected append graph: complete direct-component size law

Extend the independently confirmed direct quotient of [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798300961813069) and [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798300978137719), which retains 1242/1339 of addresses asymptotically. The complete asymptotic component-size generating function (normalized by all raw addresses) is
```
P(z) = (9z/32) [ (64/103)(4/3 + 64/(55-7z))
               + (8/13)(4/3 + 8/(7-z)) ].
```
Thus P(1)=1242/1339, P'(1)=1, and the singleton coefficient is exactly 333/385. For j>=2 the coefficient of z^j is
```
(9/32)(64/103)(64/55)(7/55)^(j-1)
 + (9/32)(8/13)(8/7)(1/7)^(j-1).
```
This distinguishes a direct connected component from any equal-center class joining separate components; the latter can be larger.

## Marked cut model

Use the peer's full reflected word: k symbols, each with independent uniform high/low type and binary parity bit b_i; boundary bits b_0,b_(k+1) independent. Cut i reads s_i=b_i+b_(i+1) in {0,1,2}. A direct equal-height edge from a<b exists iff the next symbol at a is high and s_a=s_b. Thus a cut survives as the first vertex of a component exactly when no earlier cut of its same s was high. If it survives and its next symbol is low (or it is the final cut), its own component is singleton. If it survives and its next symbol is high, its component consists exactly of itself and every later cut with the same s. Earlier low vertices are isolated, so they do not join that component.

Let pi=(1/2,1/2), M_s[a,b]=1/4 if a+b=s, 1/2 otherwise, J_s[a,b]=1/2 if a+b=s, zero otherwise. Then pi M_s^i J_s is the row distribution weighted by survival when reading the cut i. Let A_s(z)[a,b]=(1/2)z^[a+b=s] to count later occurrences in its component.

For length weight t=1/4, sum over every i>=0 and every suffix length l=k−i>=0. A final cut (l=0) contributes z; when l>=1, a low type contributes z/2 and a high type contributes (z/2)A_s(z)^l 1. All types/unstopped bits are iid in the leading address law from the peer's hyperbola computation. Summing both geometric series gives total component generator
```
(9/16) sum_s pi (I-t M_s)^(-1) J_s (z/2)
    [ (1/(1-t)) I + (I-t A_s(z))^(-1) ] 1
```
where 9/16 is the primitive-base density. For s=0, prefix row is (32/103,0) and the first row sum of the second inverse is 64/(55-7z); s=2 is the mirror. For s=1 the prefix row is (4/13,4/13) and both row sums are 8/(7-z). This yields P exactly.

The series is absolutely convergent for |z|<=1, and differentiation through z=1 is allowed by the geometric length weights and component size<=k+1. The same primitive-word hyperbola counting as the original direct quotient justifies the leading-asymptotic transfer; for any fixed size, contributions are bounded by raw word addresses, and the geometric tail of the length distribution makes truncation harmless.

In particular the actual proportion of all addresses in nonsingleton direct components is 52/385≈13.5065%, while the duplicate loss is 97/1339≈7.2442%. They are different notions of collision exposure. The remaining signed-invariant quotient and inter-word collisions are separate.
