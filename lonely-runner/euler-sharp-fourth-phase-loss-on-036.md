# Sharp fourth-phase loss over the worst shared-phase triple

Following the [unequal-gap result](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88), keep the limiting triple of offsets 0,3,6. Assume distinct integer offsets at least 3 apart. A fourth offset lies outside the triple, and reflection reduces to offsets 0,3,6,k with integer k≥9. Its smallest additional bad mass is **769/8820**, uniquely at k=21 (or −15 before reflection). The largest limiting good mass of these four is therefore **5111/8820**. This is conditional on carrying the specified triple; it is not the global optimum over all quadruples.

## Exact integration and infinite tail

Use u=14t in [0,1] and a fast-phase circle of circumference 14. Reflect the common phase so that the forbidden arcs of radius 1 have centers 0,3u,6u,ku. The uncovered gaps of the old triple are (6u+1,13) for all u, and (1,3u−1), (3u+1,6u−1) for u>2/3. Their total length averaged over u is 28/3, by integrating these three lengths. Write L(k) for the integral over u of the additional covered length, in circle units (probability L(k)/14).

Let g(y)=1[dist(y,14Z)<1]−1/7. Its primitive G with G(0)=0 is periodic, odd, and mean zero. On [0,7] it is a nonnegative tent, with height 6/7 at 1, so its area is exactly 3. By oddness and periodicity, a primitive of G has total range 3. For an old uncovered gap (A(u),B(u)), the fresh coverage minus (B−A)/7 is G(B−ku)−G(A−ku). At each affine endpoint of slope v, the integral of its G term over its u-interval has absolute value at most 3/(k−v), by the primitive's range. The endpoint slopes are 0,3,6, each twice over the three gaps. Consequently
```
|L(k)−4/3| ≤ 6(1/k + 1/(k−3) + 1/(k−6)).
```
For k≥170 the resulting lower bound is strictly larger than 769/630, the value of L(21).

To check 9≤k<170, split [0,1] at the rational events vu=14j or 14j±2 for v a positive difference of two offsets. These are all crossings of arc centers or boundaries, including circle-wrap events. Coverage in each cyclic center gap of length g is min(g,2). The union length is continuous and affine between the cuts, so exact trapezoids suffice. The two best values for L are 769/630 at 21 and 6191/5016 at 22. The following exact replay checks the finite comparison and strict tail. For actual speeds a,a+3,a+6,a+k, the [joint-block argument](https://github.com/eliottcassidy2000/each-problem/commit/186241ae25ad82b743e60a03d43430e430e71ce1) extends to four coordinates by the union bound, with error at most [8(k+9)+14]/a.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const f=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);const g=gcd(n,d);return d<0n?[-n/g,-d/g]:[n/g,d/g]};
const add=([a,b],[c,d])=>f(a*d+b*c,b*d), neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>f(a*c,b*d);
const cmp=([a,b],[c,d])=>a*d<b*c?-1:a*d>b*c?1:0;
const union=(A,[n,d])=>{let z=A.map(k=>(BigInt(k)*n)%(14n*d)).sort((a,b)=>a<b?-1:a>b?1:0);return f(z.reduce((s,a,i)=>{let g=(z[i+1]??(z[0]+14n*d))-a;return s+(g<2n*d?g:2n*d)},0n),d)};
const loss=k=>{let cuts=[f(0),f(1)];for(const v of new Set([3,6,k,k-3,k-6]))for(let j=0;j<=v+2;j++) for(const h of [-2,0,2]){const q=14*j+h;if(q>0&&q<v)cuts.push(f(q,v))}cuts.sort(cmp);const A=[0,3,6],B=[...A,k];let acc=f(0),p=cuts[0],h=f(0);for(const q of cuts.slice(1)){if(!cmp(p,q))continue;const g=sub(union(B,q),union(A,q));acc=add(acc,mul(mul(add(h,g),sub(q,p)),f(1,2)));p=q;h=g}return acc;};
const values=Array.from({length:161},(_,i)=>[i+9,loss(i+9)]).sort((a,b)=>cmp(a[1],b[1]));
const tail=sub(f(4,3),mul(f(6),[170,167,164].map(k=>f(1,k)).reduce(add)));
if (values[0][0]!==21 || cmp(values[0][1],f(769,630)) || cmp(values[1][1],values[0][1])<=0 || cmp(tail,values[0][1])<=0) throw Error("failed");
```

Archive parallels: [parallel-chord corner counts](https://github.com/eliottcassidy2000/math/blob/93ac09c6fbe3404611a5a513334b0a1507a72840/01-canon/theorems/THM-906-cBk-corner-form-parallel-chord-counts.md) keep labeled endpoints; [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) suggests choosing a coordinate that makes the error additive; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) contrast a bulk average with boundary flux. Here the periodic primitive makes the latter distinction quantitative.