# The sharp wheel-30 collar needs no large jump to the next ramp

Keep the consecutive primes through 131, followed by 133,137,139,143. This is the [sharp cap-four wheel-30 collar](https://github.com/eliottcassidy2000/math/blob/ce26b3b85f36d6928a0bfc28cb17e9a8c3ec8ca8/research/weil_gilbreath_first_false_gap_sharp_cap_four_wheel30_collar.md). After 143 take the quadratic tail
```
143 + j(j+5),   j=1,2,…
```
The first five gaps past 131 are **2,4,2,4,6**, followed by 8,10,12,… initially. The 6 is the smallest possible positive wheel-30 gap from 143: 145 and 147 are excluded. The quadratic is odd, and its discriminant −547 is respectively a nonsquare mod 3 and 5. Thus every label on the entire unedited tail is a unit on that wheel. This joins the sharp short collar to the [slope-two construction](https://github.com/eliottcassidy2000/each-problem/blob/615672bfd05754e0c4f1a858596acca251272318/gilbreath/frozen-prefix-moment-alias-unit-slope-quadratic-tail.md) without a scale-sized intermediate gap.

At any dyadic depth n≥1024, change the final five gaps by 240 times the coefficients of (z−1)^4. The tapes match indexed gap moments of orders 0 through 3, and every gap matches mod 16. The edit has scale divisible by 30, so it keeps every altered tail label a unit. All gaps stay positive at those depths: the only decreases are 960 at n−3 and n−1 where the underlying gap exceeds that. The largest edited gap is 2n+1,372, at n−2. Their exact apices are **1 and 195 at every such depth**.

## Exact strip stitching

The second absolute-difference row of the unedited tape is zero to the right of a finite left strip. Under right-padding by zero that strip enters a period-32 orbit after two updates. The unedited dyadic wall reads its residue at n−2 mod 32, giving 1.

In the edited tape, the same second row also has a fixed five-cell right suffix. Until the zero separator disappears, update that suffix by prepending zero and differencing. It enters a period-eight orbit after seven steps. With L=35 gaps through 143, the gap-row depth has advanced n−41 steps beyond the second row when the two strips are adjacent. Every dyadic n≥1024 gives the same phase in both orbits and no transient remains. Concatenate the two named rows and finish the remaining differences; the value is 195. This is exact for all the stated dyadic depths, rather than an extrapolation from the fixtures.

The syntheses still use composite labels such as 133 and 143. The construction passes the one stated wheel and preserves the literal prefix, but it is not a run of consecutive primes.

## Replay

```js
const D=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
const C=(m,j)=>{let c=1;for(let i=1;i<=j;i++)c=c*(m-i+1)/i;return c};
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
const P=Array.from({length:132},(_,i)=>i).filter(prime).concat([133,137,139,143]);
const L=P.length-1,G=P.slice(1).map((x,i)=>x-P[i]);
function orbit(a,which){
 const S=new Map(),A=[];while(!S.has(a.join(","))){S.set(a.join(","),A.length);A.push(a);a=D(which==="left"?[...a,0]:[0,...a]);}
 const st=S.get(a.join(",")),len=A.length-st;
 return {st,len,at:t=>A[t<A.length?t:st+(t-st)%len]};
}
function certificate(m,E,sgn){
 const left=orbit(D(D([...G,6,8])),"left");
 const x=Array.from({length:m+3},(_,i)=>2*i);
 for(let j=0;j<=m;j++)x[2+j]+=E*sgn*((m-j)%2?-1:1)*C(m,j);
 const right=orbit(D(D(x)),"right"),maxP=Math.max(left.len,right.len),s=L+m+2;
 function apex(n){
  const t=n-s;
  let q=left.at(t).concat(right.at(t));
  while(q.length>1)q=D(q);return q[0];
 }
 const n=2**Math.ceil(Math.log2(Math.max(left.st,right.st)+s+maxP));
 return {m,E,sgn,L,s,n,periods:[left.st,left.len,right.st,right.len],apex:apex(n),maxP};
}
function run(n,m,E,sgn){
 const g=Array.from({length:n+1},(_,i)=>i<L?G[i]:6+2*(i-L)),v=g.slice();
 for(let j=0;j<=m;j++)v[n-m+j]+=E*sgn*((m-j)%2?-1:1)*C(m,j);
 for(const w of [g,v]){let p=2;for(let i=0;i<w.length;i++){if(w[i]<1)throw Error("gap positivity");p+=w[i];if(i>=L-4&&(p%2===0||p%3===0||p%5===0))throw Error("wheel");}}
 const count=w=>{let z=w.slice();while(z.length>1)z=D(z);return z[0];};
 return [count(g),count(v),v.reduce((a,b)=>Math.max(a,b),0)];
}
const q=certificate(4,240,1);
if(q.L!==35||q.s!==41||q.apex!==195||String(q.periods)!=="2,32,7,8")throw Error(JSON.stringify(q));
const F=orbit(D(D([...G,6,8])),"left");
if(F.at(1024-2)[0]!==1||String(run(1024,4,240,1))!=="1,195,3420"||
 String(run(2048,4,240,1))!=="1,195,5468")throw Error("literal replay");
```
