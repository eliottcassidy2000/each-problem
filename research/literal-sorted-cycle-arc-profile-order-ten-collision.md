# Literal SRCP fails at order ten under separate length-wise sorting

The [literal-cycle audit through order eight](https://github.com/eliottcassidy2000/each-problem/commit/a8ca519d6102db4ca5830565316830c31fdb805f) corrects the old support-only observer. Even its literal arc counts fail at order ten under the original independently sorted convention. This is distinct from the peer's [joint-profile collision at 99](https://app.slack.com/archives/C0CR5PHT4LR/p1798246148306059).

Use ordered sums of named strong blocks, with all arcs pointing forward between blocks. The first board has block masks (size, lexicographic arc mask) (4,4), (5,76), (1,0). The second has (5,10), (5,12). The shared literal 3-arc histogram, in counts 0,1,2, is (30,9,6); the shared literal 5-arc histogram in counts 0,1 is (35,10). Every longer odd arc profile is all zero. Joint sorting does separate this pair.

Both boards have nine literal single odd cycles. The first has 2×7=14 disjoint cycle pairs and the second 4×5=20; there are no triple packings. This is a named support-disjointness change, despite tied literal marginal profiles. Hamilton paths multiply across the ordered blocks, giving 5×15=75 versus 9×11=99, also confirmed by the direct path recursion below. Adding singleton blocks preserves the counterexample at every larger order. The smallest possible order of a separate-profile counterexample is nine or ten given the cited census; we do not assert the order-nine case or a strong-board counterexample.

```js
function board(n,m){let a=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(m>>k++&1)a[i]|=1<<j;else a[j]|=1<<i;return a;}
const pop=x=>{let s=0;while(x){x&=x-1;s++;}return s;};
function strong(a){let full=(1<<a.length)-1,t=1;for(let j=1;j<a.length;j++){for(let i=0;i<a.length;i++)if(t>>i&1)t|=a[i];}if(t!==full)return false;t=1;for(let j=1;j<a.length;j++)for(let i=0;i<a.length;i++)if(t&a[i])t|=1<<i;return t===full;}
function profile(a){const n=a.length,c=Array.from({length:n*n},()=>[0,0,0]),w=[];let H=0;
 function visit(r,p,u){let t=p.at(-1);if(p.length>=3&&(p.length&1)&&(a[t]>>r&1)){w.push(u);for(let i=0;i<p.length;i++){let [x,y]=[p[i],p[(i+1)%p.length]].sort((q,v)=>q-v);c[x*n+y][(p.length-3)>>1]++;}}
  for(let v=r+1;v<n;v++)if(!(u>>v&1)&&(a[t]>>v&1))visit(r,[...p,v],u|1<<v);}
 for(let r=0;r<n;r++)visit(r,[r],1<<r);
 function dfs(t,u){if(pop(u)===n){H++;return}for(let v=0;v<n;v++)if(!(u>>v&1)&&(a[t]>>v&1))dfs(v,u|1<<v);}
 for(let r=0;r<n;r++)dfs(r,1<<r);
 let b=0;for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++)if(!(w[i]&w[j]))b++;
 let hist={};for(let x of c)if(x.some(Boolean)){let k=x.join(",");hist[k]=(hist[k]??0)+1}
 return {H,A:w.length,b,hist};}

const ds=[[[4,4],[5,76],[1,0]],[[5,10],[5,12]]];
for(let B of ds){
 const all=[];for(let [n,m] of B){
  const z=all.length;for(let j=0;j<z;j++)for(let k=0;k<n;k++)all[j]|=1<<(z+k);
  all.push(...board(n,m).map(r=>r<<z));
 }
 const s=profile(all);
 const hist=(j)=>{const out={0:45};for(let [key,v] of Object.entries(s.hist)){const d=key.split(",")[j];if(d!=="0"){out[0]-=v;out[d]=(out[d]||0)+v;}}return out;};
 console.log({C3:hist(0),C5:hist(1),A:s.A,b:s.b,H:s.H,joint:s.hist});
}
```
