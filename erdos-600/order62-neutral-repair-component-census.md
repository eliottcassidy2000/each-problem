# Neutral connected repairs of the order-62 witness

The [certificate-component method](https://github.com/eliottcassidy2000/math/blob/361f462ad99092a34b599865385409a2a713ca88/research/erdos600_order62_connected_repair_certificates_five_20261214.md) proves no gain on the 648-edge order-62 host with at most five old deletions. Its eligible ties can also be classified by actual legality, extending the earlier check at five deletions to all smaller layers.

| Connected deletions | Individually eligible ties | Legal neutral replacements |
|---:|---:|---:|
| 1 | 48 | 24 |
| 2 | 150 | 114 |
| 3 | 28 | 28 |
| 4 | 0 | 0 |
| 5 | 32 | 0 |

Each row counts deletion supports, not quotient graphs. For a tied support the eligible additions are forced if the edit is to be neutral, so there is at most one legal neutral replacement.

## Consequence for disconnected neutral moves

For any at-most-five deletion support D, the certificate components give E(D)=⋃E(D_i) with |E(D_i)|≤|D_i|. If a neutral edit survives, all these inequalities must be equalities and the eligible sets of distinct components must be pairwise disjoint. Hence **every component size is 1, 2, or 3**; in particular no connected size-four or size-five neutral move can be used as a seam. This deduction uses only the absence of ties at four and the full-legality test at five *when there is just that component*, which is automatic under the budget. For smaller components, positivity of pages can depend on other components, so the table does not assert that every global neutral edit restricts to a legal neutral edit on each component.

In zero-based vertices of the published witness, deleting {2,22} and inserting {0,22} is a concrete neutral one-edge move. It is a starting point for exploring the plateau, rather than claiming local non-gain proves global maximality. A sequence of neutral moves changes the witness, so the original certificate does not constrain every later tangent space.

## Replay

Load the published JavaScript certificate and replace its last histogram line with the following. The earlier assertions are unchanged.

```js
const neutral={};
for(const [D,I] of z.bad){
 if(D.length!==I.length)continue;
 const A=witness62();
 for(const e of D){const [u,v]=R.ee[e];A[u][v]=A[v][u]=0;}
 for(const e of I){const [u,v]=R.base[e];A[u][v]=A[v][u]=1;}
 let legal=true;
 for(let u=0;u<A.length;u++)for(let v=u+1;v<A.length;v++)if(A[u][v]){
  let d=0;for(let w=0;w<A.length;w++)d+=A[u][w]&A[v][w];
  if(d<1||d>2)legal=false;
 }
 (neutral[D.length]??=[0,0])[+legal]++;
}
if(JSON.stringify(neutral)!=='{"1":[24,24],"2":[36,114],"3":[0,28],"5":[32,0]}')
 throw Error("neutral census");
```

No conclusion for unrestricted order 62 or for #600 as a whole is implied.

## Six-deletion update

The [six-deletion eligibility census](https://github.com/eliottcassidy2000/math/blob/f8264407a6085a393f26e888f70a4653269e8cf1/research/erdos600_order62_six_deletion_joint_cap_obstruction_20261214.md) admits 400 connected deletion supports with exactly six individually eligible insertions, and 48 with seven. None gives even a neutral repair. For the former 400, test all six insertions: 144 give both a zero-page edge and a three-or-more-page edge; 256 give an overfull edge only. For the latter 48, test each of the seven six-insertion subsets: all 336 have an overfull edge and no zero-page edge. Thus within six deletions every neutral edit must still consist of certificate components of size at most three. As before, this does not assert separate legality for the components.

To replay, use the [six-deletion script](https://github.com/eliottcassidy2000/math/blob/3cfed91d9f7a7a86df2b7ba7ded2240efe745362/research/erdos600_order62_six_deletion_joint_cap_obstruction_20261214.js), retaining equality when collecting the candidate supports. For each candidate at size six, choose all six eligible edges if exactly six occur, otherwise drop each of the seven edges in turn. Reuse its full page-check loop and tally the two flags (an overfull edge and a zero-page edge) instead of asserting positive gain.

## A first pass through the plateau

After each of the 166 connected legal neutral moves of sizes 1, 2, and 3 in the table, recompute minimal upper-eligibility certificates on the new graph, using its own edge and nonedge labels. At radius three none of the resulting 166 graphs admits an improvement. To replay, for each legal neutral leaf of the first script, pass its edited adjacency to blockers(A,3) and then connected. At most three removed edges from each new graph can be split by exactly the same component argument: any connected positive surplus would have to appear in a visited support. In this pass even the individually eligible counts never beat the deletion cost (the single connected certificate-replay test can be strengthened by checking all baseline eligible edges first: if a baseline nonedge is upper-eligible the script must report and handle it rather than suppress the empty certificate).

The particular one-edge swap {2,22}→{0,22} stays non-gaining through radius five on the new witness. Its connected histogram matches the original exactly through radius three, then changes to:
- radius four: (7418,15122,1770) for one through three candidates;
- radius five: (13168,57706,29046,114,24) for one through five candidates.

Thus the two hosts have genuinely different certificate neighborhoods, not merely different labels. These are finite plateau checks, not a closure theorem for arbitrary sequences of neutral switches.
