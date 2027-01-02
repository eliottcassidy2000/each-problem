# Rhythm columns: exact marked-SCC refinement of the finite walk relaxation

Source read independently: OpenAI/math, pinned [§19 Rhythm and reachability along cyclic walks](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/rhythm.tex), full section through restriction/reversal/deposit/gather. This note strengthens the finite graph relaxation, not the geometric existence claim or the actual verification program.

## Exact column test

Use exactly the source's doubled state graph G for a given input column and its allowed arc/comparison pairs; retain the source's special pairs S (equality with vital flag). An allowed marked pair e=(a,b) appears on a closed finite directed walk containing at least one special pair **if and only if** both its endpoints lie in a strongly connected component C which contains an internal special pair.

Necessity: all vertices of a closed walk are mutually reachable. Sufficiency: choose special pair s=(u,v) inside C, and concatenate e, a path b→u, s, and a path v→a. Zero-length paths are allowed. This also covers e=s by a closed walk through e. Thus the exact finite relaxation can be computed with one SCC decomposition and one edge scan, per column. If there are several required kinds of marks, require each kind to have an internal pair in C; concatenate connecting paths to realize any finite list of marks and chosen pairs in that component.

The source's performance definition says that every finite set of phases extends to a cyclic walk of its fixed designated arc occurrences. Choose the anchor and end phases and the occurrence to protect. Its lifted cyclic walk satisfies the allowed comparisons and contains a special pair, exactly as in the Column Lemma. Therefore replacing the source F/B report by the marked-SCC report still preserves every actual performance. No new geometric assumption is made. The source F/B report was only a necessary criterion, and remains correct.

The source F/B construction searches nonspecial paths from a special destination and back to a (possibly different) special source. This can retain a one-way bridge between two recurrent components. For example take two states a,b with a vital end equality loop at each of a,b. Add an ordinary PRE arc a→b, non-end. Permit just the corresponding label/comparison pairs in the column. The end equality loops in the doubled-state graph sit at (a,0),(b,0) and are special. The PRE bridge joins (a,0) to (b,0). Both its endpoints meet the forward/backward tests yet no closed walk traverses that bridge. The marked-SCC filter eliminates it. This is a legal toy Pulse/column, not a claim that such a bridge occurs in the paper's physical instance.

## Joint compatibility: a stronger marked register

For any **one fixed actual anchor occurrence**, every designated pair of the signal lies in the same admissible SCC. Indeed any two designated occurrences can be included with the anchor and end phases in one finite cyclic walk. Hence they are mutually reachable. More generally any finite bank of marked allowable edges is jointly compatible in the abstract closed-walk relaxation exactly when all belong to a single SCC with an internal special. This makes the SCC ID a complete finite compatibility label for this relaxation, not merely an individual survival bit.

For distinct actual occurrences of the same anchor symbol, the source permits different anchor phases. The conclusion is applied to each occurrence separately; picking one SCC arbitrarily would not preserve support. Nor does abstract closed-walk compatibility assert a geometric realization or the stronger fixed-designation condition of a full performance.

## Exact toy census

All simple directed graphs on three named states with loops, each potential arc absent/ordinary/special (3^9=19683 cases). Among 19171 cases with at least one special arc, the F/B rule retains 99987 edge occurrences, and the exact closed-walk rule retains 96063. Thus 3924 excess edges in 2556 cases. An arbitrary finite labeled graph census, not a census of physical crowns. Replay:

```js
const n=3;
function closure(es,seed,rev=false){
 const r=new Set(seed);let more=true;
 while(more){more=false;for(let [a,b] of es){
  if(rev)[a,b]=[b,a];
  if(r.has(a)&&!r.has(b)){r.add(b);more=true}
 }}
 return r;
}
let bad=0,extra=0,kept=0,exact=0,cases=0;
for(let code=0;code<3**9;code++){
 let x=code,A=[],S=[],N=[];
 for(let i=0;i<9;i++){
  let t=x%3;x=Math.floor(x/3);if(!t)continue;
  let e=[Math.floor(i/3),i%3];A.push(e);(t===1?N:S).push(e)
 }
 if(!S.length)continue;cases++;
 const F=closure(N,S.map(e=>e[1])),B=closure(N,S.map(e=>e[0]),true);
 const R=Array.from({length:n},(_,i)=>closure(A,[i]));let did=false;
 for(const [a,b] of A){
  const legacy=F.has(a)&&B.has(b);
  const ok=S.some(([s,t])=>R[b].has(s)&&R[t].has(a));
  if(ok&&!legacy)throw Error("source completeness");
  if(legacy)kept++;if(ok)exact++;
  if(legacy&&!ok){did=true;extra++}
 }if(did)bad++;
}
if(String([cases,kept,exact,extra,bad])!=="19171,99987,96063,3924,2556")throw Error("receipt");
```

The method keeps the actual closed component rather than just marginal forward/backward contact. The three analogous archive mechanisms are the [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), and [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). In the Collatz functional graph, a nontrivial recurrent SCC would be a cycle, but absence of such SCCs alone still permits nonterminating rays. This is not a proof of Collatz or HN. The source implementation deliberately batches 256 columns, so the proposed stronger criterion is not claimed to be faster in wall-clock time.

## Conversation C002 source receipt

Independently read the entire owner-provided C002 range [11782,19017) from Slack file F0D0483V8P9. Full source length 1147554 UTF-16 units; FNV-1a checksum d581282c verified. Its mathematical analogies distinguish directional relationships from bidirectional ones and an angularly repeated phase from an actual repeated developmental state. The graph theorem supplies a literal distinction of these two registers: a comparison flag can repeat while its actual endpoint lies in a different SCC, and a one-way edge can survive two marginal reachability tests without any closed walk. The cyclic-walk criterion above is exact in the stated finite graph model. This does not inherit Bott periodicity as a theorem about development or Collatz.
