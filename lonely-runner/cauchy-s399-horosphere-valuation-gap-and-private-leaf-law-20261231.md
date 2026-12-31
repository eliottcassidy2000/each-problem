# S399 transfer: exact valuation gaps in the dyadic endpoint horosphere

**PROVED.** This extends the actual [S399 Bruhat–Tits reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-bruhat-tits-tree-s399.md) and [literal S399 computation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_bruhat_tits_tree_s399.py). Source session codex:2026-05-31:S399. The archive's n=16 private-leaf transition is exact at every dyadic threshold. This is an endpoint cover theorem, not unrestricted Lonely Runner.

Let N=2^s≥4, u=2^k, and consider the endpoints t=(Nm+ε)/(Nu), 0≤m<u, ε=±1. A lower protector 0<p<u covers the endpoint iff ||pt||<1/N. Put q=u/gcd(m,u)=2^r (q=1 when m=0).

## Exact valuation-gap theorem

For each 0≤j<k, there exists a lower protector of valuation j covering the named endpoint **iff**

    j ≥ r, or j ≤ r−s.

Hence the inaccessible valuations form precisely the consecutive band [max(0,r−s+1), r−1]. At low denominator q<N there is a stronger pointwise equality: a lower p protects iff q|p. The degree is u/q−1 at those endpoints.

Proof: write p=2^j b with b odd. At j≥r, p m/u is integral, and the endpoint adjustment pε/(Nu) has absolute value strictly less than 1/N, so every such lower p covers. At j<r, the reduced denominator of 2^j m/u is q'=2^(r−j), and b times its numerator is odd modulo q'. If q'<N then q'≤N/2 and its distance from the integers is ≥1/q'≥2/N; addition of the endpoint adjustment cannot put it inside the open threshold. If q'≥N, choose b in [1,q'−1] with b times the reduced numerator ≡−ε mod q'. This b is odd and 2^j b<u. The distance is |1/q'−p/(Nu)|<1/N (strict even at q'=N because p>0). This proves existence throughout the high-denominator side.

For fixed j the number of endpoint labels per sign inaccessible to that entire valuation class is therefore

    Σ_{r=j+1}^{min(k,j+s−1)} φ(2^r) = 2^min(k,j+s−1)−2^j.

In particular if k≥s, precisely N/2−1 labels per sign have no odd protector, and they are the nonzero multiples of 2^(k−s+1). These forced radial subhorospheres are independent of the high-depth odd-residue mass law. The condition gcd of the selected protectors 1 does not itself force odd coverage of every endpoint.

## Exact private-leaf transition and lower degree

At u=N all odd m have q=N; at such a label exactly one lower p protects: in the residue p m mod N, only −ε can end within distance 1/N after the tiny correction pε/N². This gives N/2 private endpoints per sign. Among the q<N labels exactly those with q=N/2 have degree one by the pointwise divisibility formula, adding N/4 per sign. Total private endpoints 3N/2 including both signs. For N=16 this gives the archived 24.

At *every* u≥2N there are no private endpoints. In fact the degree D(t) of every endpoint satisfies

    D(t) ≥ ceil(u/(N−1))−1 ≥ u/N.

Proof: the u points {nt mod1: 0≤n<u} are distinct since Nm+ε is coprime to Nu. No pair lies exactly at distance 1/N: that would require a difference divisible by u. Sort the indices in increasing order (not the points in circular order), repeatedly select the earliest unselected index and discard all later indices lying at circular distance <1/N from it. Each selection discards itself and at most D(t) other indices, since each difference lies in [1,u−1]. Selected points are pairwise at distances >1/N, so there are at most N−1 of them by cyclic gap sum. Thus u≤(N−1)(D(t)+1). The final inequality uses integer u/N and u/(N−1)>u/N.

All lower protector vertices have degree at least two because both m=0 signs are covered by every p<u. Consequently for u≥2N the bipartite all-lower incidence graph is already a full 2-core, without peeling or simulation. At u=N this fails sharply via the 3N/2 private endpoints. This proves the exact base-to-core transition proposed in S399 for all dyadic N.

## Relation to recent work

The [all-dyadic exact lower cover](cauchy-s390-dyadic-lower-protector-cover-20261231.md) (commit 84b799eed7470a62a9255d6fc08d5d827a41c29e) was a minimum-cardinality packing statement; this is a pointwise valuation availability law and exact leaf threshold. The [S391 CRT endpoint formula](cauchy-s391-odd-payload-crt-and-seven-gate-cover-20261231.md) retains named physical residues rather than only their total capacity. The two results work together: if a candidate selects a valuation in the blocked band, no amount of tuning its odd part pays the missing endpoint. The [six-rail Collatz density certificate](../collatz/cauchy-six-rail-adelic-density-two-step-repair-20261231.md) provides the complementary tree lesson: surjectivity in finite residue charts does not itself establish a global dynamical theorem. Here likewise the core criterion is local, and the primitive uniform lower-cover obstruction remains open beyond established cases.

## Replay

98,328 actual endpoint/valuation tests for s=1..6, k=1..9, both signs. Also checks every lower p in the low-denominator regime.

```js
let checks=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let s=1;s<=6;s++){
 let N=2**s;
 for(let k=1;k<=9;k++){
  let u=2**k,M=N*u;
  for(let m=0;m<u;m++)for(let sign of [-1,1]){
   let q=u/gcd(m,u),r=Math.log2(q),seen=new Set();
   for(let p=1;p<u;p++){
    let x=((N*m+sign)*p%M+M)%M,ok=Math.min(x,M-x)<u;
    if(ok){let j=0,t=p;while(t%2===0){j++;t/=2}seen.add(j)}
    if(q<N&&ok!==(p%q===0))throw Error("low");
   }
   for(let j=0;j<k;j++){
    if(seen.has(j)!==(j>=r||j<=r-s))throw Error("gap");
    checks++;
   }
  }
 }
}
console.log(checks); // 98328
```
The next problem is a global inequality coupling the forced radial layers and the surviving odd masks: the full local core alone cannot certify a physically primitive counterexample.
