# Exact weighted repeatable reads for the Smith fork

The [three-profile certificate](https://github.com/eliottcassidy2000/math/blob/f84b515cd5a563b52da75d199bc9f53aaaa6ffae/research/gilbreath-smith-four-nine-repeatable-three-state-fork.md) works with unequal prices. Let A be a central profile with opposite verdict from B and C. The two disjoint sets of names where B or C differ from A have minimum prices a and b, respectively, with a≥b>0. Suppose a clean pair of names, one attaining each minimum, decides the verdict throughout the menu. One can always apply this to the verified Smith menus by pricing the two selected decoder names at a and b and all other names at least a: the clean pair must hit both disjoint sets. This is an exact model with separately corrupted repeat reports, not a claim about physical pricing or a new prime-packet witness.

With e lies and s erasures the exact costs are
```
adaptive = sa + max((e+1)a+(2e+1)b, (2e+1)a+b),
fixed    = (2e+s+1)(a+b).
```
The adaptive price changes branch at a=2b (for e>0). For one lie at costs (a,b)=(3,1) it is 10, compared with fixed cost 12.

**Upper bound.** Read the expensive name until some value occurs e+1 times, ignoring erasures. That value is correct. If y other non-erased replies have arrived, exactly y lies are spent. Now recover the cheap name by a majority of 2(e−y)+1 non-erased replies. The non-erased cost is at most (e+1+y)a+(2e−2y+1)b, affine in y between 0 and e. Its maximum is the larger endpoint. Erasures cost at most sa. Fixed repetition uses 2e+s+1 reads of each name.

**First adaptive lower bound.** Erase the first s reads in the expensive support (if the path stops without them, the certificates below cannot have been obtained). Give central answers until one support gets e+1 non-erased reads; the other has at most e. On the other support, give enough central answers to reach e, then the leaf answers for that support for the next e reads. On the first support and elsewhere give central answers. A and the leaf on the other support both remain possible until that support gets a (2e+1)st non-erased read. If the cheap support reaches e+1 first, the resulting cost is at least (e+1)b+(2e+1)a+sa, which is at least (e+1)a+(2e+1)b+sa. If the expensive support reaches e+1 first, the latter bound holds directly. In both cases expensive non-erased reads force the s costly erasures to have already occurred.

**Second adaptive lower bound.** Erase the first s reads in the expensive support and give central answers everywhere outside it. In that support give e central and then e leaf answers. A and B both remain possible after these 2e answers, so a (2e+1)st expensive non-erased read is necessary. Give a central answer to that read and to subsequent queries. Unless there has been a cheap-support read, A and C are still possible: both see the same e errors in the expensive support and agree elsewhere. The resulting cost is at least (2e+1+s)a+b.

**Fixed lower bound.** For each of B and C, the Hamming distance in the queries from A must exceed 2e+s. Repeat counts in the two disjoint supports therefore give the displayed sum. At equal prices the formula is exactly the original Smith law. This weighted two-support result is distinct from the [uniform k-support extension](https://github.com/eliottcassidy2000/math/blob/999b1ad69711a8be991fc87fe236e07aa2bc4f1e/research/gilbreath-disjoint-k-fork-exact-repeatable-query-law.md).

## Minimax check on the three-profile model

```js
console.log((()=>{
function solve(e,c,s0=0){
const n=c.length, C=new Map();
function v(x,s){
 if(x[0]>e||x.slice(1).every(j=>j>e))return [0,-1];
 const key=x.join(",")+":"+s;if(C.has(key))return C.get(key);
 let val=[Infinity,-1];
 for(let i=0;i<n;i++){
 if(x[i+1]>e)continue;
 const x0=x.slice();x0[i+1]++;
 const x1=x.map((a,j)=>j===i+1?a:Math.min(e+1,a+1));
 const s0=v(x0,s)[0],s1=v(x1,s)[0],sE=s?v(x,s-1)[0]:0;
 const w=c[i]+Math.max(s0,s1,sE);
 if(w<val[0])val=[w,i];
 }
 C.set(key,val);return val;
}
return v(Array(n+1).fill(0),s0);}

let checked=0;
for(let e=0;e<=6;e++)for(let s=0;s<=4;s++)for(let a=1;a<=9;a++)for(let b=1;b<=a;b++){
 const v=(e+1)*a+(2*e+1)*b+e*Math.max(a-2*b,0)+s*a;
 if(solve(e,[a,b],s)[0]!==v)throw Error([e,s,a,b]);checked++;
}
return checked;
})());
```
