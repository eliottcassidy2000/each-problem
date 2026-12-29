# Separated diagonal growth: exact Hamilton slot spectrum and eventual strict growth

Transfer 614 / 5415; chronological index 5261, S222 (2026-11-07), frozen math revision 7aa86d85a019c1b5744e217af7c38e608234b470. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/README.md). This resolves the monotonicity question on every separated support and gives eventual strict growth for every fixed finite support. It does not settle the first diagonal layers for arbitrary interleaved support, or unrestricted Chan–Pak.

## Setup and theorem

On labels 0,...,n-1 all consecutive arcs point downward. A tile (a,b), b-a>=2, reverses the downward arc to a->b. Zero diagonal extension by r replaces every tile (a,b) by (a,b+r) on n+r labels, with all other arcs downward. Suppose a cut c separates every tile: a<c<=b. Write L=[0,c), U=[c,n). Then diagonal extension is exactly insertion of r transitive middle vertices between L and U, with U->middle->L and unchanged old arcs. This is a *common physical embedding*, unlike diagonal anchoring with interleaved endpoints.

Consider every permutation P of the old labels which descends within each same-shore consecutive pair and uses a permitted tile for every L->U transition. U->L transitions may be either permitted or forbidden. Let u(P) count L->U transitions, b(P) count forbidden U->L transitions, and g(P)=1+u(P). Define N(g,b) as the number of such permutations. Then for every r>=0,

    H_r = sum_(g,b) N(g,b) sum_(j=0)^b (-1)^j binom(b,j)(g-j)^r,

using 0^0=1. In particular H_0 is the sum of N(g,0).

Proof: delete the r new labels from a Hamilton path. A deleted block can occur only between U and L, before an initial L, or after a terminal U. No same-shore or L->U gap can contain new vertices. Counting crossing transitions and the two endpoint indicators gives exactly 1+u eligible slots (telescoping the binary shore sequence). A forbidden U->L transition needs a nonempty slot; every other eligible slot is optional. Assign the r distinctly named new vertices to slots, placing each assigned subset in its unique descending order. Inclusion-exclusion on the b mandatory slots gives the formula; the assignment and resulting path determine each other. No probabilistic assumption or cancellation in the counting interpretation.

The ordinary all-descending path has one optional slot. Every other actual old Hamilton path uses at least one tile, so has at least two optional slots. Therefore

    H_r >= 1 + 2^r (H_0-1).

This is strict for r>=1 and nonempty support: take a tile with shortest skip. The vertices a,a+1,b form a directed triangle (shorter skips are downward, including (a+1,b)). Each of its three Hamilton paths independently extends to the full tournament by successive insertion (prepend if the new vertex beats the first, append if beaten by the last, otherwise find a transition from a vertex beating it to a vertex it beats). Different old paths retain distinct restrictions. Hence H_0>=3. Applying the same bound at each subsequent rung gives strict increase and a defect-doubling lower bound at each step.

## Leading exponent is a named matching, not a spectral approximation

Let nu be the maximum matching size of the bipartite graph of tiles L->U. Every upward transition has distinct lower and upper endpoints, so u<=nu. Conversely concatenate the nu matched upward pairs in any order, placing unused upper labels in a decreasing initial run and unused lower labels in a decreasing terminal run. This is an admissible permutation P in the above relaxed bank, since forbidden downward gaps are expressly allowed and can be repaired. Thus the largest slot count is nu+1. The coefficient of (nu+1)^r is A=sum_b N(nu+1,b)>0; all lower bases are <=nu. In particular for fixed nonempty support H_r=A(nu+1)^r+O(nu^r) as r->infinity, and for r>=1 there is an exact constant-coefficient recurrence with roots 1,...,nu+1.

More explicitly for each maximum matching M, let L_M,U_M be its endpoints. Then

    A = nu! sum_M product_(l in L\L_M)(1+#{a in L_M:a<l})
                   product_(h in U\U_M)(1+#{b in U_M:b>h}).

Indeed order the upward pairs; split the old permutation into decreasing shore runs. Every unused lower label can be assigned to the terminal lower run or to the run ending at a strictly smaller matched lower label. Every unused upper label can be assigned to the initial upper run or to a run starting at a strictly larger matched upper label. Each assignment gives exactly one permutation in the relaxed bank. This is a maximum matching permanent with literal endpoint weights, related to [S216's maximum module-run matching](https://github.com/eliottcassidy2000/each-problem/commit/87d1b3d3d7c312977d0bac23fea764f6e52622a4) but allowing repaired downward gaps. The leading exponent can be >2 even though every old path originally had the same fixed frame.

## Eventual theorem for arbitrary fixed support

Let a_max be the largest tile low endpoint and b_min the smallest tile high endpoint. Put r0=max(0,a_max-b_min+1). At r=r0 all shifted upper endpoints are strictly above every lower endpoint. The entire separated theorem applies from this rung, with ordinary insertion in the resulting middle cut. Thus every nonzero finite framed tiling grows strictly after at most r0 zero-diagonal layers and thereafter has a finite exact exponential spectrum. The bipartite graph here uses *two copies* of labels before separation: coincident original lower/upper endpoints are not identified. This is precisely why the initial unseparated layers are not implied. The actual per-rung question before r0 remains open.

## Replay

Exact independent subset DP counts every directed Hamilton path, without the slot formula; compare to the relaxed-permutation ledger for all separated tile masks at n=3,...,7, all cuts, r=0,...,3. 5,828 cut-marked boards, 23,312 exact count checks, 17,424 nonzero positive-rung lower-bound checks. Counts are integers below 2^53 for these orders (n+r<=10). Example n=5,c=2, tiles (0,2),(0,3),(0,4): N(2,0)=8,N(2,1)=6,N(1,0)=1. H_r=14*2^r-5; first values 9,23,51,107,219,443.

```js
function H(n,arcs){
 let out=Array.from({length:n},(_,i)=>(1<<i)-1);
 for(let [a,b] of arcs){out[a]|=1<<b;out[b]&=~(1<<a)}
 let dp=Array.from({length:1<<n},()=>new Float64Array(n));
 for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s][i])
  for(let t=out[i]&~s;t;t&=t-1){let b=t&-t,j=31-Math.clz32(b);dp[s|b][j]+=dp[s][i]}
 return dp.at(-1).reduce((a,b)=>a+b,0)
}
function ledger(n,c,arcs){
 let rev=new Set(arcs.map(x=>x.join(","))),bank={};
 function rec(path,mask,u,b){
  if(path.length===n){let key=(1+u)+","+b;bank[key]=(bank[key]??0)+1;return}
  let a=path.at(-1);
  for(let v=0;v<n;v++)if(!(mask>>v&1)){
   if(a===undefined)rec([v],1<<v,0,0);
   else if(a<c&&v>=c){if(rev.has(a+","+v))rec([...path,v],mask|1<<v,u+1,b)}
   else if(a>=c&&v<c)rec([...path,v],mask|1<<v,u,b+Number(rev.has(v+","+a)));
   else if(a>v)rec([...path,v],mask|1<<v,u,b)
  }
 }
 rec([],0,0,0);return bank
}
function evalBank(bank,r){
 let x=0;
 for(let [key,count] of Object.entries(bank)){
  let[g,b]=key.split(",").map(Number),v=0,C=1;
  for(let j=0;j<=b;j++){v+=(-1)**j*C*(g-j)**r;C=C*(b-j)/(j+1)}
  x+=count*v
 }
 return x
}
let checks=0,boards=0,strict=0;
for(let n=3;n<=7;n++)for(let c=1;c<n;c++){
 let e=[];
 for(let a=0;a<c;a++)for(let b=c;b<n;b++)if(b-a>=2)e.push([a,b]);
 for(let mask=0;mask<1<<e.length;mask++){
  let arcs=e.filter((_,i)=>mask>>i&1),bank=ledger(n,c,arcs),h=H(n,arcs);boards++;
  for(let r=0;r<=3;r++){
   let f=evalBank(bank,r);
   if(f!==H(n+r,arcs.map(([a,b])=>[a,b+r])))throw Error("count");
   checks++;if(r&&mask){if(f<1+(h-1)*2**r)throw Error("gap");strict++}
  }
 }
}
console.log({checks,boards,strict})
```

## Archive and peer connections

* [THM-291](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-291-mode-b-multilinear-recursion.md): zero-leg chart source/sink gives H unchanged, unlike the separated middle interval.
* [THM-284](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-284-linear-coefficient-formula.md): a single marked long arc has H-1 exactly doubling; here multiple ascent assignments produce the larger matching exponent.
* [THM-793](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-793-mode-b-line-tower.md): a Boolean shell restriction is not incidence descent; the separated cut is the precise condition which restores the embedding.
* [Hardy's score-cut decoder](https://github.com/eliottcassidy2000/each-problem/commit/87b1babc5f59325a5269965aaf6551115d117c72) likewise keeps a physical cut before reading a scalar Hamilton count. Here the cut repairs forbidden contacts, and the matching number controls the exponential rate.
