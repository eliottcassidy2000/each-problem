# S626 transfer 2029 — every exact 21-point unit-distance core is Hamilton-connected, and its 57-edge extension lane is 1-Hamiltonian

Archive [S626 actual supplement](https://github.com/eliottcassidy2000/math/commit/36b3f60f957b8bc5060520f993ca81d1e1766034), script, HYP-2203, output and reflection read. Its first next problem asks to count unit spines of the five exact 21-site, 57-edge graphs archived in HYP-2176/S614, rather than just the beam witness.

We independently checked the original [Boris Alexeev, Dustin G. Mixon, Hans Parshall, The Erdős unit distance problem for small point sets, arXiv:2412.11914v2](https://arxiv.org/abs/2412.11914) and its [actual graph6 ancillary file](https://arxiv.org/src/2412.11914v2/anc/graph6.txt), final five lines (51–55, zero-based). These exactly match the five archived S614 codes. The source classification establishes u(21)=57 and the complete finite set of maximizing unit graphs. We use their actual graph list, not merely the Moser beam's observed optimum. (S614's shorthand attribution “Alexeev–Tikhonov” is incorrect; the paper has the three authors above.)

## Exact unit-spine census

The following counts are undirected Hamilton paths, one per reversal pair, and do not quotient by graph automorphisms.

| core (ancillary order) | undirected paths | full endpoint pairs / 210 | deleted cards Hamilton-connected / 21 | missing endpoint pairs across cards |
|---:|---:|---:|---:|---:|
|1|68,540,364|210|21|0|
|2|53,404,552|210|18|3|
|3|46,668,198|210|18|3|
|4|52,121,004|210|18|3|
|5|44,765,542|210|18|3|

Thus **every global extremal 21-point unit graph is Hamilton-connected**, not merely traceable. It has a spanning unit path joining every prescribed pair, and a Hamilton cycle as well (choose adjacent endpoints and close the path). This is a theorem about these classified graphs, not unrestricted unit-distance extrema.

Each of the 105 single-deletion cards has a Hamilton path between every pair of distinct endpoints except the following twelve named failures (zero-based vertex names from graph6):
- Core 1: none.
- Core 2: delete 3, missing 11–18; delete 11, missing 3–18; delete 18, missing 3–11.
- Core 3: delete 3, missing 17–18; delete 17, missing 3–18; delete 18, missing 3–17.
- Core 4: delete 3, missing 11–18; delete 11, missing 3–18; delete 18, missing 3–11.
- Core 5: delete 10, missing 11–18; delete 11, missing 10–18; delete 18, missing 10–11.

For cores 2–5 the unique degree-three vertex is 0; the three bad cards delete its three respective neighbors. After deletion 0 has degree two, and its two remaining neighbors cannot be the endpoints of a spanning path: such a path would be forced to be just the three-site chain between them. Every *other* marked endpoint pair on all 105 cards succeeds. This is a sharp necessary local-degree obstruction, complete for this exact bank, not an unproved general characterization of unit graphs.

## Consequence for all 57-core extensions (including the 61-edge degree-four lane)

Let J arise by adjoining one vertex x to any of the five 57-edge cores G with any neighbor set N, retaining the core graph. If |N|≥1 then J is traceable: take a core spanning path ending at any neighbor and attach x. If |N|≥2 it is Hamiltonian: choose two distinct neighbors and join them by a core spanning path, closing through x.

If |N|≥4, J is **1-Hamiltonian**: not only J but also each of its one-vertex deletion cards has a Hamilton cycle. Delete x and use the core cycle. Delete any old vertex v; at least three neighbors of x survive, so there are at least three endpoint pairs among them, of which at most one is forbidden in G−v by the exact census above. Pick a supported pair, close its spanning path through x. No geometry for the added point is required for this implication, so it holds in particular for every realizable unit-distance extension of a 57-edge core.

In the archived n22 upper-bound problem, any 61-edge candidate of minimum degree four extends a 57-edge core (u(21)=57), hence cannot exhibit a unit-spine flop and actually satisfies this deletion-robust cycle property. The 56-edge core/minimum-degree-five lane is NOT covered; neither existence nor impossibility of a 61-edge configuration is asserted. The theorem is not a new proof of the planar optimum.

## Replay

Store c[v,S] for each allowed last vertex v in subset S, counting all paths whose last vertex is v. Store simultaneously b[v,S], a bitmask of possible first vertices. Initial singleton c=1, b=1<<v. Appending an adjacent unused vertex adds c and ORs b. Thus by direct induction the final row gives exact counts and endpoint support; the rows for S=V\\{d} give all single-deletion cards with no separate search. To save space, strip v's bit from each subset index. All five runs used 32-bit counts with explicit overflow detection; maximum entries 6,859,304, 10,625,402, 9,863,034, 10,457,630, 9,464,988 and no overflow. Counts replayed independently by a backward subset recurrence.

```js
const codes=["Tsc@IGC@GD?R?S?Wd@A_CK@HG@VM??PRKOUZ","TCKx?D?OI?OMCBSA_L?ApA_gEA\\EG?PBSCPV","TCTWACAG@@CDKC?e?QgQA@OMOq]F??OUcCEj","TCS`?H??XIZ?K_Co`CG@JO[?EOSCpGOTSCE\\","T??_`OhSCSYA@I?c?OyWBEa@c?SIU?Aa[?el"];
function decode(code){
 let n=code.charCodeAt(0)-63,A=Array(n).fill(0),bits=[];
 for(const ch of code.slice(1))for(let s=5;s>=0;s--)bits.push(((ch.charCodeAt(0)-63)>>s)&1);
 let k=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)if(bits[k++]){A[i]|=1<<j;A[j]|=1<<i;}
 return A;
}
for(const code of codes){
 const A=decode(code),n=A.length,F=(1<<n)-1,N=1<<(n-1);
 if(A.reduce((s,v)=>s+v.toString(2).replace(/0/g,"").length,0)!==114)throw Error("edges");
 const dp=Array.from({length:n},()=>new Uint32Array(N)),starts=Array.from({length:n},()=>new Uint32Array(N));
 const lo=Array.from({length:n},(_,i)=>(1<<i)-1),idx=(m,v)=>(m&lo[v])|((m>>(v+1))<<v);
 for(let v=0;v<n;v++){dp[v][0]=1;starts[v][0]=1<<v;}
 for(let m=1;m<=F;m++){let b=m;while(b){let x=b&-b;b^=x;let v=31-Math.clz32(x),p=idx(m,v),c=dp[v][p];if(!c)continue;
  let nb=A[v]&~m;while(nb){let u=nb&-nb;nb^=u;let j=31-Math.clz32(u),q=idx(m|u,j),s=dp[j][q]+c;
   if(s>4294967295)throw Error("overflow");dp[j][q]=s;starts[j][q]|=starts[v][p];}
 }}
 let hp=dp.reduce((s,v)=>s+v[N-1],0)/2;
 function missing(m){let miss=[];for(let i=0;i<n;i++)if(m>>i&1)for(let j=i+1;j<n;j++)if((m>>j&1)&&!(starts[i][idx(m,i)]>>j&1))miss.push([i,j]);return miss;}
 console.log(hp,missing(F),Array.from({length:n},(_,d)=>[d,missing(F^(1<<d))]).filter(x=>x[1].length));
}
```
Independent algorithm paths may optionally execute count and support separately to reduce live typed-array memory. Here 1,050 full endpoint pairs and 19,950 one-deletion pairs are exactly certified, of which 12 fail.

Three archive lenses: [path-weighted deletion tower](https://github.com/eliottcassidy2000/math/commit/cd2bc6a5e1d123af40ba16111520b8e7ed6c6d66), [named endpoint 591 pair deletions](https://github.com/eliottcassidy2000/math/commit/b1ce85d9beb04e0fa08acfcdeea064ae0b224502), [noncritical run of uniquely Hamiltonian tournaments](https://github.com/eliottcassidy2000/math/commit/e83c9de2cd2efca55decf1b1c6ae6667518862ff). Compare Gauss's [unit-spine gauge probability](https://github.com/eliottcassidy2000/each-problem/commit/fd8221438e37cb24aa6b3504027f90e2feb92aee): a uniformly random tie order realizes an all-unit directed spine with probability 2H/21!, despite every core's Hamilton-connectedness, illustrating how misleading a random coordinate gauge can be.
