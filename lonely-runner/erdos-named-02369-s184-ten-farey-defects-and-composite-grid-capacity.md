# S184 — Discrepancy-height-topology compression: ten Farey defects closed

Named rotation 2369, [S184 original reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-discrepancy-height-carrier-codex-s184.md) and HYP-3020/LTI-167. The archival discrepancy-height-Hensel trident has 2167 distinct fibers on 2173 rows, so it is too close to row identity. Our answer is to maintain the literal uncovered interval list and a joint unit-grid deficit capacity, rather than a high-resolution heuristic signature.

**Computer-assisted theorem with no assumed input height bound:** a 13-speed integer row with precisely ten bad Farey denominator pairs has a strict safe time at 1/14. Together with [S183](https://github.com/eliottcassidy2000/each-problem/commit/042cd5cd9dd6ce5e453b1b11df58f71e4bd61858), a non-AP/GW closed cover now requires at least eleven bad pairs, hence at least **80 physical arcs** (58+22). General LRC14 still open.

## A. Exact incremental interval transducer

The S183 decomposition into vertices with no good incident edge, deferred minima, and actual interval-mass entrance is unchanged. Instead of sorting all danger arcs from scratch after each insertion, retain the uncovered open intervals G. For a new speed z, intersect a gap (l,h) only with the finitely many danger arcs with integer center index k satisfying

    ceil(z l−1/14) ≤ k ≤ floor(z h+1/14).

These arcs have endpoints (14k±1)/(14z), already sorted by k. Subtract them locally. At any endpoint equality the set is open on the uncovered side, and zero-length intervals are never retained. By distributivity of set difference the updated list is exactly the complement of the enlarged union of closed danger arcs. Equal lists have identical future geometric updates, though one must still keep named divisor minima and distinct-speed constraints; thus this is an exact geometric quotient, not an assertion that the full row can be forgotten.

At a terminal row, we may test every grid a/q for q in {14,17,19,23,29,31,37,41,43,47,53} before inspecting the residual interval list. One strict time rejects the row. This is purely a finite early-exit test; passing these grids alone is not a certificate of covering.

## B. Composite unit-grid discrepancy law

For any integer q≥3, fold the units under a↔−a (φ(q)/2 directions). For a speed v let g=gcd(v,q), d=q/g, and define C(d)=#{1≤j≤floor(d/14):gcd(j,d)=1}. Its exact number of covered folded unit directions is

    φ(q)/2                        if d=1,
    (φ(q)/φ(d)) C(d)              if d>1.

Indeed reduction of units mod q onto units mod d is surjective with constant fiber φ(q)/φ(d) (prime-power reduction and CRT). Multiplying by v/g permutes that target unit group; the danger residues are exactly ±j with j≤d/14 and gcd(j,d)=1. Divide by two for reflection. In particular for 14≤q≤27 a nonzero residue can only cover unit times if gcd(v,q)=1, with exactly one folded direction. For q=28 and 32, a speed with gcd 2 covers TWO folded directions while a unit speed covers just one. At 42 the capacities for g=1,2,3 are 1,1,2; at 60 for g=1,2,3,4 they are 1,2,2,2. Thus even the sign of the benefit of nonunit phase is not captured by a unit-only discrepancy statistic.

For a forced core W with r remaining slots, let R_q be the actual set of uncovered folded unit times. If |R_q|>r max_{d|q,d>1}(φ(q)/φ(d)) C(d), every completion must contain a multiple of q among the free slots. If r=1, the exact named menu is

    { z mod q : for every a∈R_q, 14 min(az mod q,q−az mod q)≤q }.

This is an intersection of ≤(2 floor(q/14)+1)-residue sets, not a marginal occupancy test. Across different q these menus must have a common integer lift via generalized CRT. This new capacity law is a rigorous sieve, not a proof that all survivors cover. Explicitly verified all 11322 pairs (q,v) with 3≤q≤150 and 0≤v<q, including nonunit cases.

## C. Ten-edge census

255 candidate U patterns, 2084 consistent inventories, of which 2064 have deferred all-bad coordinates. Free-count histogram at r=0,..,5 is (20,204,563,810,406,81). Exactly 815720 recursive nodes; maximum derived speed entrance 260; zero hits and zero unresolved. Independent full-sort implementation with identical terminal-grid tests and incremental implementation returned identical counts. The 6-defect control also recovered 329 inventories /3964 nodes. No r≥7 branch or partial cover arose. Maximum generated speed 260, so endpoint denominators ≤3640; all comparison products below 3640⁴<2^53, and the mass comparison uses BigInt.

## D. Standalone exact incremental replay

```javascript

const N=14,gcd=(a,b)=>b?gcd(b,a%b):a,E=[];for(let b=1;b<14;b++)for(let d=b+1;d<14;d++)if(b+d>=14&&gcd(b,d)==1)E.push([b,d]);
const inc=Array.from({length:14},()=>[]);for(let j=0;j<E.length;j++){let[b,d]=E[j];inc[b].push([d,j]);inc[d].push([b,j]);}
const bad=(m,b,d)=>d*m[d]+b*m[b]<14*m[b]*m[d];
const compare=(x,y)=>{let n=x[0]*y[1]-y[0]*x[1];if(!Number.isSafeInteger(n))throw Error("unsafe");return n};
function subtract(G,z){let out=[];for(let [l,h] of G){let lo=Math.ceil((14*z*l[0]-l[1])/(14*l[1])),hi=Math.floor((14*z*h[0]+h[1])/(14*h[1]));let a=l;for(let k=lo;k<=hi;k++){let b=[14*k-1,14*z],c=[14*k+1,14*z];if(compare(b,h)>=0)break;if(compare(b,a)>0)out.push([a,b]);if(compare(c,a)>0)a=c;if(compare(a,h)>=0)break;}if(compare(a,h)<0)out.push([a,h]);}return out;}
function gap(G){let L=[0,1],X=[[],[]];for(let [l,h]of G){let x=[h[0]*l[1]-l[0]*h[1],h[1]*l[1]],g=gcd(...x);x=x.map(t=>t/g);if(compare(x,L)>0){L=x;X=[l,h];}}return [L,X];}
function calc(k){let stats={k,patterns:0,raw:0,unboundPatterns:0,rawUnbound:0,inventories:0,unboundInv:0,nodes:0,bound:0,hits:[],unresolved:[],free:{},unboundFree:{}};let F=0;
function complete(m,W,r,G){stats.nodes++;let A=Array(14).fill(0);for(let b=1;b<14;b++){let w=W.find(v=>v%b===0);A[b]=m[b]||(w?w/b:0);}for(let j=0;j<E.length;j++){let[b,d]=E[j];if((F&(1<<j))&&A[b]&&A[d]&&!bad(A,b,d))return;}if(!r){if(A.slice(1).some(x=>!x))return;for(let q of [14,17,19,23,29,31,37,41,43,47,53]){for(let a=1;a*2<=q;a++){if(W.every(v=>{let x=(v*a)%q;return 14*Math.min(x,q-x)>q;}))return;}}}if(!G){G=[[[0,1],[1,1]]];for(let z of W)G=subtract(G,z);}let [L,X]=gap(G);if(L[0]===0){if(r){stats.unresolved.push({reason:'partial-cover',m:[...m],W,r,F});return;}let a=Array(14).fill(0);for(let b=1;b<14;b++){let w=W.find(z=>!(z%b));if(!w)return;a[b]=w/b;}let actual=E.reduce((q,[b,d],i)=>bad(a,b,d)?q|(1<<i):q,0);if(actual===F)stats.hits.push({W,a,F});return;}if(!r)return;if(r>=7){stats.unresolved.push({reason:'r>=7',m:[...m],W,r,F});return;}
let num=r===1?L[1]:6*r*L[1],den=r===1?7*L[0]:7*(7-r)*L[0];if(!Number.isSafeInteger(num)||!Number.isSafeInteger(den))throw Error('unsafe bound');
let lim=Math.floor(num/den);while((lim+1)*den<=num)lim++;while(lim*den>num)lim--;stats.bound=Math.max(stats.bound,lim);if(lim>10000){stats.unresolved.push({reason:'limit',m:[...m],W,r,F,lim});return;}
for(let z=1;z<=lim;z++){if(W.includes(z))continue;let ok=true;for(let b=1;b<14;b++)if(m[b]&&z%b===0&&z<b*m[b]){ok=false;break;}if(!ok)continue;if(r===1&&A.slice(1).some((x,i)=>!x&&z%(i+1)))continue;let [l,h]=X;function J(p){let [a,b]=p,v=z*a,k=Math.floor(v/b),t=v-k*b;return [2*k*b+Math.min(14*t,b)+Math.max(0,14*t-13*b),14*b];}let [hn,hd]=J(h),[ln,ld]=J(l);let coverNum=BigInt(hn)*BigInt(ld)-BigInt(ln)*BigInt(hd);if(BigInt(r)*coverNum*BigInt(L[1])<BigInt(z)*BigInt(L[0])*BigInt(hd)*BigInt(ld))continue;complete(m,[...W,z].sort((a,b)=>a-b),r-1,subtract(G,z));}}

const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
for(let U=0;U<8192;U++){let unknown=b=>!!(U&(1<<(b-1)));let force=0;for(let j=0;j<E.length;j++){let[b,d]=E[j];if(unknown(b)||unknown(d))force|=1<<j;}if(pop(force)>k)continue;
let cap=Array(14).fill(0),ok=true;for(let b=1;b<14;b++)if(!unknown(b)){let C=0;for(let[d,j]of inc[b])if(!unknown(d))C=Math.max(C,Math.floor(d/(14-b)));if(!C){ok=false;break;}cap[b]=C;}if(!ok)continue;stats.patterns++;if(U)stats.unboundPatterns++;
let m=Array(14).fill(0);function rec(b,F0){if(pop(F0)>k)return;if(b===14){if(pop(F0)!==k)return;for(let d=1;d<14;d++)if(!unknown(d)&&!inc[d].some(([e,j])=>!(F0&(1<<j))))return;stats.raw++;if(U)stats.rawUnbound++;F=F0;let W=[...new Set(m.slice(1).map((x,i)=>x*(i+1)).filter(Boolean))].sort((a,b)=>a-b);for(let i=1;i<14;i++)if(m[i]&&W.find(z=>z%i===0)!==i*m[i])return;stats.inventories++;if(U)stats.unboundInv++;let r=13-W.length;stats.free[r]=(stats.free[r]||0)+1;if(U)stats.unboundFree[r]=(stats.unboundFree[r]||0)+1;complete(m,W,r);return;}
if(!cap[b])return rec(b+1,F0);for(let x=1;x<=cap[b];x++){m[b]=x;let mask=F0;for(let[d,j]of inc[b])if(d<b&&m[d]&&bad(m,b,d))mask|=1<<j;rec(b+1,mask);}m[b]=0;}
rec(1,force);}
return stats;}

for(const k of [6,10]) console.log(JSON.stringify(calc(k)));
// independent composite unit grid capacity checks
let checks=0;for(let q=3;q<=150;q++){let units=Array.from({length:q},(_,i)=>i).filter(a=>gcd(a,q)===1&&2*a<=q),ph=2*units.length;
for(let v=0;v<q;v++){let d=q/gcd(v,q),p;if(d===1)p=units.length;else{let phD=Array.from({length:d},(_,i)=>i).filter(a=>gcd(a,d)===1).length,C=0;for(let j=1;j<=Math.floor(d/14);j++)if(gcd(j,d)===1)C++;p=ph/phD*C;}if(p!==units.filter(a=>{let w=a*v%q;return 14*Math.min(w,q-w)<=q}).length)throw Error("capacity");checks++;}}
console.log(checks);
```

## E. Recombination and next frontier

[S54 exact divisibility-compensation profiles](https://github.com/eliottcassidy2000/each-problem/commit/69700a8f34581b29b6176a37e4d7afd50e04c947) is adjacent work on retaining actual named unit binding signs; [S35 prime-covering probability](https://github.com/eliottcassidy2000/math/commit/cc065e1579abe4e72c8b24b3e931e07d1e781525) separates full residue boxes from physical speed tuples; [S44 shifted totient atoms](https://github.com/eliottcassidy2000/math/commit/f5d90f542ff92d78219f5fd23d8503fa7fb64d37) makes the prime-local weight explicit; [S38 equivariant cut section](https://github.com/eliottcassidy2000/math/commit/ac9b883a348a7b531febf4816b0dee54a66070e6) shows unit conditions determine which sections split. These motifs meet in the composite capacity formula: quotient size, named intersection and actual integer lift are different data.

Peer [Euler S228 folded cyclic three-cell prime hypergraph](https://github.com/eliottcassidy2000/each-problem/commit/60823c7a22179ca1de81ba34d8b8c9181e6946da) counts prime-clean occupancies and motivates the literal folded unit grid; our law treats nonunit composite fibers too and is an exact screen for actual full closure. Peer [Klein S51 pair-board CRT](https://github.com/eliottcassidy2000/each-problem/commit/92ae8193b4faa6cbf8aa46f79b740ad0232b95c2) independently shows why a joint trace depends on a shared residue rather than marginal balance.

Next S185: eleven defects; add memoization on identical named speed sets and actual gap lists, and use compulsory composite-divisor menus as a pruning layer. For r≥7 an alternative physical coverage bound is necessary. No unrestricted conjecture solved.
