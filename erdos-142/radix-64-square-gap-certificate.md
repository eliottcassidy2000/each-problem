# A 64-gap certificate widens the Erdős #142 square window

Let g(m) be the least sum of a nonnegative integer word of length m with no two adjacent blocks of the same positive length and equal sum. The [independently replayable 62-gap table](https://github.com/eliottcassidy2000/each-problem/commit/89dc284e65e5e9233a7fef54b64bdbc00d970eb0) extends to g(63)=73 and g(64)≥77. Only the lower bound at 64 is needed. The maximum of 77r−63g(r) for 0≤r<64 is 469 at r=29.

By the [gap-block composition lemma](https://github.com/eliottcassidy2000/each-problem/commit/60a5812d216e101d9ff064797fbbc25df2778c63), g(64q+r)≥77q+g(q)+g(r). Iterating over the base-64 digits of m gives g(m)≥(77m−469h)/63 when at most h digits are used. There is also the sharper version using the sum of the actual digit penalties instead of 469h.

The separated-point packing lemma gives r₃(mu+g(m))≤m r₃(u). Apply this for (m,u)=(n−1,n) and (n,n−1) and take h=1+⌊log₆₄ n⌋. By monotonicity, for n≥73,

    r₃(n² + ceil((14n−77−469h)/63)) ≤ min((n−1)r₃(n), n r₃(n−1)).

The added length is positive for n≥73: for h=2 this follows at n=73, and for h≥3 it follows at n=64^(h−1) and then increases inside each digit-length range. The coefficient has improved from 12/61 to 14/63=2/9. These are bounds on the actual interval maxima, but relative to n² the window is still only O(1/n). Neither [signed mean](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) nor the fixed-length asymptotic is proved.

## Integer replay for the two new lengths

The list below through index 62 is the published table linked above. Every valid suffix ending at the latest letter must have cost at least the already certified value for its length, and an unfilled tail must fit the remaining budget. An additive square newly created at a step necessarily ends at that step, so checking the prefix-sum equation is exhaustive. Nonnegativity bounds the branching.

```js
const g=[0,0,1,1,3,3,4,4,7,8,8,9,10,11,11,12,15,17,17,19,20,21,21,23,24,25,26,27,28,28,30,31,35,37,37,39,40,41,42,44,45,46,47,48,48,50,52,54,54,56,57,58,58,60,61,62,63,64,65,65,69,71,73];
function feasible(n,budget) {
 const s=new Int32Array(n+1);
 function visit(i,B) {
  if (i===n) return true;
  for(let d=0;d<=B-g[n-i-1];d++) {
   const t=s[i]+d;
   let ok=true;
   for(let h=1;2*h<=i+1;h++) {
    if(t===2*s[i+1-h]-s[i+1-2*h]) {ok=false;break;}
   }
   if(!ok) continue;
   for(let j=0;j<=i;j++) {
    if(i+1-j<n && t-s[j]<g[i+1-j]) {ok=false;break;}
   }
   if(!ok) continue;
   s[i+1]=t;
   if(visit(i+1,B-d)) return true;
  }
  return false;
 }
 return visit(0,budget);
}
if(!feasible(63,73)) throw Error("length 63");
g.push(73); // lower bound from length 62 by truncation
if(feasible(64,76)) throw Error("length 64");
if(Math.max(...g.map((v,r)=>77*r-63*v))!==469) throw Error("residual");
```
