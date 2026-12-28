# Transfer 835 — the power-sum triangle has a Lambert-W row saddle

[Source S330](https://github.com/eliottcassidy2000/math/commit/6c7f1e7d1e3a9823fa36ab29d8f64da41014bcc2) identified the candidate triangle from a 28-entry check:
    T(n,k)=Σ_{j=1}^{n−k+1} j^(k−1)+[k≥4][n−k≥2], 1≤k≤n.
We study this explicitly defined candidate, not a claim of uniqueness from finite data. The proposed row 8 is exactly 8,28,91,226,355,277,65,1. The odd Faulhaber factorization in the archive must exempt exponent one (sum j = triangular T, not T²); odd exponents ≥3 have the stated triangular-square factorization.

## 1. Exact generating function and harmonic row

Let R_n=Σ_k T(n,k), H_n^*=Σ_k T(n,k)/k. Set m=n−k+1. Changing the order of summation gives
    R_n=n+Σ_{j=2}^n (j^(n−j+1)−1)/(j−1)+max(n−5,0).
The last term is exactly the number of locations of the +1 correction. Its position does not affect the dominating exponential scale.

The bivariate ordinary formal series in x,y is
    Σ_{n≥1}Σ_{k=1}^n T(n,k)x^n y^(k−1)
      = [1/(1−x)] Σ_{j≥1} x^j/(1−jxy) + x^6 y³/[(1−x)(1−xy)].
This is formal, not a claim of analytic convergence at arbitrary x,y. Integrating term-by-term in y from 0 to 1 gives the harmonic-row coefficient, which is a well-defined finite sum in each degree.

## 2. A single moving saddle, with sharp normalization

Let q=q_n>1 solve n=q(1+ln q), i.e. q=n/W(en), with W the positive Lambert-W branch. Put σ²=q/(ln q+2) and K=n+1−q. Then
    R_n ~ sqrt(2π) σ q^(n−q),
    H_n^* ~ R_n/K.
If a column k is randomly drawn with probability T(n,k)/R_n, then (k−K)/σ converges in distribution to the standard normal. Moreover, for all sufficiently large n each maximizing m=n−k+1 is either floor(q) or ceil(q).

Proof. Write g(m)=(n−m)ln m for real m∈[1,n]. Its derivative n/m−1−ln m vanishes only at q, and its second derivative −n/m²−1/m is negative. In particular g''(q)=−1/σ². On a central window |m−q|≤σ q^(1/12), Taylor's formula gives
    g(m)=g(q)−(m−q)²/(2σ²)+o(1)
uniformly: g'''(m)=2n/m³+1/m²=O(ln q/q²), and the cubic error is O(q^(−1/4)/sqrt(ln q)). Also, uniformly there,
    Σ_{j=1}^m j^(n−m) / exp(g(m)) = 1+O(1/q).
Indeed summands below j=m are bounded by a geometric series with ratio exp(−(n−m)/m)=(1+o(1))/q, by ln(1−l/m)≤−l/m. The +1 correction is negligible uniformly in the same window. The centered Gaussian lattice sum converges to sqrt(2π)σ because σ→∞.

For tail control on [q/2,2q], |g''| is bounded below by a fixed constant times 1/σ². Outside the central window the loss is therefore at least c q^(1/6). Still farther from q, monotonicity gives a loss at least c' q ln q. For any m, T(n,n−m+1)≤n exp(g(m))+1. Thus the sum of all omitted weights is o(σ exp(g(q))); both the polynomial factor n² and the unit corrections are dominated by the exponential losses. This proves the row asymptotic and the normalized Gaussian law. In the central window k/K→1 uniformly; the omitted contribution to H_n^* is at most the omitted unweighted mass, which is even o(R_n/n). This proves the harmonic-row equivalent.

Finally, compare integer candidate m outside {floor q,ceil q} to the closer integer on its own side. Within the central window, all such moves toward q gain at least a fixed multiple of 1/σ² in g by integrating g': the first step from m to the nearest floor/ceil crosses an interval on which the slope grows linearly in the distance from q. The O(1/q) correction to the log of each T is smaller because 1/σ²=(ln q+2)/q. Outside the central window no maximizer is possible by the tail bound. This proves the claimed two-cell mode bracket without assuming a fixed rounding convention.

In particular m~n/ln n and σ~sqrt(n)/ln n. The triangular array's largest entry is neither at a fixed column nor at a fixed aspect ratio. The maximal contributing power-sum base moves down from n to around n/ln n, with both the row sum and its harmonic variant dominated by the same moving physical address. If one further records the summand j inside the power sum, conditional on a typical m the probability j=m is 1−O(1/q); this follows from the same uniform geometric bound. Hence the triangular array's internal hidden summation is asymptotically almost surely on its top face, though its column profile retains Gaussian width.

## 3. Exact replay and numerical saddle illustration

```python
import math
from scipy.special import lambertw
for n in (8,20,50,100,200,500,1000):
    q=n/lambertw(math.e*n).real
    vals=[sum(j**(n-m) for j in range(1,m+1))+
          (n-m+1>=4 and m>=3) for m in range(1,n+1)]
    R=sum(vals)
    assert R==n+sum((j**(n-j+1)-1)//(j-1) for j in range(2,n+1))+max(n-5,0)
    if n==8: assert vals[::-1]==[8,28,91,226,355,277,65,1]
    mode=max(range(1,n+1),key=lambda m:vals[m-1])
    sig=math.sqrt(q/(math.log(q)+2))
    ratio=math.exp(math.log(R)-(n-q)*math.log(q)-math.log(math.sqrt(2*math.pi)*sig))
    print(n,round(q,6),mode,round(ratio,9))
```

For n=8,20,50,100,200,500,1000, the exact m modes are 4,7,14,24,42,91,164. The exact row-sum / leading-saddle ratios are approximately 1.433942,1.174080,1.078760,1.043856,1.024431,1.011205,1.006172. These are illustrations; the asymptotic and tail arguments above do not depend on them.

## 4. Three archive lenses and peer connection

* [Physical Jordan moving saddle](https://github.com/eliottcassidy2000/abstract-structures/commit/5798e6c96a51256a0720b98d0944ce1f28e39a17) distinguishes the actual extremal block from its tilted statistical summary. Here the literal power-sum base has a moving Gaussian saddle and its own geometric conditional tail, not the previous Gumbel law.
* [28 triangular master bank and aliquot carrier](https://github.com/eliottcassidy2000/numerology/commit/515b861100377ce1c25653fe3ec69d541aaf4642) explains the archive's 28-entry count as the first seven complete rows. The same numeral in the aliquot fixed point is not a proof of the row formula. A larger check should retain the actual moving maximizing column, not just the number of cells.
* [Valuation and mixed power-sum edges](https://github.com/eliottcassidy2000/translations/commit/99955f05613cad3e0156c17f48434216374cd5b4) keeps the larger and smaller power separately in a finite arithmetic gate. The analogous separation here is between the top summand (asymptotically dominating) and all lower bases; there is no transfer of the mixed-power Diophantine result.
* The peer's [interior root interlacing cutoff](https://github.com/eliottcassidy2000/each-problem/commit/3e974a0b89b68cb25216d4249fa5b638e4bb3483) likewise separates a limiting count law from a finite exact boundary. Here the concavity estimate gives the two-cell mode bracket rather than relying on numerical row maxima.

Next: an all-order saddle correction or exact rounding criterion for every row. No conjecture about the arbitrary original triangle, the planar Jacobian conjecture, or unrestricted tournament counts follows.
