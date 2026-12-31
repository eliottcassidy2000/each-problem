# KPS S9 transfer — seven-tooth chart, no full-period sweep

[Archived triple walk](https://github.com/eliottcassidy2000/math/commit/698eb6890fed5d302188d958c14d9299b24f1bab) gives no-revisit for 4max<=7min. [S8 transfer](https://github.com/eliottcassidy2000/each-problem/commit/8c715011cb9b85cd92a24f106bc630bdf636d442) gives the literal aligned pair law. The following strengthens the balance criterion and handles arbitrary ratios by a bounded-size chart.

## Theorems

Write alpha=4/25, and order speeds u<=v<=w. Even with arbitrary real phases, the pair component of two combs with speeds v<=w has length at most 2alpha/v: no fast tooth bridges a medium gap (1-alpha)/v>alpha/w; one medium tooth plus at most two protruding fast teeth suffices to cover the entire component. If two distinct fast teeth both protrude, their center separation 1/w or more is strictly less than alpha(1/v+1/w), so w/v>(1-alpha)/alpha=21/4. Hence component length at most alpha/v+2alpha/w < 2alpha/v. With just one protruding tooth the bound is alpha/v+alpha/w, and positive overlap makes it strict. A component without a medium tooth is a single fast tooth. Thus a CLOSED interval of length 2alpha/v cannot be covered. In particular the original triple walk no-revisit criterion strengthens to 8 max<=21 min: to revisit any of the three combs the closed intervening gap (1-alpha)/p would have to be covered by the other two, contradicting their pair bound. Under this criterion every component is shorter than alpha(1/u+1/v+1/w) (or equal for a single tooth), so that length is a guaranteed escape. For aligned phases, the exact S8 pair bound provides a stronger, ratio-dependent test: for each p use the other-pair M/(25gab) <= (1-alpha)/p. This is sufficient, not asserted necessary.

Without a balance hypothesis, the other-two component length <=2alpha/v < (1-alpha)/u means the fast pair cannot bridge two adjacent slow teeth. Any component has at most one slow tooth; if it has one, every other-two component touching it is either contained in it or protrudes at one or both endpoints. At most two pair components protrude, since each must contain the corresponding endpoint and pair components are disjoint. Each needs at most three teeth to cover it (middle tooth and extreme fast teeth, or single fast tooth). Thus all triple components admit a covering chain of at most 7 teeth. Many contained teeth may exist; they do not affect the minimum chain or extreme endpoints. This bound holds even for arbitrary phases. Components without a slow tooth need at most 3.

## Exact arithmetic compiler

For positive integer speeds w_i, let Q=lcm(w_i), d_i=Q/w_i, x=25Qt. Tooth label i has center 25d_i z, half-width 2d_i. A length<=7 word i_1,...,i_s with relative center integers z_1=0,z_2,...,z_s physically occurs iff there is an integer c with c+z_j divisible by d_(i_j), equivalently z_j=z_l mod gcd(d_(i_j),d_(i_l)) for all j,l. This is the full generalized CRT criterion, not independence of adjacent pair relations. Consecutive teeth overlap iff 25|z_(j+1)-z_j|<2(d_(i_j)+d_(i_(j+1))). Maximize the endpoint span 25 z_s+2(d_(i_1)+d_(i_s)) over these finite marked words and relative offsets. The maximum is exactly 25Q times the longest component. Every chart is realized by CRT; conversely from an actual connected component choose a leftmost tooth, greedily move to strictly increasing right endpoints, selecting from a <=7-tooth cover. All later left endpoints are at least the first left endpoint. At each extension z_j lies in a finite strict strip determined by the previous right endpoint, so no full period or absolute time residue needs enumeration. There are at most 6 integer variables, regardless of speed heights. This is a bounded-dimensional congruence/inequality chart, not a proven constant-time or polynomial-time algorithm; literal enumeration of the relative offsets can grow with input values. Congruence rows can also be combined into a single progression before scanning the strip.

The closed core-safe interval from the nine remaining speeds with clearance >=1/10 and height B has length >=1/(25B). If the exact chart maximum is <=Q/B, the interval escapes all three. This is conditional on the cited core witness only, and not an unrestricted gap proof.

## Exact replay

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function lcm(a,b){return a/gcd(a,b)*b}
function chart(w){
 let Q=w.reduce(lcm),d=w.map(x=>Q/x),best=0,nodes=0;
 function dfs(j,ds,ls,left,right){
  nodes++;best=Math.max(best,right-left);
  if(ds.length==7)return;
  for(let i=0;i<3;i++){
   let low=Math.max(Math.floor((right-2*d[i])/25)+1, Math.ceil((left+2*d[i])/25));
   let high=Math.ceil((right+2*d[i])/25)-1;
   for(let x=low;x<=high;x++){
    if(ls.some((l,t)=>(x-ds[t])%gcd(d[l],d[i])!==0))continue;
    dfs(i,[...ds,x],[...ls,i],left,25*x+2*d[i])
   }
  }
 }
 for(let i=0;i<3;i++)dfs(i,[0],[i],-2*d[i],2*d[i]);return [best,nodes,Q]
}
function sweep(w){
 let Q=w.reduce(lcm),P=25*Q,X=[];
 for(let v of w){let d=Q/v;for(let k=-v;k<=2*v;k++)X.push([25*k*d-2*d,25*k*d+2*d])}
 X.sort((a,b)=>a[0]-b[0]);let l=X[0][0],r=X[0][1],best=0;for(let [s,t] of X.slice(1)){if(s<r)r=Math.max(r,t);else{if(l>=0&&l<P)best=Math.max(best,r-l);l=s;r=t}}if(l>=0&&l<P)best=Math.max(best,r-l);return best
}
let cases=0,nodes=0,maxnodes=0;
for(let c=3;c<=16;c++)for(let b=2;b<c;b++)for(let a=1;a<b;a++)if(gcd(gcd(a,b),c)==1){let [f,n]=chart([a,b,c]),s=sweep([a,b,c]);if(f!==s)throw Error([a,b,c,f,s]);cases++;nodes+=n;maxnodes=Math.max(maxnodes,n)}
console.log({cases,nodes,maxnodes})
```

All 493 primitive strict triples through height 16 agree, 3445 recursive chart nodes, maximum 20 nodes on one triple (excludes rejected candidate offsets, so not an operation-count claim). 

Archive lenses: [joint path-pair conflicts](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) clarifies why consecutive pair overlap alone loses the shared global residue; [Cayley-Dickson property losses](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) suggests retaining a short named word instead of extrapolating the next rung; [directed deletion-contraction](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) motivates discarding contained teeth while preserving endpoints. Peer bridge: Parmenides' board-specific support-volume bound keeps actual resonance lattice, and Hadamard's compact positive kernel shrinks its cutoff; here a finite list of actual congruences keeps the endpoint chart. No general LRC claim.
