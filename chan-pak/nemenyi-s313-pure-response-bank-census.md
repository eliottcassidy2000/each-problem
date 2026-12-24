# S313: exact order-six pure-response bank and gapless normalized digit interval

Source: [S313 independent physical switches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session313_zeckendorf_target_selection_20261113/ADDITIVE_PORTS.md). The original bank held six parameters h,q,s,s*,e,e* fixed and varied the internal seam b. Here permit both the internal tournament and apex incidence to vary.

**Theorem (literal new five-digit alphabet).** The following six-vertex modules, given by outgoing masks, have common (h,q,s,s*,e,e*)=(45,432,15,129,30,258), and the indicated internal counts:

| outgoing masks | cut U mask | b |
|---|---:|---:|
| 40,37,17,6,11,28 | 10 | 84 |
| 48,49,3,7,12,28 | 6 | 86 |
| 40,37,17,6,11,28 | 3 | 90 |
| 48,49,3,7,12,28 | 3 | 92 |
| 48,49,3,7,12,28 | 9 | 94 |

Use the exact S313 ordinal-chain apex splitting identity. Every cross-module factor is fixed, while b_i contributes b_i times the product of h_j for j!=i. Consequently an ordinal chain of k>=2 such modules realizes precisely H0+2*45^(k-1)*j, 0<=j<=5k (where H0 is the all-b84 count), within this bank. The one-site normalized digits {0,1,3,4,5} have a hole at 2, yet two-site sums fill every integer 0..10. Inductively adding the same digits gives all 0..5k. Every choice is a physical tournament; no unlabelled uniqueness is claimed. The b=84 and b=94 extremes are simultaneously attained by choosing those same cards at every site.

This exposes a general bounded-alphabet obstruction. In any fixed scaffold using a finite catalogue of six-parameter pure-response signatures, let Hprod be the product of all h_i and L=lcm of permitted h. Divide the variable count by Hprod/L. Then the change at each site is an integer in a fixed bounded set, independent of scaffold length. Thus at most O(k) distinct output counts in one scaffold of k sites, even if there are exponentially many module choices. Independence is not positional arity; it merely adds weighted seam contributions with finitely many denominators. To reach positive density from this grammar one must also vary the scaffold or allow unbounded response denominators or transmit a genuine changing exterior response.

## Complete labelled census through n=6
Enumerate 2,131,018 tournament/cut pairs, all labelled orientations, all cut masks. There are 3,202 nonempty groups keyed by (n,h,q,s,s*,e,e*). Exactly 22 have more than one b. None below order 5; minimum h=15. Largest alphabet size 5 occurs only in the two displayed converse-related order-6 signatures; size 3 occurs twice, all others size 2. The entire varying-group table:

```
5,15,120,6,42,9,63 : 26,28
5,15,120,9,63,6,42 : 26,28
6,15,240,0,42,9,141 : 32,34
6,15,240,0,63,6,99 : 35,37
6,15,240,15,162,9,126 : 89,91
6,15,240,15,183,6,84 : 68,70
6,15,240,6,84,15,183 : 68,70
6,15,240,6,99,0,63 : 35,37
6,15,240,9,126,15,162 : 89,91
6,15,240,9,141,0,42 : 32,34
6,17,224,6,72,11,135 : 48,52
6,17,224,11,135,6,72 : 48,52
6,29,320,9,93,20,198 : 62,66
6,29,320,20,198,9,93 : 62,66
6,33,336,12,108,21,195 : 70,76
6,33,336,21,195,12,108 : 70,76
6,45,432,15,129,30,258 : 84,86,90,92,94
6,45,432,30,258,15,129 : 84,86,90,92,94
6,45,432,22,187,22,187 : 93,95,101
6,45,432,23,200,23,200 : 105,107,113
6,45,432,21,186,21,186 : 93,99
6,45,432,24,201,24,201 : 105,111
```

Replay (standalone JS, exact small integers). P and E are endpoint-conditioned subset path DP, empty H=1. Each cut measures all six named responses before grouping; this is not a count of cut isomorphism classes.

```js
let banks=new Map(),checks=0;
for(let n=1;n<=6;n++){
 const N=1<<n,F=N-1,edges=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 for(let w=0;w<(1<<edges.length);w++){
  let a=Array(n).fill(0);
  edges.forEach(([i,j],k)=>{if(w>>k&1)a[i]|=1<<j;else a[j]|=1<<i});
  let P=Array.from({length:N},()=>Array(n).fill(0)),
      E=Array.from({length:N},()=>Array(n).fill(0)),H=Array(N).fill(0); H[0]=1;
  for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){
   let t=m^(1<<i);
   if(!t)P[m][i]=E[m][i]=1;
   else for(let j=0;j<n;j++)if(t>>j&1){
    if(a[i]>>j&1)P[m][i]+=P[t][j];
    if(a[j]>>i&1)E[m][i]+=E[t][j];
   } H[m]+=P[m][i];
  }
  let h=H[F],q=H.reduce((v,x,m)=>v+x*H[F^m],0);
  for(let u=0;u<N;u++){
   let s=0,e=0,ss=0,ee=0,b=0;
   for(let m=1;m<N;m++){
    let si=0,ei=0,ej=0;
    for(let i=0;i<n;i++)if(u>>i&1)si+=P[m][i];else{ei+=E[m][i];ej+=E[F^m][i]}
    if(m===F){s=si;e=ei} ss+=si*H[F^m];ee+=ei*H[F^m];b+=si*ej;
   }
   let key=[n,h,q,s,ss,e,ee].join(",");
   if(!banks.has(key))banks.set(key,new Set());banks.get(key).add(b);checks++;
  }
 }
}
console.log(checks,banks.size,[...banks].filter(([k,v])=>v.size>1).map(([k,v])=>[k,[...v].sort((a,b)=>a-b)]));
```

S313 typed Zeckendorf/Jacobsthal decoder, S299 squarefree petal inverse and S295 selective factorial guard distinguish gapless symbolic coordinates, actual independent modules and modular continuation. This is a genuine multi-valued pure-response expansion but the grid step grows exponentially; unrestricted Chan–Pak remains open.
