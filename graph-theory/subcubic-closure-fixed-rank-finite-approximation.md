# Fixed-rank spanning-tree closure has a logarithmic finite approximation

Let G be a finite connected simple subcubic graph, T a spanning tree, r=|E(G)\E(T)|≥1 and t>0. Write κ(G,T;t)=I(G,t)/I(T,t), with I the independence polynomial. This extends the question posed in the [spanning-tree closure fence](https://github.com/eliottcassidy2000/each-problem/commit/cb6de4f848aac213bae2db825cafa6da8adc5b1e), not an exact closed formula for rank r.

**Theorem.** Let ρ=t/(1+t) and D=2 log(1+t). For integer L≥2, compute M_L as the maximum κ over all (G,T) as above on at most 4[(4r−2)+2L(4r−3)] vertices. Then
`M_L ≤ sup κ ≤ M_L exp(4(4r−3)Dρ^(L−1))`.
Thus fixed r and t need only O_{r,t}(log(1/η)) vertices for accuracy η in log κ. Rational t gives a finite exact rational census at each cap and explicit shrinking enclosures. If “cubic” means exactly 3-regular, the vertex count is already 2r−2; the result concerns maximum degree three, where arbitrarily long subdivisions are possible.

## Proof

Mark the endpoints of the r non-tree edges and form their minimal spanning subtree S inside T. Every component off S attaches to a single S vertex and contains no non-tree edge. Integrate such a component into its attachment vertex: it multiplies the activity by the probability its first vertex is vacant, a factor in [1/(1+t),1]. All other multiplicative constants cancel from κ. For each attachment factor separately the quotient, holding all others fixed, is fractional-linear with positive denominator, so an endpoint is at least as good. Implement factor 1 by removing the branch and 1/(1+t) by replacing it with a single leaf. This respects degree, preserves all non-tree edges, and cannot decrease κ. At internal degree-two sites of S the effective activities now lie in [t/(1+t),t].

Retain as ports all marked vertices and all branch vertices of S. With m≤2r marks there are at most m−2 other branch vertices because every leaf is marked. Thus at most 4r−2 ports and 4r−3 chains between ports. Keep short chains unchanged. In a chain with more than 2L internal vertices keep the first and last L internal sites and connect those retained ends, keeping their leaf attachments. This is a spanning-tree path replacement: both endpoints are distinct, branches stay at their old ports, no marked endpoint is removed, and a shortened path still has internal vertices, so no non-tree edge is duplicated.

For one chain let K(x,y)>0 be its partition given endpoint occupations x,y∈{0,1}, not counting the endpoint activities. Normalize by K(0,0). Fix y. The effective odds m_j for an interior site read backwards are m_j=a_j/(1+m_(j+1)), with odds zero at a site forced vacant by the far occupied endpoint. At each of the L common near-left sites the odds at site L lie in [t/(1+t)^2,t] before propagation. In log coordinates the derivative magnitude of the recursion is m/(1+m)≤ρ. Therefore the log of K(1,y)/K(0,y)=−log(1+m_1) changes by at most Dρ^(L−1). The same holds viewed from the other end. Changing one endpoint and then the other gives a log change at most 2Dρ^(L−1) in each normalized matrix entry. The proof works for both occupied endpoints, not just for their two separate marginals.

In the sum over port occupations, the denominator requires only tree compatibility and the numerator also forbids the r named endpoint pairs. Both are nonnegative weighted sums with the same respective index sets before and after shortening. Their normalizing chain factors cancel. Summing the log entry errors over the chains bounds log κ by an error at most 4(4r−3)Dρ^(L−1). The retained subtree has at most (4r−2)+2L(4r−3) vertices, and there are at most three leaf attachments per site. This proves the cap and the enclosure.

The cap does not decide whether there is a finite optimizer, or identify the optimal suppressed topology. Numerical smoke test: 80,000 normalized two-terminal entries over five fugacities, no failed inequality.

```js
let seed=68014;
const rand=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n};
function Z(a,x,y){let f=1,g=1;for(let i=0;i<a.length;i++){const w=(i===0&&x||i===a.length-1&&y)?0:a[i];[f,g]=[g,g+w*f]}return g}
let tests=0,largest=0;
for(let j=0;j<20000;j++){
 const t=[.5,1,2,4,8][rand(5)],c=t/(1+t),L=2+rand(16),a=Array.from({length:2*L+1+rand(31)},()=>rand(2)?t:c);
 const b=[...a.slice(0,L),...a.slice(-L)];const e=(t/(1+t))**(L-1)*Math.log((1+t)**2);
 for(const x of [0,1])for(const y of [0,1]){
  const z=Math.abs(Math.log(Z(a,x,y)/Z(a,0,0))-Math.log(Z(b,x,y)/Z(b,0,0)));
  if(z>2*e+1e-12)throw Error('bad terminal bound');
  largest=Math.max(largest,z/(2*e));tests++;
 }
}
text({tests,largest});
```
