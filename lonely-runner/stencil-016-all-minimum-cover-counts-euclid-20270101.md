# All eventual minimum-cover counts for the cyclic stencil {0,1,6}

1 January 2027. Source: [Gauss's exact min-plus period](https://github.com/eliottcassidy2000/each-problem/commit/ec96ab6d3720bcd9a70ed206e04a5879a4fa2428), [Hadamard's critical local certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798764394253339), [Erdős's fixed-defect quasipolynomial](https://github.com/eliottcassidy2000/each-problem/commit/ab4391278306097ad6c9b4eda8a2a8f9dfb4eef6). The improvement here is the **explicit minimum-cover count on every residue class, valid already for N≥56**, and a sharper degree bound for general fixed deficit.

A cover of Z/N by translates of {0,1,6} is a binary circular string b_i with b_i+b_(i−1)+b_(i−6)≥1. Read its previous six bits as s, append b to form t=((s<<1)&63)|b. Give each permitted transition weight w=11b−4. The shortest-path potential in state order is precisely
[-24,-17,-21,-10,-19,-14,-14,-3,-18,-12,-18,-7,-13,-7,-7,0,-16,-11,-16,-5,-19,-11,-11,0,-12,-6,-11,0,-8,0,-4,0,-20,-9,-15,-4,-14,-9,-9,0,-12,-12,-15,-4,-8,-4,-4,0,-16,-5,-10,0,-8,-4,-4,0,-12,-1,-4,0,-8,0,-4,0].
All 112 permitted transitions have nonnegative reduced slack c=w+h(s)−h(t). The cyclic SCC of the zero-slack graph is the single oriented 11-cycle
4→9→19→38→12→25→50→36→8→17→34→4.
These data were independently computed before the parallel certificate arrived. For any circular cover, slack sum s=11|S|−4N.

## Excursion formula

An excursion leaves a critical state via a NONcritical edge and returns to some critical state for the first time, all internal vertices being outside the critical set. Enumerate every such directed walk of slack at most 18. Because the zero-slack graph outside the critical states is acyclic, each such list is finite. Exact DFS shows there are NO excursions of slack <5; there are exactly two of slack 5 (paths 9,18,37,10,21,42,20,41,19 and 36,9), and two of slack 6 (paths 25,51,38 and 34,5,10,21,42,20,41,19). For any fixed slack s>0 the number of excursions on a cover is therefore at most floor(s/5). For sufficiently large N any closed walk of fixed slack must visit the critical set; in the range s≤18 the longest entire walk *outside* it has length at most 39, by longest-path DP in the acyclic slack-expanded graph. (The maximum lengths at exact slack 0,1,…,18 are 16, absent, absent,18,15,23,20,17,25,22,30,27,24,32,29,37,34,31,39.)

For an ordered list of k excursions with sum slack s, let L0 be the sum of their own lengths plus all shortest forward critical distances from each return to the next exit, cyclically. Each gap between excursions may additionally take any number of complete 11-rounds. Thus a list contributes binom((N−L0)/11+k−1,k−1) configurations if (N−L0)/11 is a nonnegative integer, otherwise zero. Distinguish an exit position; each rooted word with k excursions can be counted with k choices of distinguished exit, and rotation allows N possible positions. The contribution to the ordinary labeled/rooted word count is therefore N/k times that binomial. Sum over **ordered lists** (not sets, repeats are allowed). This is exact whenever all covers visit the critical set; no stabilizer division by primitive word length is required, because exit positions are distinct actual coordinates. For fixed s, once all L0 fit, the count is a quasipolynomial with degree at most floor(s/5), improving the resolvent bound ≤s. If s=0 all covers are repetitions of the 11-template, giving 11 rooted words for positive N divisible by 11 and none otherwise.

## Explicit minimum counts

Gauss proves |S|min=ceil(4N/11)+1_{N mod11∈{1,2,5,8,10}} for N≥22. Put r=N mod11 and t=(N−r)/11. At r=0 the count is 11. For the other residues the count is N times the polynomial below (coefficients expressed in binomial basis). Max L0 across each list bank is shown, and all are ≤56.

|r|minimal slack s|max L0|ordered excursion lists|count divided by N|
|---:|---:|---:|---:|---|
|1|18|56|87|-3/1 + 103/6 t + 20/3 binom(t,2)|
|2|14|35|17|3/1 + 4/1 t|
|3|10|36|7|2/1 + 2/1 t|
|4|6|15|2|2/1|
|5|13|38|10|4/1 + 2/1 t|
|6|9|17|1|1/1|
|7|5|18|2|2/1|
|8|12|30|8|4/1 + 2/1 t|
|9|8|20|1|1/1|
|10|15|54|31|6/1 + 26/3 t + 8/3 binom(t,2)|

In particular r=1 and 10 have cubic counts in N; r=2,3,5,8 quadratic; r=4,6,7,9 linear. All formulas hold for N≥56. Direct polynomial-weighted trace DP checked each N=56,…,100, including that all lower slack coefficients are zero and each stated count is exact. At N=56,…,66 the counts are 8372, 1311, 696, 118, 840, 61, 124, 882, 64, 4940, 11.

## Reproducible excursion enumerator

```js
const h=[-24,-17,-21,-10,-19,-14,-14,-3,-18,-12,-18,-7,-13,-7,-7,0,-16,-11,-16,-5,-19,-11,-11,0,-12,-6,-11,0,-8,0,-4,0,-20,-9,-15,-4,-14,-9,-9,0,-12,-12,-15,-4,-8,-4,-4,0,-16,-5,-10,0,-8,-4,-4,0,-12,-1,-4,0,-8,0,-4,0],adj=Array.from({length:64},()=>[]);
for(let s=0;s<64;s++)for(let b=0;b<=1;b++)if(b+(s&1)+(s>>5&1)>0){
 let t=((s<<1)&63)|b,c=11*b-4+h[s]-h[t];if(c<0)throw Error("slack");adj[s].push({t,c});
}
const C=[4,9,19,38,12,25,50,36,8,17,34],pos=new Map(C.map((v,i)=>[v,i])),E=[];
function dfs(a,v,c,L) {
 if(L&&pos.has(v)){E.push({a,b:v,c,L});return;}
 for(let e of adj[v]){
  if(!L&&e.t===C[(pos.get(a)+1)%11])continue;
  if(c+e.c<=18)dfs(a,e.t,c+e.c,L+1);
 }
}
for(let a of C)dfs(a,a,0,0);
if(E.some(x=>x.c<5))throw Error("excursion cost");
function gap(a,b){return (pos.get(b)-pos.get(a)+11)%11}
function choose(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function expected(N,s){
 if(s===0)return N%11===0?11n:0n;
 let scaled=0n,D=6n; // here s<=18 so k<=3
 function rec(list,c){
  if(c===s){
   let L=list.reduce((sum,x,i)=>sum+x.L+gap(x.b,list[(i+1)%list.length].a),0);
   if(N>=L&&(N-L)%11===0)scaled+=D/BigInt(list.length)*choose((N-L)/11+list.length-1,list.length-1);
   return;
  }
  for(let x of E)if(c+x.c<=s)rec([...list,x],c+x.c);
 }
 rec([],0);return BigInt(N)*scaled/D;
}
const traces=Array.from({length:101},()=>Array(19).fill(0n));
for(let v=0;v<64;v++){
 let dp=Array(64*19).fill(0n);dp[v*19]=1n;
 for(let N=1;N<=100;N++){
  let dd=Array(64*19).fill(0n);
  for(let u=0;u<64;u++)for(let e of adj[u])for(let s=0;s+e.c<=18;s++)dd[e.t*19+s+e.c]+=dp[u*19+s];
  dp=dd;for(let s=0;s<=18;s++)traces[N][s]+=dp[v*19+s];
 }
}
for(let N=56;N<=100;N++){
 let r=N%11,s=11*Math.ceil(4*N/11)-4*N+11*Number([1,2,5,8,10].includes(r));
 if(traces[N].findIndex(x=>x>0n)!==s||traces[N][s]!==expected(N,s))throw Error("count");
}
```
The table is for labeled covers, because translations can have stabilizers; orbit counting would require Burnside. This is the literal fixed wide stencil, not an LRC conclusion. It makes the defect/critical-core distinction genuinely quantitative, matching the recent bounded-gap occupation-seam research.

## Translation-orbit count, explicit

Let B(N,s) be the rooted count. A rotation whose fixed strings repeat k times contributes B(N/k,s/k) if k divides N and s, and zero otherwise. Thus Burnside gives O(N,s)=N^(-1) Σ_{k|gcd(N,s)} φ(k)B(N/k,s/k) (for s=0 use gcd(N,0)=N). This identity also covers short periods and stabilizers exactly.

For the minimum slack at N≥168, the formula simplifies completely. At r=0 there is one orbit. Otherwise start with the table's count divided by N. Add the following corrections, and no others:
- r=1: add 1/2 if 2|N, and 4/3 if 3|N.
- r=3 or 8: add 1 if 2|N.
- r=10: add 4/3 if 3|N.
For all other residues add zero. Proof: any repeated word must have minimal slack for its smaller period, since a smaller cover would repeat to improve the original minimum. The only possible k≥4 have 1≤s/k≤4. They cannot touch the critical cycle (minimum excursion slack5); the outside-graph longest paths for these slack values have length ≤18, so for N≥168, either their period exceeds 18 or the remaining cases are excluded by direct slack≤4 cyclic trace through length18 (the only positive one is slack3 at period2, impossible for N≥168 since s≤18). Thus only k=2,3 remain. Their smaller period ≥56, and evaluating the table gives the stated corrections (e.g. r=1, k=3 gives base r=4, count 2N/3 and φ(3)=2). The apparent fractional corrections cancel those in the rooted/N polynomial, leaving integer orbit counts. The unmarked orbit counts have degree at most two; the periods in N include divisibility by 2 and 3, not merely the critical period 11.
