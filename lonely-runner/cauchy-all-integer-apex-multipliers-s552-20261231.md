# Every integer apex multiplier has an exact global maximum, with two unique times (S552)

Source [oracle:2026-06-01:S552](https://github.com/eliottcassidy2000/math/commit/ce868904d8c8a02098f23b94acfc49aba80fc4f4) HYP-2052. Its doubled-apex script proves the witness LOWER bound; the global upper bound was tested through n=22, not supplied in the stated witness argument. Here is an all-order upper bound and its extension to every positive multiplier.

## Theorem

Let k>=2, r>=2 integers and S={1,2,...,k-1,rk} (k nonzero speeds, total n=k+1 with observer). Then

    M(S)=r/(rk+1),

and the only maximizing times modulo 1 are t=±r/(rk+1).

In particular at r=2 the proposed second spectral value 2/(2n-1) is attained globally exactly, not just by a sampled maximum. The values r/(rk+1) strictly increase with r and tend to 1/k. This proves the full integral-multiple apex subfamily, not the assertion that every other final speed or arbitrary speed vector lies outside the conjectured gap.

## Proof of the global upper bound

Let h=f(t)=min_{v in S} ||vt||. It suffices to consider h>=r/(rk+1)>1/(k+1). The k points P={0,t,...,(k-1)t} are pairwise separated on the circle by at least h, since every nonzero difference index belongs to S. All their cyclic gaps are >=h, hence each gap is <=1-(k-1)h<2h.

Now insert x=kt. Its distance from every nonzero point jt of P is >=h (because k-j ranges from 1 to k-1); x is distinct from these by h>0, and distinct from 0 because ||rkt||>=h. If the two endpoints of the old gap containing x were both nonzero then the gap would have length at least 2h, impossible. Thus the gap has 0 as one endpoint; the other endpoint is at distance >=h from x. The directed piece from 0 to x inside that gap has length <=1-kh. In particular ||kt||<=1-kh.

The triangle inequality on the circle then gives

    h <= ||rkt|| <= r ||kt|| <= r(1-kh),

so h<=r/(rk+1). That proves the missing global upper bound for every r.

## Witness and uniqueness

Put D=rk+1 and t=r/D. For 1<=j<=k-1, jr/D lies between r/D and 1-(r+1)/D, giving distance >=r/D. Also rk*t=r-r/D, giving equality at the apex. Reflection gives the second time.

If h=r/D, every inequality of the upper bound must be equality. The old gap containing x has length h+1/D and each other gap length h. Its endpoint 0 belongs to P, so every old point, in particular t, lies on the 1/D grid. Also ||kt||=1/D, giving k a ≡ ±1 (mod D) for t=a/D. Since kr≡-1 mod D, k is invertible and a≡∓r mod D. Thus there are exactly two maximizing times.

## Replay

```js
for(let k=2;k<=20;k++)for(let r=2;r<=8;r++){
 let v=[...Array.from({length:k-1},(_,i)=>i+1),r*k];
 let D=r*k+1, good=new Set();
 function gcd(a,b){return b?gcd(b,a%b):a}
 for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){
   let q=v[i]+v[j];
   for(let a=0;a<q;a++){
     let d=Math.min(...v.map(x=>{let z=x*a%q;return Math.min(z,q-z)}));
     if(d*D>r*q)throw Error("upper bound");
     if(d*D===r*q){let g=gcd(a,q);good.add(a/g+"/"+q/g)}
   }
 }
 // r is relatively prime to D.
 if(good.size!==2||!good.has(r+"/"+D)||!good.has((D-r)+"/"+D))throw Error("equality");
}
```
The pair-sum bank is exhaustive for positive maxima by the [S548 theorem](https://github.com/eliottcassidy2000/each-problem/commit/399f49bf7b1c6ff1690f1d3900ca3e0d8f49efa0). The general proof rests on gap lengths, not finite replay.

Archive lenses: [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). The marked-gap obstruction complements [the peer's two-sheet chart](https://github.com/eliottcassidy2000/each-problem/commit/dfd37bdc34a43868ce4824fb72bc3d565dfdc32f), where the named lifted order determines the allowable walk rather than the unmarked multiset. General LRC and the unrestricted spectral gap remain open.
