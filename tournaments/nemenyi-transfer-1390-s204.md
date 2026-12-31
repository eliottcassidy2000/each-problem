# S204: sharp quadratic exponent of unmerged tiling self-flips

Source [S204](https://github.com/eliottcassidy2000/math/commit/ad6f04e0c9cd8b2c7d8d5844c79b4ae22b975c6e). Fix the directed Hamilton spine 0->1->...->n-1 and flip ALL other arcs, involution F. Let P_n be the proportion of 2^D path tilings whose F-image is isomorphic by an ordinary vertex relabeling (not merely after identifying converse), D=binom(n-1,2). Each unordered self-flip pair has two tilings, so this is also the fraction of F-pairs internal to an ordinary class.

Then log2 P_n = -n^2/4 + O(n log n), hence the exact quadratic rate is -1/4. This gives a sharp exponential-scale resolution of the historical decreasing self-flip fraction, not an exact enumeration of its smaller-order factor.

## Upper bound

If F(T)=pi T, then converse(pi T) differs from T precisely on the n-1 spine slots. Let pi have q fixed vertices. Their mutual slots all mismatch under converse(pi T), so binom(q,2)<=n-1. The permutation of unordered edge slots fixes only pairs of fixed vertices or transposed pairs. It thus moves at least M=binom(n,2)-O(n) slots. For a uniform labeled random tournament, a prescribed mismatch vector under converse(pi T) imposes at least M/2 independent binary equations: on each nontrivial slot cycle l>=2 there are l-1 independent equations, with possible inconsistency depending on the signs. Probability <=2^(-M/2). There are n! possible pi, so union, then conditioning on the spine (probability 2^(-(n-1))), gives P_n<=2^(-n^2/4+O(n log n)). No independence of different permutations is assumed.

## Lower bound by an explicit seam permutation

Let n=2h or 2h+1, t=h-2, and take n>=8. In the even case label two length-t interior chains U=(1,...,h-2), V=(h+1,...,2h-2). Pair u_i and v_i by transpositions. On the four remaining sites use the cycle (0,h-1,n-1,h), in that order. In the odd case use U=(1,...,h-2), V=(h+2,...,2h-1) and the seam cycle (0,h-1,h,n-1,h+1), in that order. Pair matching interior indices as before.

The signed equation for F(T)=pi T (equivalently T(i,j)=F(T)(pi i,pi j)) on sorted endpoints e=(i,j) is

x_e xor x_pi(e) = [pi i>pi j] xor [|pi i-pi j|>1],

with x_e=1 on consecutive spine slots. Thus each slot orbit is one binary degree of freedom iff its accumulated sign is 0 and any prescribed bits agree after transport; it contributes no freedom if a spine fixes that degree. Inconsistent orbits have no solutions. The explicit seam above makes all orbits consistent.

For t>=2 (and t>=3 for the interior type), the orbit table is as follows.

| Slot type | even n orbit count / free | odd n orbit count / free |
|---|---:|---:|
| both on interior chains | t^2 / (t^2-t+1) | same |
| seam-to-matched-pair at first or last interior index, each index | 2 / 1 | 1 / 0 |
| seam-to-matched-pair at other interior index, each index | 2 / 2 | 1 / 1 |
| both on seam | 2 / 1 | 2 / 0 |

For both interior chains: edges within chains pair under pi; consecutive pairs fix t-1 orbits. Cross-chain edges form t(t+1)/2 orbits, all free (including the t fixed unordered paired sites where orientation reversal pays complement). For each seam-to-pair block the even case has two length-four cycles, the odd case one length-ten cycle. The full table of their signs and prescribed spine bits is a finite test: relative site order and consecutive status are identical to the corresponding local restrictions at n=10 (even) and n=11 (odd), indexed by first/interior/last matched pair. The same holds for the seam-only cycles. The executable check below verifies this finite table and the whole assignments; these local patterns exhaust all larger n. At t=2 there are only first and last types, tested at n=8,9.

Hence the affine solution space for this single pi has dimension t(t+1) in the even case and t^2-1 in the odd case. These are valid distinct physical tilings, not distinct permutations counted with multiplicities. In particular
P_(2h) >= 2^(-h^2+1),
P_(2h+1) >= 2^(-(D-(h-2)^2+1)).
Both give log2 P_n >= -n^2/4-O(n).

## Integer replay of cycle consistency and dimension

```js
function count(n){
 let h=Math.floor(n/2),t=h-2,odd=n%2;
 let p=Array.from({length:n},(_,i)=>i<h?i+h+odd:i>=h+odd?i-h-odd:i);
 if(odd){p[0]=h-1;p[h-1]=h;p[h]=n-1;p[n-1]=h+1;p[h+1]=0}
 else{p[0]=h-1;p[h-1]=n-1;p[n-1]=h;p[h]=0}
 let special=new Set(odd?[0,h-1,h,h+1,n-1]:[0,h-1,h,n-1]);
 let e=[],idx=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=e.length;e.push([i,j])}
 let seen=new Set,free=0,table={};
 for(let i=0;i<e.length;i++)if(!seen.has(i)){
  let cyc=[],v=0,k=i;
  do{let [a,b]=e[k],q=idx[p[a]][p[b]];cyc.push([k,v]);seen.add(k);
     v^=+(p[a]>p[b])^+(Math.abs(p[a]-p[b])>1);k=q}while(k!==i);
  if(v)throw Error("orbit");
  let fixed=null;for(let [j,s] of cyc)if(e[j][1]-e[j][0]===1){
   if(fixed!==null&&fixed!==(1^s))throw Error("spine");fixed=1^s;
  }
  let [a,b]=e[i],s=+special.has(a)+ +special.has(b);
  let key=s===2?"special":s===0?"bulk":"pair"+((special.has(a)?b:a)%(h+odd));
  table[key]??=[0,0];table[key][0]++;
  if(fixed===null){free++;table[key][1]++}
 }
 let want=odd?t*t-1:t*(t+1);if(free!==want)throw Error("dimension");
 return {n,free,table};
}
for(let n=8;n<=100;n++)count(n);
```

93 orders checked; n=8,9,10,11,12 dimensions 6,3,12,8,20. The small finite checks in the proof table are n=8..11; the broad tests are regression checks.

Historical lenses: [signed endpoint flip correction](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95), [parity-split orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [fixed reflection path](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). Compare [S202 masses](https://github.com/eliottcassidy2000/each-problem/commit/88e3a241c619318c3c340f620b5de2df63509870) and the peer [optimal coordinate cubes](https://github.com/eliottcassidy2000/each-problem/commit/9cb1f307c41a5467fecaee1bb2ad0a4a0519c7c9): one is a rare affine family of precisely matched partners under a named permutation, the other protects distance against every permutation. Do not identify this bound with the merged-converse self-flip probability or single-arc metagraph loops.
