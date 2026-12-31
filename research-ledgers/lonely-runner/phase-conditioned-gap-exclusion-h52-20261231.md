# Strict (1/13,2/25) gap excluded through maximum speed 52 by phase-conditioned set cover
Transfer July 5 S5, HYP-4110. Actual [LRCMergeExclusion.lean](https://github.com/eliottcassidy2000/math/blob/96c79a5e97461dbfa678b9b4acd16a1842ec27a8/04-computation/lean/TournamentH7/TournamentH7/LRCMergeExclusion.lean) read through EOF. Source gives denominator at least 38 for strict gap. This extends it to a finite exclusion theorem without enumerating twelve-subsets.

## Theorem
For any twelve distinct positive integral speeds all at most 52, the maximal loneliness margin M is NOT strictly between 1/13 and 2/25. No claim that all non-AP sets achieve 2/25 without ruling out M<=1/13; no result beyond height 52.

## Phase-conditioned reduction
Every reduced margin a/b in the strict gap has a=2u+v,b=25u+13v for positive coprime u,v, by the unimodular determinant of the adjacent Farey bounds (u=13a-b,v=2b-25a). Thus b>=38. At a maximizing reduced phase k/q, M=a/b implies b|q, say q=bd, with residues ±ad of active speeds of both slope signs. By the pair-sum theorem with distinct bindings q<=2W-1 for W=max speed. Normalize full speed gcd if desired.

More sharply for every two distinct signed active speeds c,c', the integer b divides |c-c'|/gcd(|c|,|c'|). Indeed both are congruent modulo q, gcd(c,q)=gcd(c',q)=d, hence gcd(gcd(c,c'),q)=d. It follows that any opposite-shore pair must have normalized sum >=38, and same-shore pair normalized difference >=38. In particular at W<=38 there are exactly two active speeds at a gap maximum.

For each candidate (a,b,d,k), 0<k/q<=1/2 and gcd(k,q)=1, retain only speeds w<=W with modular distance at this phase >=a/b. Require at least one from each active sign. Form a clause for every reduced t=j/s in (0,1/2] with s<2W: a speed covers the clause exactly when 25*min(wj mod s,s-wj mod s)<2s. If a gap violator exists its 12 speeds are a hitting set for ALL these clauses, plus the two active sign clauses. Ignore inert speeds, deduplicate clauses, and discard any clause containing another. This reduces billions of unmarked candidate families to a finite phase bank. Any solution of size <=12 could extend to twelve if >=12 allowed speeds, because the constraints are monotone. Conversely a solution would genuinely give M>1/13 and M<2/25 by global grid attainment (a half-turn maximum would itself be detected at 1/2 after normalizing, or by a fraction 1/(2w) with w<W). We only need the necessary direction.

## Exact algorithm and result
At W=52 there are 300 reduced phase candidates, 82 retain both active signs and at least 12 allowed speeds. Direct exact BigInt clause-cover recursion explored 736949 nodes, no solution and no early cutoff. At W=37 the same recursion visited 9566 nodes for 22 eligible phases; at W=45 74413 nodes for 45 eligible phases; at W=50 526424 nodes for 71 eligible phases. The disjoint-clause test is sound because pairwise disjoint clauses need separate chosen speeds. Memoization of failed residual families is monotone in the available budget.

Reproducible JS (run with node; all masks use BigInt, all arithmetic on residues is exact for the specified W):
```js
function run(W,limit=2000000){
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 let U=[];for(let q=2;q<2*W;q++)for(let k=1;2*k<=q;k++)if(gcd(k,q)===1){let mask=0n;for(let v=1;v<=W;v++)if(25*Math.min(v*k%q,q-v*k%q)<2*q)mask|=1n<<BigInt(v-1);U.push(mask)}
 U=[...new Set(U)];let nodes=0,phases=0,eligible=0,empty=0,success=[],aborted=false,rows=0;
 const pop=v=>{let c=0;while(v){v&=v-1n;c++}return c};
 let incl=Array.from({length:W},(_,i)=>1n<<BigInt(i));let per=[];
 for(let b=2;b<2*W;b++)for(let a=1;25*a<2*b;a++)if(13*a>b&&gcd(a,b)===1){for(let d=1;b*d<2*W;d++){let q=b*d,m=a*d;for(let k=1;2*k<=q;k++)if(gcd(k,q)===1){phases++;let allow=0n,pos=0n,neg=0n;for(let i=0;i<W;i++){let r=(i+1)*k%q;if(Math.min(r,q-r)>=m)allow|=incl[i];if(r===m)pos|=incl[i];if(r===q-m)neg|=incl[i]}
 if(!pos||!neg||pop(allow)<12)continue;eligible++;
 let clauses=[...new Set([...U.map(x=>x&allow),pos,neg])];if(clauses.includes(0n)){empty++;continue}
 clauses.sort((x,y)=>pop(x)-pop(y));let minimal=[];for(let x of clauses){if(!minimal.some(y=>(x&y)===y))minimal.push(x)}
 let start=nodes,seen=new Map();
 function cover(C,budget){nodes++;if(nodes>limit){aborted=true;return null}if(!C.length)return [];if(budget===0)return null;let key=C.join(",");if((seen.get(key)??-1)>=budget)return null;
 let acc=0n,count=0;for(let x of C)if(!(x&acc)){acc|=x;count++}if(count>budget)return null;
 let x=C[0];while(x&&!aborted){let b=x&-x;x-=b;let out=cover(C.filter(x=>!(x&b)),budget-1);if(out)return [b,...out]}seen.set(key,budget);return null}
 let hit=cover(minimal,12);if(hit){let s=hit.reduce((x,y)=>x|y,0n);success.push({a,b,d,k,V:incl.map((x,i)=>s&x?i+1:0).filter(Boolean)})};per.push({a,b,d,k,nodes:nodes-start,clauses:minimal.length});if(aborted)return {W,phases,eligible,empty,nodes,success,aborted,per}
 }}}
 return {W,phases,eligible,empty,nodes,success,aborted,per}
}
const result=run(52,3000000);
console.log({...result,per:undefined});
if(result.aborted || result.success.length || result.phases!==300 || result.eligible!==82 || result.nodes!==736949) throw Error("certificate failed");
```

Three archive lenses: [witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b6), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [Boolean language splitting](https://github.com/eliottcassidy2000/math/commit/e944441544de103a928aaa1a2eb7ee2f921a6684). [Ramanujan's three-hit tiling and carry obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798702517025999) use the same literal contact-cover structure, but here the permitted speeds are conditioned by an actual proposed maximum. The all-height gap and the tight classification remain separate.