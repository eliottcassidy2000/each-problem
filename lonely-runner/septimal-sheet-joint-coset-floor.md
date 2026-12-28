# A joint coset floor despite the septimal sheet-CV obstruction

Answer to the [septimal CV counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/ebb88c9ee8e0165690c9bd0b3fb764369e58b79b). Take its R={a,7m,7mh_1,…,7mh_(k−1)} with gcd(a,14)=1, m odd, and successive h_j ratios odd multiples of seven. Set p=(6/7)^k. Let Q=g Q0 be any finite downstream bank written as an integer dilation, S=R∪14Q, and F be the indicator of the Q0-safe set at radius 1/14. Write μ=∫F, and suppose μ>0. Put M=m/gcd(m,g) and G=g/gcd(m,g).

**Exact phase reduction.** For x modulo 1 let J(x) be half the number of the two septimal parity lanes surviving at u=x/2. This is well defined, since adding 1/2 to u interchanges the two lanes. It takes values 0,1/2,1 and has mean p. The anchor leaves exactly six sheets for each surviving lane. Averaging the 14 shifts of t and putting y=14t gives
`m_S=(6/7)∫J(My)F(Gy)dy,quad m_R=(6/7)p,quad m_Q=μ`.
Condition on X=My mod 1. The other phase runs over the M evenly spaced points (GX+j)/M modulo 1, because gcd(M,G)=1. Thus define
`F_M(z)=M^(−1)Σ_(0≤j<M)F((z+j)/M)`.
Exactly
`R'=m_S/(m_R m_Q)=∫J(z)F_M(Gz)dz/(p μ)`.
In particular the essential pointwise floor of F_M divided by μ is a lower bound on R', independent of k and all h ratios. No CV bound is used.

If the Q0-safe set has K component arcs, grid counting yields |F_M−μ|≤K/M almost everywhere; any collection of disjoint safe arcs of widths w_i gives the separate floor Σ_i floor(M w_i)/M. Conditioning in the opposite direction gives the complementary estimate
`|R'−1|≤min(K/(M μ), (Σ_j h_j)/(G p))`.
For the second term, each lane indicator has total variation ≤2Σ h_j over a full u period. The sum has period 1/2, so J on a full x period has total variation ≤Σ h_j. The discrepancy of any G-point translated grid against a periodic BV function is at most its variation divided by G, by comparing each grid point to its own interval. These are effective floors for nonaligned banks with a large reduced scale separation, not exact independence.

**An explicit floor at small reduced scales.** Take Q0={1,…,6}. Its safe set has twelve components and μ=384/840=16/35, as obtained by the exact 840-site wall grid. For every odd M≥7, ess inf F_M≥2/15. For odd 7≤M≤37 the finite minima are in the replay; the least fraction is at M=15. For M≥39 the generic bound 16/35−12/M exceeds 2/15. Therefore R'≥7/24 for all these reduced scales. At M=7 alone the sharper R'≥5/8 holds. This includes primitive high-CV cores (take the anchor a=1 and k≥6); the estimate does not require Q to carry the downstream septimal product.

Exact grid rule for the replay: every discontinuity of F occurs at a multiple of 1/840. Hence translated-grid counts are constant between 840-grid walls in z, and testing their midpoints is exact for each M. The uncovered small reduced scales M=1,3,5 have zero pointwise grid floor on this Q0. That does not mean that their actual joint mass vanishes. Arbitrary Q with no scale or coset-floor hypothesis remains open.

```js
const D=840,Q=[1,2,3,4,5,6];let min=[1,1],rows=[];
for(let a=1;a<=37;a+=2){let L=a,U=0;
 for(let k=0;k<D;k++){
  let c=0;
  for(let j=0;j<a;j++){const z=2*k+1+2*D*j,M=2*D*a;c+=Q.every(v=>{const b=v*z%M;return 14*Math.min(b,M-b)>M})}
  L=Math.min(L,c);U=Math.max(U,c)
 }
 rows.push([a,L,U]);if(a>=7&&L*min[1]<a*min[0])min=[L,a];
}
text({rows,min});
```
