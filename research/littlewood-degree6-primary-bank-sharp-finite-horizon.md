# Sharp finite-horizon and sparse-probe census for the degree-six primary phase bank

Source traversal: [degree-five polynomial phase census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree5_polynomial_phase_census/README.md). Its explicit next question is finite horizon for the sixth-order clock. [Euclid's already archived degree-six scalar and coherent census](https://github.com/eliottcassidy2000/math/blob/c17d1eff37eea1070156523e9f0b825c4c77e5cf/research/euclid-pi-degree-six-polynomial-phase-exact-arc-and-width-census-20261222.md) gives 3697 and 289, including the Paley(11) and Paley(13) channels. We independently replayed those counts (no novelty claim), then solved the finite horizon and an exact optimal sparse probe problem *within the resulting complete local primary bank*. This qualification matters: it does not certify arbitrary bounded-denominator Newton vectors without the local-primary hypothesis.

Use prime-primary arc-valid, degree<=6 anchored tapes of respective periods 4,3,5,11,13 and denominator caps 128,27,25,11,13. Their counts are 31,49,99,3,3. The bank of **all** independent combinations, before the mixed scalar or width filter, has 1,353,429 named tuples (CRT period 8580). The higher-prime channels are zero by the preceding exact census. We use that published-in-repo classification as an established input here.

## Exact initial horizon

**Theorem (finite exact).** On this bank, checking f(0),...,f(47) against the 3/25 arc suffices for the full scalar condition, and 47 is sharp. For the full coherent width condition (all pairwise circular distances <=3/25), checking every pair in the initial segment 0,...,23 suffices, and 23 is sharp. Each test counts the initial anchored zero but zero is not a paid observation.

For the scalar horizon, exactly six invalid tuples first fail at 47. They and only they are the following tapes in the first three primary channels, and their global negatives:
(0,a,0,a-16)/128, (0,0,-1)/27, (0,0,-2,-1,-2)/25,
with a=11,13,15. The 11 and 13 channels are zero. For a=11 the first failing centered sum is -1928641/12355200, norm >3/25. The coherent width horizon has exactly four last-failing tuples:
(0,a,0,a)/128, (0,0,1)/27, (0,1,0,2,2)/25,
a=2,4 and global negatives. They have zero 11,13 channels. These four first fail at 23 (in fact the last test is itself an arc failure). All other invalid tuples fail earlier.

The proof is the finite exhaustive residue verifier below. For an arbitrary sum, reduce to centered residue first; no assumption of a no-wrap sum is needed. While every sample passes the scalar arc, all sampled centered values lie in [-3/25,3/25]; therefore pairwise circular distances equal ordinary distances and a running min/max gives the coherent test exactly. This explains why no O(H^2) pair loop is needed.

## Sharp sparse scalar bank using only positions 1..47

For each scalar-invalid tuple form its bad-test subset of {1,...,47}. There are 387,908 distinct nonempty masks, with exactly 32 inclusion-minimal masks:
- 26 singleton tests: {1,3,5,7,9,11,13,17,19,21,22,23,24,25,26,27,28,29,31,33,35,37,39,41,43,47}.
- six two-site clauses: {14,38},{8,38},{14,44},{2,32},{4,34},{16,46}.

Thus every valid bank in this specified horizon must include all 26 singleton tests and hit every pair. The three disjoint pairs at the end and the two disjoint pairs {8,38},{14,44} force five additional tests. This lower bound is attained by adding {14,38,2,4,16}. Consequently the minimum is *31 named scalar probes* (not 47) among positions 1..47. No optimality claim for positions outside this initial window, or for adaptive interrogation. This is a set cover of physical sample failures, not a code-length lower bound based solely on the 26 mandatory rows.

## Exact portable replay

The local banks can be reproduced without scanning high-prime coefficient vectors: use the prior large-prime classification, and enumerate the small-primary period tapes, including every allowed residue and the anchor. All arithmetic below is exact integer arithmetic, with sums comfortably within Number precision. Bitmask keys have at most 47 bits (<2^53).

```js
function periodic(q,T){
 let A=Array.from({length:q},(_,i)=>i).filter(i=>25*Math.min(i,q-i)<=3*q),out=[],v=[0];
 function dfs(){if(v.length===T){let row=v.slice();for(let k=0;k<=6;k++)row=row.map((x,i)=>(row[(i+1)%T]-x+q)%q);if(row.every(x=>x===0))out.push(v.map(x=>2*x>q?x-q:x));return}for(let x of A){v.push(x);dfs();v.pop()}}
 dfs();return {q,T,out};
}
function legendre(q){let sq=new Set;for(let i=1;i<q;i++)sq.add(i*i%q);
 let w=Array.from({length:q},(_,i)=>i===0?0:sq.has(i)?1:-1);
 return {q,T:q,out:[Array(q).fill(0),w,w.map(x=>-x)]};
}
let A=[periodic(128,4),periodic(27,3),periodic(25,5),legendre(11),legendre(13)];
if(A.map(o=>o.out.length).join()!=="31,49,99,3,3")throw Error("primary");
const Q=A.reduce((x,o)=>x*o.q,1),H=47,rows=A.map(o=>o.out.map(v=>Array.from({length:H+1},(_,j)=>v[j%o.T]*Q/o.q)));
let masks=new Map(),nS=0,nW=0,maxS=0,maxW=0,lastS=0,lastW=0,tuples=0;
function dfs(i,ids){
 if(i<A.length){for(let x=0;x<A[i].out.length;x++){ids.push(x);dfs(i+1,ids);ids.pop()}return}
 tuples++;let low=0,high=0,firstS=0,firstW=0,mn=0,mx=0;
 for(let j=1;j<=H;j++){
  let v=0;for(let k=0;k<ids.length;k++)v+=rows[k][ids[k]][j];
  let z=(v%Q+Q)%Q;z=z*2>Q?z-Q:z;mn=Math.min(mn,z);mx=Math.max(mx,z);
  if(25*Math.abs(z)>3*Q){
   if(!firstS)firstS=j;
   if(j<=32)low=(low|(1<<(j-1)))>>>0;else high|=1<<(j-33);
  }
  if(!firstW&&(firstS||25*(mx-mn)>3*Q))firstW=j;
 }
 let hi=0,lo=0;for(let k=0;k<ids.length;k++){
  let a=A[k].out[ids[k]];hi+=Math.max(...a)*Q/A[k].q;lo+=Math.min(...a)*Q/A[k].q;
 }
 // Independent full-period criterion, CRT realizes all extrema.
 // If an extreme violates, a subset of those same primary values
 // first crosses the arc without wrap, since each is itself in the arc.
 if((!firstS)!==(25*Math.max(hi,-lo)<=3*Q))throw Error("scalar");
 if((!firstW)!==(25*(hi-lo)<=3*Q))throw Error("width");
 if(!firstS)nS++;else {
  let key=low+high*2**32;if(!masks.has(key))masks.set(key,[low,high]);
  if(firstS>maxS){maxS=firstS;lastS=0}if(firstS===maxS)lastS++;
 }
 if(!firstW)nW++;else{if(firstW>maxW){maxW=firstW;lastW=0}if(firstW===maxW)lastW++}
}
dfs(0,[]);
function pc(x){let c=0;while(x){x=(x&(x-1))>>>0;c++}return c}
let sorted=[...masks.values()].sort((a,b)=>pc(a[0])+pc(a[1])-pc(b[0])-pc(b[1])),minimal=[];
for(let p of sorted)if(!minimal.some(q=>((p[0]&q[0])>>>0)===q[0]&&(p[1]&q[1])===q[1]))minimal.push(p);
let unpack=p=>Array.from({length:H},(_,i)=>i+1).filter(j=>j<=32?((p[0]>>>(j-1))&1):((p[1]>>>(j-33))&1));
let cla=minimal.map(unpack),bank=new Set([...cla.filter(c=>c.length===1).flat(),14,38,2,4,16]);
if(tuples!==1353429||nS!==3697||nW!==289||maxS!==47||maxW!==23||lastS!==6||lastW!==4||masks.size!==387908||cla.length!==32||bank.size!==31||!cla.every(c=>c.some(i=>bank.has(i))))throw Error("census");
console.log({tuples,nS,nW,maxS,maxW,lastS,lastW,cla,bank:[...bank].sort((a,b)=>a-b)});
```

The full-bank CRT formula, already in the archive, supplies the independent target count. Even with five primaries, if the sum of positive maxima exceeds the arc, adding their values in any order from zero must first cross the arc within twice its width, not wrap to the arc; CRT realizes that particular subset because every primary has the anchored zero. The same for minima. Once the scalar condition holds, the coherent width is exactly the sum of component widths. Thus the finite verifier compares prefix decisions against a genuinely independent global test, not just against the same window at a later time.

Three archive roots: [Paley/Legendre Seidel trichotomy](https://github.com/eliottcassidy2000/math/commit/68471eedd689519bc785bf968eb550a899b9ed64), [prime-power quadratic phase identities](https://github.com/eliottcassidy2000/math/commit/55d7b74f3417f8658b67c6432cacf0f1b24178bc), [golden clock and Legendre transport](https://github.com/eliottcassidy2000/math/commit/f38a9fb64a372a0340dfac241c3d1d4b951f5ac7). Hadamard's one-lie Rule30 separation masks (1be5887b6ef95075d0926ef1c2280fa32704a35c) and all-error-radius bank (1720d64c146170b68846dcee6eea395df5a4f23a) motivate exactly the mask inclusion antichain rather than a numerical horizon alone. Neither arbitrary finite-horizon approximation nor a pi-specific digit conclusion follows.
