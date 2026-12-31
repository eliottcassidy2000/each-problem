# Erdős #142: a linear window beyond the square packing bound

Let r₃(n) denote the actual interval maximum for avoiding nonconstant three-term arithmetic progressions. For every integer n≥42,
```
r₃(n² + ceil((11n−454)/62)) ≤ min((n−1)r₃(n), n r₃(n−1)).
```
This extends the [dossier's jump-sensitive square ceiling](https://github.com/0thernes/erdos-142-frontier-dossier/blob/98b2abf9fe8f4608e1fd79570b5126626229a6c2/lab/orbit_transfer/SquareBound.lean) to a linear-width interval on its far side. It counts the actual extrema, but does not establish either signed mean or the fixed-length asymptotic of [issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

## Exact gap budget and packing

Use g(m), the least total of a length-m nonnegative integer word with no additive square: adjacent blocks of any equal positive length have different sums. If m+1 points z_0<⋯<z_m of an AP-free set are separated by gaps at least u, then the excess word z_i−z_(i−1)−u is additive-square-free. Indeed two equal sums of adjacent blocks would form a nonconstant AP of those three physical points. Their span is at least mu+g(m). If an AP-free subset of [0,mu+g(m)) has more than m r₃(u) points, greedily choose its smallest remaining point and discard the length-u interval starting there. Each removed interval holds at most r₃(u) points, so m+1 separated points exist, contradicting the span bound. Thus
```
r₃(mu+g(m)) ≤ m r₃(u)
```
without a no-carry hypothesis. The earlier [additive-word upper witness](https://github.com/eliottcassidy2000/each-problem/commit/480c58b387db779b8e14f87821c2ef9577e66213) limited how far this extraction-only argument can go, but did not lower-bound the required excess above one per step.

The independent integer search below gives **g(62)=73**, with all smaller minima as stated. Since subwords inherit avoidance, g(62a+b)≥73a+g(b) for 0≤b<62, and max_(0≤b<62)(73b−62g(b))=381. Therefore g(m)≥ceil((73m−381)/62). With (m,u)=(n−1,n), the packing length is at least n²+ceil((11n−454)/62). With (m,u)=(n,n−1) it is at least n²+ceil((11n−381)/62), which is no shorter. Monotonicity gives the common window advertised above. This does not assume that independently optimal words concatenate.

## Complete finite integer replay

Each budget search enumerates all nonnegative appended letters that still leave enough sum for the remaining suffix. A new additive square must end at the newly appended letter; prefix sums check that directly. A second prune uses the already established minima of every shorter suffix ending at this letter. The budget starts at the largest valid two-block lower bound, so when a word is found the minimum is established. All variables in this replay are small integers.

```js
const exact = [0,0,1,1,3,3,4,4,7,8,8,9,10,11,11,12,15,17,17,19,20,21,21,23,24,25,26,27,28,28,30,31,35,37,37,39,40,41,42,44,45,46,47,48,48,50,52,54,54,56,57,58,58,60,61,62,63,64,65,65,69,71,73];
const g=[0];
for(let n=1;n<=62;n++){
 const s=new Int32Array(n+1);
 function go(i,B){
  if(i===n)return true;
  for(let d=0;d<=B-g[n-i-1];d++){
   const t=s[i]+d;
   let ok=true;
   for(let h=1;2*h<=i+1;h++)
    if(t===2*s[i+1-h]-s[i+1-2*h]){ok=false;break;}
   if(!ok)continue;
   for(let j=0;j<=i;j++)
    if(i+1-j<n&&t-s[j]<g[i+1-j]){ok=false;break;}
   if(!ok)continue;
   s[i+1]=t;
   if(go(i+1,B-d))return true;
  }
  return false;
 }
 let lower=0;
 for(let j=1;j<n;j++)lower=Math.max(lower,g[j]+g[n-j]);
 let t=lower;
 for(;t<=exact[n]&&!go(0,t);t++){}
 if(t!==exact[n])throw Error("minimum "+n);
 g.push(t);
}
if(Math.max(...g.slice(0,62).map((x,i)=>73*i-62*x))!==381)throw Error("residual");
```

This finds a genuine larger physical interval for the same upper budget. Its size relative to n² is still only O(1/n); no inference from this local gain to cancellation of the power defects is justified.
