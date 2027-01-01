# S18b archival interlacing correction: a one-sided disjoint-partner threshold

Source: [actual historical commit a7869c3, T084](https://github.com/eliottcassidy2000/math/commit/a7869c322a5400953ddaea04514b95310f1c002f). It corrects an earlier interlacing claim, reporting [1,20,3] versus [1,6,1] and n=7 failures. This proof explains the direction of failure.

Let G be any finite triangle-free graph, with a old vertices, b edges, b>0. Adjoin an independent bank of c>0 new vertices, making a triangle-free graph H, with d cross edges. The clique polynomials of G,H are Q=1+ax+bx² and P=1+(a+c)x+(b+d)x², both real-rooted by Mantel. In particular this applies to the disjointness graph of all actual simple directed odd cycles in a tournament of order at most 8, old graph induced by the cycles avoiding a named deleted vertex. New cycles all contain that vertex, so are independent in the disjointness graph; three mutually disjoint odd cycles require at least 9 vertices.

**Theorem:** P and Q weakly interlace iff
d/c >= (a-sqrt(a²-4b))/2.

Proof. At each root x of Q, P(x)=x(c+dx). If d=0, both differences are strictly negative, so interlacing is impossible. If d>0, alternating weak root order is equivalent to -c/d lying between Q's roots, including the equal-root case (if the two roots coincide, this condition gives their common linear factor). Under y=-1/x, the condition is
(a-sqrt(a²-4b))/2 <= d/c <= (a+sqrt(a²-4b))/2.
The upper inequality is automatic. Let alpha be the maximum independent size of G. Every new vertex has independent neighbor set in G, and hence d/c<=alpha. If alpha<a/2, the claim follows at once. Otherwise all graph degrees are <=alpha by triangle-freeness. Fix a maximum independent set S; summing degrees on its complement counts every G edge at least once, so b<=alpha(a-alpha). Thus alpha lies between the roots of y²-ay+b, proving the upper inequality.

This identifies a concrete failure mechanism: the new-cycle average number of old disjoint partners is too small. Long cycles can lower this average even when short cycles increase it. It does not rehabilitate interlacing for general orders. For b=0 the deletion polynomial has lower degree and needs a separate convention; for c=0 equality is automatic.

An actual seven-site witness, independently found by literal directed-cycle enumeration, has out-neighbor masks on labels 0..6 = [82,120,107,113,100,1,32], delete v=1. The nonzero counts of directed simple cycles by vertex-set mask are:
[11,1],[21,1],[22,1],[28,1],[31,3],[35,1],[49,1],[55,2],[59,1],[61,1],[97,1],[107,1],[115,1],[117,1],[127,3].
Summing gives A=20, disjoint pairs B=3; limiting to masks not containing bit 1 gives a=6,b=1. Thus c=14,d=2, ratio 1/7 < 3-2sqrt(2). This reproduces the archived coefficient-pair failure without claiming the identical historical board. The maximum independent neighbor bound was exhaustively checked on 439 labeled triangle-free graphs up to order five.

## Deterministic witness replay (JS)

```js
const rows=[82,120,107,113,100,1,32],n=7;
const C=Array(1<<n).fill(0);
for(let S=1;S<1<<n;S++){
  const V=Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);
  if(![3,5,7].includes(V.length))continue;
  function go(path,tail){
    if(!tail.length){if(path.every((u,i)=>rows[u]>>path[(i+1)%path.length]&1))C[S]++;return}
    for(let i=0;i<tail.length;i++)go([...path,tail[i]],tail.filter((_,j)=>i!==j));
  }
  go([V[0]],V.slice(1));
}
function counts(v){let a=0,b=0;for(let x=1;x<C.length;x++)if(v<0||!(x>>v&1)){
 a+=C[x];for(let y=x+1;y<C.length;y++)if(!(x&y)&&(v<0||!(y>>v&1)))b+=C[x]*C[y];
}return [1,a,b]}
console.log(counts(-1),counts(1)); // [1,20,3] [1,6,1]
```

Archive rotation wrap record 37 worked: no assertion that the public cursor advanced.
