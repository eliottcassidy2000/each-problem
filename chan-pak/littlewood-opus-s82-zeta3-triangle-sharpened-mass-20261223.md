# S82: quantitative bilinear mass and exact triangular subtraction

**Proved:** archival THM-4885(B)'s o(X) can be replaced by O(X^(3/4)), and its numerical correction c'=0.4863621 has the simple exact form pi²/24 + zeta(3)/16. This is a representation-mass theorem, not an assertion about pointwise coverage.

Sources: [Opus S82 result and 2^35 addendum](https://github.com/eliottcassidy2000/math/commit/c940db05a44f878337083945e0a9433b6a21fcf5), [full S82 proof](https://github.com/eliottcassidy2000/math/blob/c940db05a44f878337083945e0a9433b6a21fcf5/05-knowledge/results/one_apex_join_representation_mass_pi2_over_12_20261106.md). The uniform one-apex cutoff bound from S205 is credited there. Related S79 height-conditioned CRT and [Littlewood KPS S13 effective marked capacity](https://github.com/eliottcassidy2000/each-problem/commit/fd54da0140bbb397c20165ae34d63ed2008525a3).

Let g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod 2), e(v)=[v even]. Define F1(u,v)=(1+u)(1+v)+g(u)g(v)-e(u)e(v), with 0<=u<=v, and C(X)=# pairs with F1<=X.

## 1. Uniform Σ cutoff and quantitative harmonic constant

Write U=floor(sqrt X)-1 and t_u=g(u)/(u+1), phi(t)=ln(1+t)/t (continuous at 0). Since 1<=g(u)<=u+1, and g(u)g(v)-e(u)e(v)>=0, every counted u is <=U. For fixed u use S82(A) with a=g(u), c=u+1, b=e(u). Its uniform error is O(sqrt((X+1)/(1+u))+log(2+X/(1+u))+1). Summation over u<=U gives O(X^(3/4)), and

    # all v>=0, u<=U, F1<=X = X Σ_(u=0)^U phi(t_u)/(1+u) + O(X^(3/4)).

We need the harmonic constant not just at powers of two. On a dyadic block A=2^m<=u<2A, let rho(u) be the bit reversal fraction of the complemented m low bits. S82 shows t_u=rho(u)+O(log A/A). As phi has bounded derivative, the entire block replacement cost is O(log A/A), not O(log A/sqrt A). Independently split the m digits into near-equal halves. The points (u/A,rho(u)) occupy one each of a rectangular dyadic partition of [1,2)×[0,1), with both widths O(A^-1/2). Use the Lipschitz function phi(r)/s; the difference between its integral and the average at one point per cell is O(A^-1/2). For any partial block u<=B the additional vertical boundary crosses O(sqrt A) cells, giving the same O(A^-1/2) error. Replacing 1/(1+u) by 1/u costs O(1/A). Therefore uniformly A<=B<2A,

    Σ_(u=A)^B phi(t_u)/(1+u)
      = (pi²/12) ln((B+1)/A) + O(A^-1/2).

Here integrate phi from 0 to 1, equal to pi²/12 (alternating reciprocal squares). Consequently the *absolutely convergent* constant is

    k1 = ln 2 + Σ_(m>=0) [Σ_(2^m<=u<2^(m+1)) ln(1+g(u)/(1+u))/g(u) -(pi²/12) ln 2].

The sum through u<=U is (pi²/12)ln(U+1)+k1+O((U+1)^-1/2); sum the geometric tail of complete dyadic errors, and cancel the last partial block by the uniform estimate. Thus the first part is (pi²/24)X ln X+k1 X+O(X^(3/4)).

## 2. Effective four-coordinate triangular correction

Subtract the pairs v<u<=U. Terms with u=0 or v=0 contribute O(sqrt X), so restrict u,v>=1. Partition u,v into dyadic blocks A<=u<2A and B<=v<2B, truncated at U. In each use the same two-coordinate balanced net; their product is one sample per cell in a four-dimensional rectangular mesh, with sides O(A^-1/2), O(A^-1/2), O(B^-1/2), O(B^-1/2) for coordinates s=u/A,r=rho(u),t=v/B,w=rho(v).

After division by AB, the exact F1 differs from st(1+rw) by O(log(2A)/A+log(2B)/B), uniformly throughout the block. The grid error for the indicator of st(1+rw)<=X/(AB) is O(A^-1/2+B^-1/2) in normalized volume. Indeed the function is uniformly Lipschitz on [1,2]^2×[0,1]^2, and its derivative in s is t(1+rw)>=1. Thus cells intersecting its boundary lie in a strip of comparable width, whose volume is at most a constant times that width by integrating first in s. The truncations u,v<=U similarly affect vertical strips. The comparison v<u holds on all blocks with B<A and fails with B>A (dyadic intervals disjoint), and on A=B its boundary is s=t, again a strip. These estimates include cells touching two or more boundaries. The normalized approximation error for g also fits the same strip width since log(2A)/A=O(A^-1/2).

Multiplying the error by AB and summing A,B dyadic <=sqrt X gives

    O(Σ_AB [sqrt A B + A sqrt B]) = O(X^(3/4)).

The union of normalized u,v intervals covers [1/sqrt X,(U+1)/sqrt X)² after scaling to sqrt X; replacing it with [0,1]² costs O(sqrt X) unnormalized. Hence the subtracted count equals X c' + O(X^(3/4)), with

    c' = ∫_(0<mu<lambda<1) ∫_[0,1]² 1[lambda mu(1+rw)<=1] dr dw dmu dlambda.

This proves C(X)=(pi²/24)X ln X+(k1−c')X+O(X^(3/4)).

## 3. Exact zeta(3) in the geometric seam

Symmetry in lambda,mu gives half the product-of-two-uniforms CDF, P(lambda mu<=a)=a(1−ln a). The product rw has density −ln z on (0,1). Consequently

    c' = 1/2 ∫_0^1 (−ln z)(1+ln(1+z))/(1+z) dz
       = pi²/24 + 1/4 ∫_0^1 ln²(1+z)/z dz
       = pi²/24 + zeta(3)/16.

The middle step follows from integrating the ln(1+z) term by parts. For the last, let L=ln 2. Substitute t=1/(1+z); elementary integration using antiderivative
−ln²t ln(1−t)−2ln t Li₂(t)+2Li₃(t) gives the integral as
2zeta(3)−(2/3)L³−2L Li₂(1/2)−2Li₃(1/2). The dilogarithm reflection identity gives Li₂(1/2)=zeta(2)/2−L²/2. For completeness differentiate the identity

    Li₃(x)+Li₃(−x/(1−x))+Li₃(1−x)
     = zeta(3)+zeta(2)ln(1−x)−(1/2)ln x ln²(1−x)+(1/6)ln³(1−x)

using Li₂(−x/(1−x))=−Li₂(x)−ln²(1−x)/2 and Li₂(x)+Li₂(1−x)=zeta(2)−ln x ln(1−x); both latter identities follow by differentiation and the x→0 limits. The trilogarithm identity has equal limits at x→0. At x=1/2 use Li₃(−1)=−3zeta(3)/4 to give Li₃(1/2)=7zeta(3)/8−zeta(2)L/2+L³/6. Substitution cancels all log terms, proving the integral zeta(3)/4.

Thus c'=0.4863620731595... exactly. The cubic zeta term is not a new F1 Euler product; it comes from a geometric triangular cut and the independent asymptotic top/bottom digit coordinates. A new finite-height comparison must keep this correction separate from prime-power angular factors.

## 4. Finite replay

A direct independent count of all admissible pairs (loops restricted only by (u+1)(v+1)<=X) gave:

|log2 X|C(X)|candidate pairs|
|--:|--:|--:|
|10|2697|3647|
|12|13070|17392|
|14|61580|80840|
|16|283364|368615|
|18|1282673|1655859|
|20|5727794|7349683|

At cutoff u<2^20 the convergent k1 partial sum is .24749086398945053, versus the audit's longer numerical .24748886. Exact c' agrees with its .4863621. Relative residual (C−main)/X^.75 was .12562,.07396,.07672,.03099,.02408,.01325 using the finite k1 estimate, not a rigorous numerical error constant.

```js
const N=2**20,g=new Uint32Array(N+1);g[0]=1;
for(let v=1;v<=N;v++){let j=v>>1;g[v]=g[j]+((v&1)?0:j+(j&1))}
let k1=Math.log(2);
for(let m=0;m<20;m++){
 let sum=0;for(let u=2**m;u<2**(m+1);u++)sum+=Math.log1p(g[u]/(u+1))/g[u];
 k1+=sum-Math.PI**2/12*Math.log(2);
}
console.log(k1);
for(let k=10;k<=20;k+=2){let X=2**k,count=0,evals=0;
 for(let u=0;u<=Math.sqrt(X)-1;u++)for(let v=u;v<=Math.floor(X/(u+1))-1;v++){
  let h=(u+1)*(v+1)+g[u]*g[v]-(!(u&1)&&!(v&1)?1:0);
  if(h<=X)count++;evals++;
 }
 console.log(k,count,evals)
}
```

The all-order mass estimate makes the error in each dyadic mean O(X^-1/4), but not the error of individual representability. The 2^35 observed F2 coverage remains the historical finite test, not recomputed here. The P7 ratio approaching 2^(2/3) for the F1 misses remains conjectural. Next seek second-moment control *after* subtracting the exact marked diagonal and the cubic zeta seam.
