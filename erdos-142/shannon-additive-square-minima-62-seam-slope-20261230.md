# Erdős #142: stronger linear seam price from exact additive-square minima through 63

Extends the [contiguous-seam dual](https://github.com/eliottcassidy2000/each-problem/commit/8bcc22f2ad9474db386b5af139f4dacfaa436909) and [linear per-coarsening charge](https://github.com/eliottcassidy2000/each-problem/commit/9795d36dfa18965ae7973c7a8eb0cbe6382ba1f9). Exact finite lower certificate, not a signed-mean or asymptotic r3 problem solution.

Let w(L) be the minimum weight of a nonnegative length-L additive-square-free word. Its superadditivity w(a+b)≥w(a)+w(b) is immediate by cutting into subwords. We use this to drastically prune the exact search: at a prefix length i−1, remaining weight must be at least the previously certified w(L−i+1); after choosing its next letter it must be at least w(L−i). The dynamic lower bound begins at max_{0<i<L}(w(i)+w(L−i)), never at zero. All square endings are tested by prefix sums.

Exact table indexed from 0 through 63:
```
0,0,1,1,3,3,4,4,7,8,8,9,10,11,11,12,15,17,17,19,20,21,21,23,24,25,26,27,28,28,30,31,35,37,37,39,40,41,42,44,45,46,47,48,48,50,52,54,54,56,57,58,58,60,61,62,63,64,65,65,69,71,73,73
```
The search independently recomputed all source minima through 17 and extended through63 (2,742,690 recursive calls including the first 17). In particular w(62)=73, with witness
```
0,1,0,2,0,1,0,3,1,0,2,0,1,0,6,0,2,0,1,0,2,0,3,1,0,2,0,1,0,2,9,1,0,2,0,1,0,2,3,0,1,0,2,0,1,0,6,0,2,0,1,0,2,0,3,1,0,2,0,1,0,2
```
This gives the all-length certificate
w(L)≥73 floor(L/62)+w(L mod62)≥(73L−381)/62.
The residue loss 381 is attained at residue29, by the exact table (maximum over j<62 of 73j−62w(j)). Thus the continuous slope is now 73/62, not merely 1.

## Consequences for actual AP-free barriers
For s≤n and |A∩[0,qn+s)|>q r3(n), the contiguous-seam dual gives an occupied barrier. Its increments have weight≥w(q). Therefore the actual zero-gain range extends to
s≤73 floor(q/62)+w(q mod62)
(with s≤n still required). In particular w(q)≥q for every q≥30, because 30,…,46 are 17 consecutive certified lengths with w(L)≥L and w(17)=17. This improves the previous 87 cutoff; for q=22,29 that simple w(q)≥q statement actually fails.

On a sampled coarsening of r rows with step p=q/r, a clean run of a consecutive sampled interior marks has a−1 positive increments. Removing one per increment preserves additive-square avoidance, so its compressed rise is at least
(a−1)+w(a−1)≥(135a−516)/62.
If h of the r−1 interior samples are patched relative to the fixed ordinary barrier, the remaining r−1−h marks form at most h+1 runs. Their total rise alone is at least
[135(r−1−h)−516(h+1)]/62 = [135r−651−651h]/62.
Thus each named coarsening requires at least
max(0, ceil((135r−651−62 floor((s−1)/p))/651))
interior repairs. Sum over pairwise coprime proper divisors, as in the earlier proof: their sampled interior rows are disjoint. Take the maximum of this bound and the old one per divisor. In particular if s≤(135/62−δ)q, then each costs at least max(0,62δr/651−1). This forces linearly many repairs even AT double width s=2q (δ=11/62, charge ≥11r/651−1). Previously the lower bound went to zero at exactly that boundary. There is still no general upper bound on repair affordability in actual extremizers, so no signed-mean resolution.

## Runnable exact replay
```js
let W=[0], tried=0, witness62;
for(let L=1;L<=63;L++){
 let lo=0;for(let i=1;i<L;i++)lo=Math.max(lo,W[i]+W[L-i]);
 let y=[0];
 function go(i,left){
  tried++;if(i>L)return y.slice();
  if(i>1&&left<W[L-i+1])return null;
  for(let x=0;x<=left-W[L-i];x++){
   y[i]=y[i-1]+x;let ok=true;
   for(let d=1;2*d<=i;d++)
    if(y[i]+y[i-2*d]===2*y[i-d]){ok=false;break;}
   if(ok){let ans=go(i+1,left-x);if(ans)return ans;}
  }return null;
 }
 for(let s=lo;;s++){let ans=go(1,s);if(ans){W[L]=s;if(L===62)witness62=ans;break}}
}
if(W[62]!==73)throw Error('weight');
if(Math.max(...W.slice(0,62).map((w,j)=>73*j-62*w))!==381)throw Error('residue');
console.log(W,tried,witness62);
```

Three archive lenses: [Zeckendorf adjacent carry](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [confined windows](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4), [first-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The new block tariff retains the actual number of unpatched consecutive sampled marks; it does not average away the physical seam.
