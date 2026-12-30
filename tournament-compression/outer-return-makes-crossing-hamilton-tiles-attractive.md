# The first conditioned Hamilton coupling can grow exponentially

For labeled sites a<b<c<d in a transitive tournament, use outer reversed arc g=ad as background and candidate reversals e=ac and f=bd. Put X=b−a−1, Y=c−b−1, Z=d−c−1. All three are valid nonconsecutive tiling variables. Then conditioned odds
 
    H(g) H(g,e,f) / [H(g,e) H(g,f)]
 
are **strictly greater than 1** unless X=Y=Z=0, which yields equality. For fixed X,Z the odds are asymptotic as Y→∞ to
 
    [2·2^(X+Z) / ((2·2^X+1)(2·2^Z+1))] · (3/2)^Y.
 
Thus this signed triple produces unbounded positive coupling already on one-flip conditioning. With a,d the two physical extremes all four conditioned tournaments are strong: their ascending adjacent path closes on d→a. For X=Z=0,Y=1 the improvement provides another width-five minimal-scale witness; the [peer's initial counterexample](https://github.com/eliottcassidy2000/each-problem/commit/5bfe293d80c78ac7b77a525d96679e7b90c779d1) uses the other conditioning mark on its triple.

## Exact signed triple calculation

Write U=2^X,V=2^Z,T=2^Y and δ_X=1[X=0], etc. The [marked gap compiler](https://github.com/eliottcassidy2000/each-problem/commit/9e7518ab6b3e372b2e63e02a7b02115ce2224bb9) and peer pair table give the four conditioned counts G,G+A,G+B,G+A+B+C, where
 
    G=1+4UVT,
    A=2UT−V−δ_Z,  B=2VT−U−δ_X,
    C=2UV·3^Y−δ_Z U−δ_X V + δ_Y−T.
 
To see the only added cubic term, the three marked edges form one path with vertex list c,a,d,b, or its reverse. In the first traversal there is one forward marked step, contributing minus; there are two possible exterior gaps for each of the Y sites between b and c, and one for every other unmarked site. In the reverse traversal there are two forward marked steps, contributing plus, but there is no legal exterior gap for any site between b and c. The signed coefficient is therefore δ_Y−T. The 3^Y factor is instead from the surviving crossing-pair term. The single old flip suppresses each candidate separately but does not erase this joint factor.

The odds numerator minus denominator is G C−A B. The bounds V+δ_Z≤2V and U+δ_X≤2U prevent A and B from both being negative (since T≥1). Hence AB≤4UV T². For Y≥1 we have 3^Y−1≥T and δ_Z U+δ_X V≤2UV, so C≥(2UV−1)T≥T. Thus G C>4UV T². For Y=0, unless U=V=1, the expression C=2UV−δ_Z U−δ_X V is at least two, giving the same strict sign. If U=V=T=1, A=B=C=0. The asymptotic follows directly from the same four formulas.

Literal subset-DP controls:
```js
function paths(n,F){
 const r=new Set(F.map(a=>a.join()));
 const go=(a,b)=>(a<b)!==r.has((a<b?[a,b]:[b,a]).join());
 let d=Array.from({length:1<<n},()=>Array(n).fill(0n));
 for(let a=0;a<n;a++)d[1<<a][a]=1n;
 for(let S=1;S<1<<n;S++)for(let a=0;a<n;a++)if(d[S][a])for(let b=0;b<n;b++)
  if(!(S>>b&1)&&go(a,b))d[S|1<<b][b]+=d[S][a];
 return d.at(-1).reduce((a,b)=>a+b,0n);
}
let checks=0;
for(let x=0;x<=3;x++)for(let y=0;y<=3;y++)for(let z=0;z<=3;z++){
 const a=0,b=x+1,c=b+y+1,d=c+z+1,n=d+1;
 const U=2n**BigInt(x),V=2n**BigInt(z),T=2n**BigInt(y);
 const G=1n+4n*U*V*T,A=2n*U*T-V-BigInt(z===0),B=2n*V*T-U-BigInt(x===0);
 const C=2n*U*V*3n**BigInt(y)-T-BigInt(z===0)*U-BigInt(x===0)*V+BigInt(y===0);
 const e=[a,c],f=[b,d],g=[a,d];
 for(const [F,h] of [[[g],G],[[g,e],G+A],[[g,f],G+B],[[g,e,f],G+A+B+C]]){
  if(paths(n,F)!==h)throw Error([x,y,z,F]);checks++;
 }
 if((G*C-A*B>0n)!==(x+y+z>0))throw Error('sign');
}
if(checks!==256)throw Error('count');
```

This classifies one signed triple, not every triple or arbitrary conditioned background. [Triangle-time exact wall ledger](https://github.com/eliottcassidy2000/each-problem/commit/b3ab10ae42db7f1f12530755e0907744703b8e6e) provides a parallel distinction between marked walls and aggregate triangle counts; the long gap here changes the coupling without changing the four-endpoint incidence shape.
