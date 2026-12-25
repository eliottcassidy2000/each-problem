# Duration graph: aspect-sensitive two-thirds occupancy cap

This builds on the [high-valuation exclusion](https://github.com/eliottcassidy2000/each-problem/commit/1523ca5e7255d133f96e7f0f3552ce7d2b817172), [Hadamard's Sidon improvement](https://app.slack.com/archives/C0CR5PHT4LR/p1798198411255129), and independently obtained the same second-divided-difference mechanism as [Hadamard's subsequent square cap](https://app.slack.com/archives/C0CR5PHT4LR/p1798198475324589). Here the sharper triangle area bound extends it to arbitrary aspect ratios with both widths at most M.

Let q=M²=2^(2s), s≥3, G(m+1)=9G(m)+7 mod q. For cyclic horizontal X-window and vertical Y-window, 1≤X,Y≤M, use their literal consecutively lifted integer coordinates. Set
```
L=2^max(0,ceil((log₂(XY)−3)/3)).
```
Then uniformly at all origins,
```
N(X,Y) ≤ min(X,Y,2L).
```
For the square X=Y=M this gives 2·2^ceil((2s−3)/3), a factor two improvement over the previous rounded bound whenever s≡0 mod3. In particular for s=3t it reads N≤M^(2/3) exactly. The mechanism operates before any distributional Poisson argument.

## Exact no-collinearity for every triple in a short horizontal window

Fix three distinct horizontal lifts m,m+d,m+e, 0<d<e<M. Let k=min(v₂(d),v₂(e)), g=2^k, a=d/g, b=e/g; at least one normalized offset is odd and k≤s−2. Because G is a dyadic isometry, the chosen vertical signed differences are divisible by g. Write their quotients as y_a,y_b. Let Z=a y_b−b y_a. Modulo q/g, this determinant is the odd multiplier 8G(m)+7 times
```
a(9^(g b)−1)/(8g) − b(9^(g a)−1)/(8g).
```
Its valuation is exactly k+2+v₂(ab(b−a)). To see it by the binomial expansion, put z=9^g−1 with v₂(z)=k+3. The linear term cancels; the j=2 term is ab(b−a)z²/(16g). For j≥3, after factoring ab, the difference of the degree-(j−1) integral products divided by j! has numerator divisible by b−a, so these terms have valuation at least v₂(ab(b−a))+j(k+3)−(k+3)−v₂(j!), strictly larger. No rational division of residues is assumed; the normalized vertical difference congruence is modulo q/g.

At least one of a,b is odd, so the product valuation is at most s−k−1: among a,b,b−a two are odd and the even factor is nonzero of magnitude <2^(s−k). Hence v₂(Z)≤s+1 in the congruence, while q/g has valuation 2s−k≥s+2. Exact integer Z=0 is impossible. This argument permits any vertical lifts; it does not assume they lie in a short vertical interval.

## The aspect-sensitive cap

Partition X horizontal positions by residue modulo L. For three hits in a class, normalize both coordinate differences by L (valid by isometry). With L=2^h, the same determinant formula for strides La,Lb, without normalizing further, shows a multiple of 2^(h+3)=8L because ab(b−a) is even. The modulus q/L is divisible by 8L, since h≤ceil((2s−3)/3)≤s−2.

Here the absolute determinant of three planar points in a rectangle of side spans A,B is at most AB (twice the maximal triangle area is the rectangle area). In normalized coordinates spans are at most floor((X−1)/L), floor((Y−1)/L). Consequently
```
|det| ≤ (X−1)(Y−1)/L² < XY/L² ≤ 8L.
```
The determinant is forced to zero, contradicting the exact no-collinearity. Thus at most two hits per residue class. The other bounds N≤X,Y follow from G being a permutation.

## Checks

Exhaustive origin and normalized-stride checks for the previous (slightly larger) L across s=3,...,8: 1,736,448; independent all-stride no-collinearity checks at s=3,...,5: 504,384. For the sharper L and all aspect ratios, a direct cyclic grid test can simply group hits in physical intervals by residue mod L; the analytic area inequality proves every rung. No Poisson extreme law or deterministic Collatz descent follows from this occupancy cap.
