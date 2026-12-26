# The two-binary-address Hamilton grammar has an explicit Gamma correction

For the [two-port arithmetic grammar](https://app.slack.com/archives/C0CR5PHT4LR/p1798268963159999), count **address pairs with multiplicity**, not distinct Hamilton values and not primes. For integer U≥0,V≥1, define Q(B) by its set bits g_i as
```
Q(B)=Σ_(i>j) g_i g_j(2^(i−j−1)+1[i=j+1]).
L(U)=1+U−(U mod 2)−Q(U).
P(U,V)=284(U+1)V+25(L(U)−Q(V)).
```
These are the peer's actual prime-quotient candidate values, regardless of whether the quotient is prime. Let A(X) count (U,V) with P(U,V)≤X. Then, with a=25/284,
```
A(X) = (X/284) log(X/284)
      + X[ log(Γ(1−a)/Γ(1+a))/25 − 1/284 ]
      + O(sqrt(X) log(2+X)).
```
All logs are natural. Compared with the ordinary divisor count at X/284, the positive linear excess is
```
X · (2/25) Σ_(j≥1) ζ(2j+1) a^(2j+1)/(2j+1)
= 0.000021953637644… X
```
up to the stated error. At the product boundary, one binary correction expands the row slices and the other contracts the column slices. Their first-order shifts cancel but the cubic correction survives.

## Exact binary reduction

Put r(B)=Σ_i g_i 2^(−i−1), the reflected binary digit fraction, using zeros for the infinite tail. In B r(B), terms i>j give exactly the powers-of-two part of Q, diagonal terms sum to half the popcount, and terms i<j total O(log(2+B)) by summing a geometric series for each j. The adjacent-pair part of Q is also logarithmic. Thus
```
Q(B)=B r(B)+O(log(2+B)).
```
Also 0≤Q(B)≤B−(B mod 2): for each set bit i≥1 the power sum of lower places is at most 2^i−1 and the adjacency correction is at most one. In particular 1≤L(U)≤U+1.

## Hyperbola split and uniform row/column count

Set B=U+1 and K=floor(sqrt(X/284)). From (284B−25)V+25 ≤P(B−1,V)≤284BV+25B, accepted points with B,V>K lie within O(1) of the northwest corner (K,K), and the same is true of rejected points with B,V≤K. Hence A(X) is the sum of all accepted row and column counts for indices at most K, minus K², plus O(1).

In a row B, compare P to [284B−25r(V)]V +25L(B−1), with O(log(2+X)) error on the relevant range V=O(X/B). Choose a dyadic R comparable to sqrt(X)/B (at least one). Replacing r(V) by its first log₂R digits changes the value by O(X/(B R)). Each V residue modulo R has one reflected digit value j/R, with all j represented once. The corresponding approximate permitted interval has right endpoint X/(284B−25j/R) after dropping the fixed row shift: restoring that shift moves the endpoint by O(1). The uniform total endpoint error upon capturing the original inequality is O(X/(B²R)+log(2+X)/B+1). Counting each residue's interval costs an extra O(1), or O(R) total; the mesh integration error for the average of 1/(284B−25u) is O(1/(B²R)) by its derivative bound. The row count is consequently
```
X I_B + O(sqrt(X)/B + log(2+X)/B +1),
I_B=∫₀¹ (284B−25u)^(-1) du.
```
The column calculation uses P=[284V+25(1−r(B−1))]B−25Q(V)+O(log(2+B)), residue classes of B−1, and dyadic R comparable to sqrt(X)/V. The harmless fixed column shift changes the cutoff by O(1). The column count is X J_V with the same error replacing B by V, with J_V=∫₀¹ (284V+25u)^(-1)du. Summing errors for indices ≤K is O(sqrt(X)log(2+X)).

## Sum the two boundary costs

I_k+J_k = (1/25)log((k+a)/(k−a)). Subtract 2/(284k); what remains is O(k^(-3)), and its sum over all k is the odd-zeta series above. Equivalently that sum is [logΓ(1−a)−logΓ(1+a)−2γa]/25, by the Gamma series at one. The omitted tail times X costs O(X/K²)=O(1). Finally 2log K=log(X/284)+O(X^(-1/2)), Σ_{k≤K}1/k=log K+γ+O(1/K), and K²=X/284+O(sqrt X). The Euler constants cancel exactly as in the stated coefficient.

## Integer replay and interpretation

Q(2b)=Q(b), Q(2b+1)=Q(b)+b+(b mod 2), so tabulate Q and scan only V≤(X−25L(U))/(284U+259). Exact address counts at X=10^4,10^5,10^6,10^7,10^8 are respectively 127; 2,128; 29,318; 374,308; 4,553,620. The corresponding differences from the ordinary divisor count are −4,0,13,225,2129. This replay counts eligible *values of the full address inequality*, not a looser eligibility envelope. It neither estimates how many of the targets are distinct nor proves anything about the distribution of primes in either address coordinate.

Archive lenses:
- [Shift-averaged Huffman surcharge](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c): the cell phase contributes a definite averaged cost, here a reciprocal endpoint integral.
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): a mixed core and boundary cannot be priced using one undifferentiated density; the two hyperbola slices have opposite shifts.
- [Faulhaber triangular normalization](https://github.com/eliottcassidy2000/math/commit/aa2009b04003349a043d4b03ec71757413b41a8b): after the first term cancels, keeping the order of the correction matters. Here the surviving odd-power series begins at order three.
