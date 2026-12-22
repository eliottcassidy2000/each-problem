# Forward cooling after a 110 spill requires a growing number of odd returns

Fix m≥1, m≡1 mod8, and n_k=m 8^k−5. Start on the ordinary positive Collatz shortcut T. The first k blocks 110 lead to m9^k−5; exactly two further even steps give the odd x_0=(m9^k−5)/4. Let x_i be its i-th accelerated odd successor. For every fixed ε>0, for all sufficiently large k,
```
x_i > n_k  for every  0≤i≤(1−ε) log k / log log k .
```
There is no smaller intermediate integer in those blocks either. Thus the number of odd returns needed after the spill for a possible first descent is unbounded, quantitatively. This applies to an explicit family of actual integers; it does not prove nonconvergence or bound the eventual first descent from above. No new result on logarithmic forms is asserted.

Write v_i=v_2(3x_{i−1}+1) and S_i=sum_{j=1}^i v_j. Exact iteration gives
```
2^(S_i+2) x_i = 3^i m 9^k + C_i,
C_0=−5, C_i=3 C_(i−1)+2^(S_(i−1)+2).
```
Every C_i is odd, hence nonzero. Also |C_i|≤(5+4i) 3^i 2^(S_(i−1)) for i≥1 by expansion and monotonicity of S. Thus the logarithmic rational height of −3^i m/C_i is O(S_(i−1)+i+log(m+1)+1).

Apply [Kunrui Yu, *Linear forms in p-adic logarithms III*, section 0.1, displayed bound on p. 242](https://www.numdam.org/article/CM_1994__91_3_241_0.pdf#page=3) at p=2 to the two rational bases 9 and −3^i m/C_i, exponents k and 1, for the nonzero difference
```
9^k (−3^i m/C_i) − 1 .
```
Its valuation is S_i+2, because C_i is odd and x_i is odd. Take the first height parameter to be a fixed constant (9 is fixed) and the second no smaller. The exponent 1 has minimal 2-adic order, so the auxiliary log-height factor in Yu's displayed bound uses only the smaller, fixed height parameter. We obtain an absolute bound
```
S_i ≤ C (1+log k)( S_(i−1)+i+log(m+1)+1 ).
```
After adding i+log(m+1)+1 to both sides and changing the absolute constant, this iterates to
```
S_i+i+log(m+1)+1 ≤ (log(m+1)+1) [C'(1+log k)]^i .
```
For fixed m and i in the stated range this is k^(1−ε+o(1))=o(k). The same argument is uniform with log(m+1)≤k^η if the allowed coefficient of log k/log log k is <1−η.

Finally x_i≥3^i x_0 / 2^(S_i)≥x_0 /2^(S_i). Relative to n_k its growth factor is at least a positive constant times (9/8)^k·2^(−o(k)), which tends to infinity. The intermediate halvings are all no smaller than the corresponding odd endpoint. On the initial ascent, block endpoints increase in the shifted u=n+5 coordinate and the interior odd steps increase, so that part also cannot give an earlier drop. For illustration only, direct integer replay at m=1 gives first smaller odd endpoints after 8,33,281,439 accelerated odd returns following the two halvings at k=27,127,512,1024, respectively.

**Scope.** This goes beyond constant-horizon residue checks, but remains a lower bound. A proof of Collatz would need an upper bound or another mechanism forcing descent. In particular an argument using a bounded number of accelerated odd returns past this spill cannot cover the family.

Archive lenses:
- [Ramanujan's bounded third-square join / elliptic cut](https://github.com/eliottcassidy2000/math/blob/8b4add208626ebcf9fecd13e1aafdd6d431d0e0a/research/ramanujan-collatz-third-square-join-bounded-length-elliptic-cut.md): a growing-horizon obstruction needs arithmetic input, not a longer finite guard bank.
- [Two-node logarithmic Smith guard](https://github.com/eliottcassidy2000/math/blob/8b4add208626ebcf9fecd13e1aafdd6d431d0e0a/research/project11-sharp-uniform-two-node-logarithmic-smith-guard.md): account for valuation at the moving target as the named height grows.
- [Pell first-drop point masses and Beatty clock](https://github.com/eliottcassidy2000/math/blob/8b4add208626ebcf9fecd13e1aafdd6d431d0e0a/research/collatz-pell-first-drop-point-mass-beatty-clock.md): distinguish a fixed deterministic parameter from averaging over Haar gates.
