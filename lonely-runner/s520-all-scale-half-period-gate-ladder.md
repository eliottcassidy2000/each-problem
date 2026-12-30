# S520: exact all-scale gate ladder from a reusable base safe set

[Historical S520 n=18 gate battlefield](https://github.com/eliottcassidy2000/math/commit/ec31a6642befa36c7f1458abe49d578e70e27292) computes the 9→18→36 row with skip 8 and reports endpoint counts 176,352,704 and maximum gap ratios 1/176,1/352,1/704. Here is an exact all-scale explanation for that entire ladder, not merely those three rungs.

Let B⊂Z_>0 be a set of n−2 distinct speeds. Let S_B⊂[0,1) denote times when all b∈B satisfy ||bt||≥1/n (using the original target threshold, not a reduced runner count). This is a finite union of closed intervals and singleton points, with S_B symmetric under u↔1−u and not containing 0. Consider the n−1 moving speeds {1}∪sB, with integer scale s≥2. Its safe set is exactly
```
[1/n,1−1/n] ∩ {t : st mod1 ∈ S_B}.
```
This follows directly from the single extra slow runner and the common scale of all other speeds.

**Half-period replication theorem.** Suppose n is even, B contains an even speed (so 1/2∉S_B), and s is divisible by n/2. Put j=2s/n∈Z. The central slow-runner window, after scaling by s, is [j/2,s−j/2]; it consists of 2s−2j complete consecutive half-periods. Reflection of S_B makes its two half-periods identical in component-length and endpoint-multiplicity profiles. Neither 0 nor 1/2 nor 1 is in S_B, so no safe components are clipped or joined at half-period seams.

If S_B has c connected components, e distinct endpoints (a singleton counted once), and maximum interval length w≥0, the full ladder row has exactly
```
component count = (s−j)c
endpoint count = (s−j)e
max gap length = w/s    if the central window contains at least one half-period
```
and safe-time Lebesgue measure is (1−2/n) times the base measure. Indeed each half-period contributes exactly half the number of components, endpoints and measure, and has the same maximum width by reflection. More generally if s is not a multiple of n/2 then at most the two partial half-periods at the outer slow-runner bounds need recomputing; the interior is an exact repeated packet. This is a direct scaling identity, not a pressure-peeling argument.

For n=18 and B={1,...,17}\{8}, exact base components are:

* singletons at a/18, a∈{1,5,7,11,13,17};
* first-half intervals [37/306,35/288], [37/288,7/54], [73/198,107/288], [109/288,89/234];
* the reflections of the four intervals through u↔1−u.

This comes from the 286 distinct closed threshold walls (including 0 and 1) and their open-cell midpoints. For each sample test all 16 speed residues using exact rational arithmetic. Therefore c=14, e=22, w=1/352. To verify the widest interval for instance [73/198,107/288] has width 5? compute 107/288−73/198=(2354−2336)/6336=18/6336=1/352; its reflection attains the same width. The other listed intervals are shorter.

For every s=9k, k≥1, j=k and s−j=8k. Hence
```
components=112k, endpoints=176k,
max gap length=1/(3168k), gap/(1/18)=1/(176k).
```
Thus 9,18,36 and every subsequent multiple of nine (not only successive dyadic doubles) satisfy the same exact law. The earliest safe time is:
* if k is even, scaled lower boundary k/2 is an integer, so the first base phase is 1/18 and t=(k/2+1/18)/(9k)=(9k+1)/(162k);
* if k is odd, the scaled lower boundary is a half-integer, and the first phase beyond 1/2 is 11/18. Hence t=((k−1)/2+11/18)/(9k)=(9k+2)/(162k).

For k=1,2,4 these are respectively 11/162,19/324,37/648, matching S520. For every odd k the shifted numerator is 9k+2; thus the numerator progression is parity-dependent although the endpoint budget is linear. Endpoint counts here mean distinct safe-set component endpoints, not all potential runner wall events.

## Exact finite base replay

```javascript
const n=18,v=Array.from({length:17},(_,i)=>i+1).filter(x=>x!==8);
const gcd=(a,b)=>b?gcd(b,a%b):a;
let W=new Map();
const add=(a,b)=>{let g=gcd(a,b);W.set(`${a/g}/${b/g}`,[a/g,b/g])};
add(0,1);add(1,1);
for(let a of v)for(let k=0;k<a;k++){
 add(n*k+1,n*a);add(n*k+n-1,n*a);
}
let w=[...W.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
const good=([a,b])=>v.every(z=>{
 let r=a*z%b;return n*Math.min(r,b-r)>=b;
});
let safe=w.map(good),
 cells=w.slice(0,-1).map(([a,b],i)=>
  good([a*w[i+1][1]+w[i+1][0]*b,2*b*w[i+1][1]])),out=[];
for(let i=0;i<w.length;i++)if(safe[i]&&!cells[i-1]){
 let j=i;while(cells[j])j++;
 out.push([w[i],w[j]]);i=j;
}
console.log(w.length,out);
```

Archive connections: [S518 CRT aperture correction](https://github.com/eliottcassidy2000/each-problem/commit/5bc0ba8333a82b8732226f40d2f28f69e8a2159e), [S519 owner-shadow correction](https://github.com/eliottcassidy2000/each-problem/commit/8e41214eb8e37263595ee2244c0af2a648613c43), [S519b signed wall register](https://github.com/eliottcassidy2000/each-problem/commit/dc03b3165f21284886a6144135cd8c8bf0dbbd6f). The shared distinction is that actual interval packets transport with physical scale while named supports remain separate. The [Farey collision-cell cover](https://github.com/eliottcassidy2000/each-problem/commit/43d492a5730f9bd4222371312a97c511d7528859) gives a separate certificate for arbitrary fixed speed rows. The present theorem proves this specific infinite ladder is safe, not general n=18 LRC.
