# Erdős #142: a three-track exclusion at width 80

Let r=r₃ and w(t) be the minimum nonnegative additive-square-free word weight at length t, with w(0)=0. New:
```
r(62n+80) ≤ 62r(n)+2   (n≥80).
```
This is for actual interval maxima. It strengthens the [rank-trimmed boundary](https://github.com/eliottcassidy2000/each-problem/commit/9a5d786a85e1aa0a486610389364673d070c51ba), which gives at most +4 at width 80. Neither signed mean nor the fixed-length asymptotic follows.

## Three disjoint tracks cannot fit

Apply the [occupied barrier dual](https://github.com/eliottcassidy2000/each-problem/commit/8bcc22f2ad9474db386b5af139f4dacfaa436909). Any gain of three supplies three vertex-disjoint nondecreasing tracks across the 63 rows (physical site in row i, column x is in+x). Sorting the three columns in each row preserves nondecreasing tracks because order statistics are monotone. Translate all columns to put the bottom start at zero; all entries still lie within the width. In row i each coordinate is bounded above by s−1−w(q−i), since its track ends within the chart and its suffix gives an additive-square-free increment word.

Enumerate row triples in increasing column order subject to these bounds and predecessor monotonicity. At each new row reject a same-row AP; also reject every coordinate 2v−u with u and v at any marked sites in the two predecessor rows at equal spacing. Those tests remove exactly all newly completed coordinate-wise APs, all of which would be physical APs. The search exhausts width 80 with 3,032,450 calls, so no chart gives three barriers. Width 79 is contained in the excluded case (its separate run took 151,821 calls). This proof does not assert that a three-track chart exists at width 81.

## Generalized rank-skip surcharge

In any 62-step block, the highest of three successive tracks ends at least 80 columns beyond the start of the lowest: otherwise all three live in a translated width-80 chart. The [two-track exclusion](https://github.com/eliottcassidy2000/each-problem/commit/9afc3ebb781b6b3ce3fd59ea35d4a94faf3a49a6) charges 76 for skipping one rank across such a block. For b one-rank skips and c two-rank skips, with 62(b+c)≤q, follow those blocks and then the remaining track. All but the highest b+2c starting marks fit in the first
```
s−76b−80c−w(q−62(b+c))
```
columns. They are AP-free themselves. Consequently
```
g=max(0,r(qn+s)−qr(n))
 ≤ b+2c+r(max(0,s−76b−80c−w(q−62(b+c))))  (1≤s≤n).
```
If g≤b+2c the estimate is automatic. The same charge can be assigned on either side of an interior row before applying the diagonal capacity test. This keeps the spatial price of a double jump; it does not multiply independent path counts.

## Replay

The only table input is the verified W suffix bank from the two-track proof.

```js
const W=[0,0,1,1,3,3,4,4,7,8,8,9,10,11,11,12,15,17,17,19,20,21,21,23,24,25,26,27,28,28,30,31,35,37,37,39,40,41,42,44,45,46,47,48,48,50,52,54,54,56,57,58,58,60,61,62,63,64,65,65,69,71,73];
function check(q,s){
 const a=Array.from({length:q+1},()=>[0,0,0]);
 let calls=0;const F=Array.from({length:q+1},()=>new Uint8Array(s));
 function row(i){
  calls++;if(i>q)return true;
  const f=F[i];f.fill(0);
  for(let d=1;2*d<=i;d++)for(const u of a[i-2*d])for(const v of a[i-d]){
   const z=2*v-u;if(z>=0&&z<s)f[z]=1;
  }
  const [p,r,t]=i?a[i-1]:[0,0,0],end=s-1-W[q-i];
  for(let x=p;x<=end-2&&(i!==0||x===0);x++){
   if(f[x])continue;
   for(let y=Math.max(r,x+1);y<end;y++){
    if(f[y])continue;
    for(let z=Math.max(t,y+1);z<=end;z++){
     if(f[z]||x+z===2*y)continue;
     a[i][0]=x;a[i][1]=y;a[i][2]=z;
     if(row(i+1))return true;
    }
   }
  }
  return false;
 }
 const hit=row(0);return {calls,hit};
}
const z=check(62,80);
if(z.hit||z.calls!==3032450)throw Error(JSON.stringify(z));
```

Three archival comparisons: [primitive ribbon inverse certificates](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/session197/ribbon-primitive-audit/RIBBON_PRIMITIVE_REVIEW.md) keep distinct arrivals until after transport; [paid closest-return ranks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1266-closest-return-leaf-rank-and-paid-star-obstruction.md) price the jump to a named endpoint instead of just counting steps; [Hall representative ribbon parity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/erdos151-double-wheel-ribbon-parity-selector.md) keeps the two physical ends of each matched representative. The common method here is to retain track order and actual sites before charging a skipped rank.
