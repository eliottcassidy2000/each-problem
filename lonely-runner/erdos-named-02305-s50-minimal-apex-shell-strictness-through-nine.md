# S50: exact strictness certificate for minimal-height primitive apex shells h=2..9

**Finite exact proof.** Every 13-set of positive speeds of maximum at most 9h having a local apex-shell peak 1/14 at reduced time a/(14h), for every h=2,...,9, has a STRICTLY better witness. Primitivity is not required in the checker. This is not all-height shell collapse, nor a proof of general LRC(14). The historical Lean arithmetic proved a binding-pair divisibility fact; the following finite reduction gives an integer-only next proof interface, not a claim that this JavaScript certificate has been compiled in Lean.

Historical [S50 research close](https://github.com/eliottcassidy2000/math/commit/0ef5e518f07c9c8722e36ff3a9dec76b3dfbc1da), [receipt](https://github.com/eliottcassidy2000/math/commit/f9588a2752e26bbd78d11455da5d61ce22d97392), [archived LRCBindingPair.lean](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/04-computation/lean/TournamentH7/TournamentH7/LRCBindingPair.lean). Use [S49 exact height theorem](https://github.com/eliottcassidy2000/each-problem/commit/a22808a59163818fc5331c47b78076898dd6f77f). The only two binding labels possible at max<=9h are 5h and 9h, and a mod14 is one of ±3 (i.e. 3 or 11). Every other label is in
    P(h,a) = {v in [1,9h] excluding 5h,9h: av mod14h in [h,13h]}.
This is exact: the phase has to meet the level, and those two opposite binders force the local maximum; no additional analytic step is assumed. Time reflection identifies a and 14h-a, so use 0<a<=7h, gcd(a,14h)=1. S49 separately supplies all-order existence at this height, including primitive choices.

## The finite certificate and its soundness

For every reduced q with 2<=q<=18h and 0<x<=q/2, keep a witness row only if both binding speeds have STRICT distance greater than 1/14 there. This means 14 min((vx)%q, q-(vx)%q)>q for the two binders. Create a bitmask M_(q,x) precisely of those potential additional labels v in P whose distance is <=1/14 there, with weak inequality to count a mere equality as a block. If a putative 13-set containing the two binders has no strict witness, its 11 chosen labels must hit every mask. Conversely hitting every mask precludes strict witnesses on this finite deck (we need only the first implication). An empty mask itself is a common strict witness for the entire candidate pool.

It is sound to retain only the inclusion-minimal masks: hitting A entails hitting every B containing A. For a selected-label set C, let R be the family of minimal masks not hit by C. If any set of k further labels hits R, it must choose at least one element of any named mask R0. Branch over its elements and delete newly hit masks. If more than k masks in R are pairwise disjoint no extension is possible. Recursion with k reduced by one, empty-mask failure, empty-family success and exact memoization by C is exhaustive. Remaining masks depend solely on C, and the remaining budget is 11-|C|. No floating point or LP assertion is used. This is the induction suitable for a future native-decide/verified checker: soundness by finite-set hitting witnesses, not real analysis. The deck contains only actual arithmetic witnesses, so the global strict conclusion needs no assumption of pair-sum completeness, although the choice of q cap equals the known pair-sum range.

## Result

Every one of the 37 distinct reflected reduced-phase cases h=2..9 has no hitting set with <=11 selected owners. Total 3,587,946 visited recursion nodes, covering **14,886,787,312,985 marked-row choices** (counted with repetitions between phases, before primitive filtering). The h=9 height is 81. The h=10 first test at a=3 reached the 2,000,001-node resource cutoff without deciding the case, so it is NOT certified here.

| h | reflected phase cases | nodes | candidate marked-row choices |
|---:|---:|---:|---:|
| 2 | 2 | 2 | 2730 |
| 3 | 2 | 12 | 2057510 |
| 4 | 4 | 162 | 278599230 |
| 5 | 4 | 1667 | 4589362636 |
| 6 | 4 | 29731 | 54249295919 |
| 7 | 7 | 154845 | 588785848560 |
| 8 | 8 | 893272 | 3679534545936 |
| 9 | 6 | 2508255 | 10559347600464 |

Thus the first eight nontrivial apex shells cannot contain a globally tight minimum-height atom. Higher rows or h>=10 remain unresolved; no extrapolation.

## Three recovered mechanisms and the peer link

- [Endpoint phase scale obstruction THM-2174](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/01-canon/theorems/THM-2174-endpoint-phase-scale-obstruction.md) distinguishes a missing owner mask from the rank-two carry state; the present certificate preserves the actual owners instead of their cardinalities.
- [Higher-order truth reachability and 421-mask deck](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/07-reflections/higher-order-truth-reachability-and-open-frontier-audit-2026-08-29.md) treats redundant masks as an explicitly verified reduction, here just inclusion minimality.
- [Zero-mode cochain divisor ancestry / Boolean realization](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/07-reflections/lrc-zero-mode-cochain-divisor-ancestry-and-boolean-realization-codex-20260815.md) preserves cover clutters under a labelled map rather than mere size. Our minimal-mask clutter is a literal finite arithmetic deck.
- [Riemann S203 window-80 weighted branch certificates](https://github.com/eliottcassidy2000/each-problem/commit/8a37a140b520c513f7e02f301f0f832d84a63024) independently handles all 13-sets through height80 for non-strict LRC; our restricted local shell criterion proves STRICTNESS through height81 (different scope, not a claimed improvement of the general window bound). Klein's [S312 exact owner decks](https://github.com/eliottcassidy2000/each-problem/commit/851f4bcdfa41d2957e74a31b690df0042d8639e6) similarly need the actual denominator and retained label.

## Replay
Run the standalone exact checker below. Every reported count is reproducible by finite integer operations.
```js
// exact integer replay, Node.js. No LP solver or floating point.
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a;};
const pc=z=>{let n=0;while(z){z&=z-1n;n++}return n;};
function run(h,a,Qmax,nodeLimit=2000000){
 const Q=14*h,V=9*h,b=[5*h,9*h],P=[];
 for(let v=1;v<=V;v++){const r=a*v%Q;if(r>=h&&r<=Q-h&&!b.includes(v))P.push(v);}
 let ms=new Map();let ntime=0;
 for(let q=2;q<=Qmax;q++)for(let x=1;2*x<=q;x++)if(gcd(x,q)===1&&b.every(v=>{let r=v*x%q;return 14*Math.min(r,q-r)>q})){
   let z=0n;for(let i=0;i<P.length;i++){let r=P[i]*x%q;if(14*Math.min(r,q-r)<=q)z|=1n<<BigInt(i);}
   if(!ms.has(z))ms.set(z,[q,x]);ntime++;
 }
 const sorted=Array.from(ms.keys()).sort((a,b)=>pc(a)-pc(b));
 let masks=[];for(const z of sorted)if(!masks.some(t=>(z&t)===t))masks.push(z);
 let nodes=0,seen=new Set();
 function dfs(chosen,rem,k){
  if(++nodes>nodeLimit)throw Error("limit");
  if(!rem.length)return true;
  if(!k||rem[0]===0n)return false;
  if(seen.has(chosen))return false;seen.add(chosen);
  let used=0n,dis=0;for(let z of rem)if(!(z&used)){used|=z;if(++dis>k)return false;}
  for(let z=rem[0];z;z&=z-1n){let bit=z&-z;if(dfs(chosen|bit,rem.filter(t=>!(t&bit)),k-1))return true;}
  return false;
 }
 let hit=dfs(0n,masks,11);
 return {h,a,Qmax,pool:P.length,ntime,distinct:ms.size,minimals:masks.length,nodes,hit};
}
const expected=[[2,3,15,1],[2,11,15,1],[3,11,22,11],[3,17,23,1],[4,3,31,95],[4,11,31,1],[4,17,30,52],[4,25,30,14],[5,3,39,885],[5,11,38,469],[5,17,37,290],[5,31,37,23],[6,11,45,8662],[6,17,47,1],[6,25,46,15361],[6,31,46,5707],[7,3,55,41123],[7,11,52,2153],[7,17,53,20874],[7,25,52,12842],[7,31,53,22508],[7,39,55,1],[7,45,53,55344],[8,3,63,178338],[8,11,61,236234],[8,17,61,159840],[8,25,60,7984],[8,31,61,98165],[8,39,60,126805],[8,45,63,1],[8,53,62,85905],[9,11,68,442947],[9,17,69,587205],[9,25,71,1],[9,31,67,304649],[9,53,69,355773],[9,59,68,817680]];
let outcomes=[];
for(let h=2;h<=9;h++){
 for(let a=1;2*a<=14*h;a++)if(gcd(a,14*h)===1&&[3,11].includes(a%14)){
   const z=run(h,a,18*h); if(z.hit)throw Error("surviving row");
   outcomes.push([h,a,z.pool,z.nodes]);console.log(z);
 }
}
if(JSON.stringify(outcomes)!==JSON.stringify(expected))throw Error("certificate mismatch");
console.log({phases:outcomes.length,nodes:outcomes.reduce((s,x)=>s+x[3],0)});
```
