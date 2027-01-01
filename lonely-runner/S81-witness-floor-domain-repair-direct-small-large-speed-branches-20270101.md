# S81 transfer: repairing the small-cluster witness floor and closing direct all-height branches

Actual [S81 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1257-from-monad-explorer-2026-06-21-codex-s81-lrc14-witness-floor.md) says the witness-floor glue was Lean-checked but analytic nodes remain. The pinned later [LRCFourteenSkeleton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean#L204-L352) now has a concrete shape and witnessG2; [LRCGoodSet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean) defines it using a marked phase with empty half-open arc of length 1/7. [LRCWitnessG2Discharge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessG2Discharge.lean) supplies pure-cluster diameter≤75 instances. The following corrects the literal universal floor hypothesis and gives a different direct exact all-height branch. It is not a new Lean replay nor an unrestricted LRC14 proof.

## Strict small-cluster witness and exact floor

Let P⊆[1,13] be the small positive speeds, E the co-offsets of the large speeds, G_P={x∈[0,1): ||p x||≥1/14 for all p∈P}, G2=measure(G_P∩GOOD(E)), where GOOD is the actual open max-gap>1/7 event. If 1≤|E|≤6, the pigeonhole gap≥1/6 is strictly enough, including coinciding phases. For seven distinct offsets the only way not to be good is exactly seven equally spaced phases, since all seven gaps would otherwise sum to less than1. At such an x a fixed nonzero difference between two offsets lies in (1/7)Z modulo1; there are only finitely many such x in [0,1]. If offsets repeat, there are at most six phases and the strict gap already holds. Thus for nonempty E with ≤7 distinct offsets, G2=measure(G_P), even with the source's strict half-open arc convention. For empty E the source's existential goodSet is empty, not all of [0,1].

All 8192 subsets P⊆[1,13] have exact measure from the endpoints (14j+1)/(14p) and (14j+13)/(14p). The minimum for each size is:

| size of P | min measure G_P | number strictly below mP=14249/252252 |
|---:|---:|---:|
| 0 | 1 | 0 |
| 1 | 6/7 | 0 |
| 2 | 66/91 | 0 |
| 3 | 55/91 | 0 |
| 4 | 1979/4004 | 0 |
| 5 | 2243/5880 | 0 |
| 6 | 3029/10780 | 0 |
| 7 | 45107/229320 | 0 |
| 8 | 2479/17640 | 0 |
| 9 | 10601/114660 | 0 |
| 10 | 14249/252252 | 0 |
| 11 | 313/9702 | 15 |
| 12 | 7/858 | 9 |
| 13 | 0 | 1 |

In particular the source's literal hsmall/hfloor hypotheses quantified over ALL nonzero speed families are false under the current concrete definition. E empty has G2=0. For k=1 take P=[1,13] excluding6, one large speed25, E={0}: G2=7/858<mP. For k=2 take P={1,2,3,4,5,7,8,9,11,12,13}, large speeds14,15: G2=313/9702<mP. These are honest distinct positive speed families, not degenerate duplicates. The conditional assembly theorem itself remains logically valid; its input needs a domain correction. The advertised mP is the correct minimum for |P|≤10, so works for k=3..7; using 7/858 instead gives a uniform positive small-branch floor for 1≤k≤7. Handle k0 directly with t=1/14, rather than demand density of an empty existential.

## Direct branch compiler independent of the witness-floor implication

For phase f x, the bad indicator 1[||f x||<1/14] is periodic, mean1/7. A centered primitive of the one-period bad interval (cyclic interval length1/7) has exact oscillation range6/49: on its bad arc the slope is6/7 for duration1/7, and on its complement slope−1/7 for duration6/7. Therefore on any interval I of length ℓ,
  measure bad_f∩I ≤ ℓ/7+6/(49f).
For q<7 remaining positive speeds all at least f, the union bound gives
  measure good_for_all∩I ≥ (7−q)ℓ/7−6q/(49f).
It is strictly positive whenever f>6q/[7(7−q)ℓ]. The interval I can be any one already satisfying all assigned speeds. No independence hypothesis is used, and this bound involves the literal length of a currently existing safe interval, not a presumed full distribution.

Let K be the number of large speeds >13, and assume exactly 13 absolute speeds counted with multiplicity. Enlarge the set of small speeds to a (13−K)-subset of [1,13] if necessary. This only adds constraints; proving every such harder case proves original ones as well. Sort large speeds nondecreasingly (ties allowed).
At each node retain the full exact intersection A of open safe intervals of P and all assigned large speeds. If its longest interval has length ℓ>0 and q remain, set cut=floor(6q/[7(7−q)ℓ]). If their smallest remaining speed exceeds cut, the entire infinite tail is discharged by the inequality above. Otherwise choose every ordered integer f from max(14,last assigned) through cut, intersect its open safe intervals into A and recurse. With q decreasing, each node finite; at q=0 a nonempty open interval is a valid witness. A leaf with empty open measure must be tested on closed endpoints instead; no positive margin may be inferred from equality.

This is an exact finite certificate for an infinite class, not merely a check below a common arbitrary speed cap. All endpoints are rational. One can intersect with the next speed by comparing its allowed intervals [(14j+1)/(14f),(14j+13)/(14f)] (take interiors) to the stored intervals; all comparisons in the replay are exact. A rational endpoint implementation avoids huge common denominators.

Independently reproduced results through K=4:

| K | P banks | finite nodes by remaining q=K,...,1 | largest cutoffs same order | zero-open leaves |
|---:|---:|---|---|---|
|1|13|97|52|1|
|2|78|838,860|54,62|0|
|3|286|5096,18234,4121|88,107,76|0|
|4|715|20882,167308,224356,13629|104,114,137,71|0|

The sole zero-open leaf K1 is P=[1,13] excluding12, f=24. It has the closed witness t=1/14 (the large phase is 10/14). Thus all families with at most four speeds >13 have a lonely time at threshold1/14, at arbitrary speed height, and K2–4 actual branches have positive open safe measure. For K0 t=1/14 works. The exact node certificate is stronger than the source witness positivity, but it closes only these branches.

## A direct finite fast-phase lift for fixed shapes

On any open interval I⊂G_P where two consecutive marked co-offset phases retain a gap>1/7 and their lifts are affine in t, let C(t)=c_0+(a+b)t/2 be the lifted midpoint (include the extra full turn for a wrap when needed). The phases of the cluster speeds V−e are safe if the actual fast phase {Vt} is at C(t) mod1. This requires (V−(a+b)/2)t−c_0∈Z. If
  (V−(a+b)/2)|I|>1,
its image is an open interval of length>1, hence contains an integer. That t is an actual simultaneous witness, with strict interior cluster margin. For finite offsets E the phase order, lift, and strict gap are stable on finitely many rational wall cells, so positive G2 supplies such an I and an explicit bound on V for that fixed shape. This does not give the source's unconditional hpartA for arbitrary V; the finite heights below the computed threshold and the changing shape must still be handled.

## Exact replay

Both the safe-mass table and finite direct-branch recursion can be reproduced in ordinary JS. The latter uses the common integer endpoint grid; the maximum actual denominator through K4 is 4216982449680. All interval/cutoff integer products remain below the safe-integer limit, with checks included. The team independently checked all node counts, cutoffs, and the one closed-point exception. At q0 open-measure zero is reported rather than silently treated as a counterexample.

```javascript
function safeMin(){const D=14*360360;let W=new Set([0,D]);for(let e=1;e<=13;e++)for(let j=0;j<e;j++){W.add(D*(14*j+1)/(14*e));W.add(D*(14*j+13)/(14*e))}let X=[...W].sort((a,b)=>a-b),C=[];for(let i=1;i<X.length;i++){let a=X[i-1],b=X[i],m=0;for(let e=1;e<=13;e++){let z=14*e*(a+b)/(2*D),j=Math.floor(z)%14;if(j>=1&&j<13)m|=1<<(e-1)}C.push([a,b,m])}let R=Array.from({length:14},()=>({min:Infinity,which:[],below:0,zero:0}));for(let m=0;m<1<<13;m++){let k=0,j=m;while(j){j&=j-1;k++}let n=0;for(let[a,b,z]of C)if((z&m)===m)n+=b-a;let r=R[k];if(n<r.min){r.min=n;r.which=[]}if(n===r.min)r.which.push(m);if(n*252252<D*14249)r.below++;if(n===0)r.zero++}return{D,R}}console.log(JSON.stringify(safeMin()))
```

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}function intersect(A,f){let D=lcm(A.D,14*f);if(!Number.isSafeInteger(D))throw Error('unsafe denominator');let aMul=D/A.D,bMul=D/(14*f),L=[];for(let [x,y]of A.L){x*=aMul;y*=aMul;let j0=Math.max(0,Math.floor(x/(14*bMul))-1),j1=Math.min(f-1,Math.floor(y/(14*bMul))+1);for(let j=j0;j<=j1;j++){let a=Math.max(x,(14*j+1)*bMul),b=Math.min(y,(14*j+13)*bMul);if(a<b){if(L.length&&L.at(-1)[1]===a)L.at(-1)[1]=b;else L.push([a,b])}}}return {D,L}}function mk(P){let A={D:1,L:[[0,1]]};for(let p of P)A=intersect(A,p);return A}function longest(A){return A.L.reduce((s,[x,y])=>Math.max(s,y-x),0)}function* comb(n,k,p=[],i=1){if(!k){yield p;return}for(let j=i;j<=n-k+1;j++)yield*comb(n,k-1,[...p,j],j+1)}function test(K){let R={K,bases:0,nodes:Array(K+1).fill(0),maxcut:Array(K+1).fill(0),zeros:[],end:[]};function rec(A,P,F,min,q){let L=longest(A);if(!L){R.zeros.push({P,F,q});return}if(!q)return;let num=6*q*A.D,den=7*(7-q)*L;if(!Number.isSafeInteger(num)||!Number.isSafeInteger(den))throw Error('unsafe cutoff');let cut=Math.floor(num/den);R.maxcut[q]=Math.max(R.maxcut[q],cut);for(let f=min;f<=cut;f++){R.nodes[q]++;let B=intersect(A,f);rec(B,P,[...F,f],f,q-1)}}for(let P of comb(13,13-K)){R.bases++;rec(mk(P),P,[],14,K)}return R}
for(const K of [1,2,3,4])console.log(JSON.stringify(test(K)))
```
