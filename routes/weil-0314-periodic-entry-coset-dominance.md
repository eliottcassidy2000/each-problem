# S114 transfer 314: arbitrary periodic entry is dominated by one cyclic rotation

Source [S114 periodic content](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/collatz/PERIODIC_CONTENT_RATES.md). Retain its actual affine word representation and its ordinary all-layer Cesaro means; no new assertion of Collatz convergence.

## A. The finite entry bank is exactly sufficient for maximization

Let w have d letters, M=F_w, V_j=F_(first j letters), 1<=j<=d. The suffix after j has map U_j=M V_j^-1, including the empty suffix for j=d. For any entry U=F_u, the marked phase at depth e returns iff U belongs to the left-subgroup coset C_(j,e)=<M mod 5^e> V_j^-1 in the affine group modulo 5^e. Its frequency then is 1/T_e, where T_e is the order of M; otherwise zero. This is the source's membership formula written as cosets of one common cyclic subgroup.

At each depth the class sets C_(j,e) are either identical or disjoint. They refine on lifting e. For any U, define D_j(U) as the deepest matching layer (possibly infinity). Choose j* of maximal depth. For every phase i and layer e where U belongs to C_(i,e), it also belongs to C_(j*,e). Their cosets coincide. Since U_(j*) belongs to C_(j*,e) at every layer, it belongs to C_(i,e) as well. Hence

   D_i(U) <= D_i(U_(j*)) simultaneously for all i.

This also holds for abstract entry assignments modulo 5^E and every capped layer bank. If no phase is matched, any suffix dominates. The maximal-depth selection is legitimate even at infinite precision because there are only d marks.

All nonnegative weighted steady-state content means, including the actual all-layer sum, are therefore maximized over arbitrary entries by one of the d literal suffixes. For total content, an explicit optimization is max_j sum_i f(t,r,D_i(U_j)) with the source's exact f. This substitutes O(d²) membership tests for a search over arbitrarily long entry words. It is not a claim that one suffix dominates all possible other entries simultaneously.

Write w=v_j u_j. The word u_j w^N equals (u_j v_j)^N u_j. By the source's fixed-exit result, the rate at entry u_j equals the empty-entry rate for the cyclic rotation u_j v_j. Thus the conjectured 5/8 asymptotic clock bound for every fixed controller and every entry is equivalent to the **empty-entry** version for every fixed controller. More strongly, for each individual controller verify only its cyclic rotations. This removes arbitrary entries even for the stalled primitive-order cases, but does not yet prove their rates.

The same coset tree works at every odd prime with its corresponding cyclic order and local frequency. A different suffix can optimize different primes, so simultaneous multi-prime optimization does not automatically follow.

## B. Physical highway length, an exact bound not a proof of convergence

For a positive odd seed x, write w's rational affine map as (P x+B)/Q, P=3^d, Q=2^A. The unique 2-adic fixed point is x*=B/(Q-P), an odd 2-adic integer. Applying the inverse odd steps starting at x* proves all intermediate states along w are odd in Z_2. Therefore x* realizes the infinite repeated valuation word in Z_2.

The first N copies of w are the exact physical valuation word of positive x iff

    (Q-P)x-B = 0 mod 2^(NA+1).

Necessity: the endpoint F_w^N(x) is odd, hence its difference from x* is even 2-adically; this difference is P^N(x-x*)/Q^N. Sufficiency: the given congruence forces all intermediate affine states, up to this binary clock, to be odd integers, since they agree mod 2 with the odd 2-adic trajectory. Equivalently the standard unique finite word residue is x* mod 2^(NA+1).

If (Q-P)x-B is nonzero, then the number of complete repeats is exactly max(0,floor((v2((Q-P)x-B)-1)/A)) and at most log2(abs((Q-P)x-B))/A. If equality (Q-P)x=B holds, the seed is an actual cycle point. In particular an eventually exactly periodic positive valuation sequence is a cycle after its finite prefix and cannot be an unbounded Langton highway. A divergent counterexample must have a genuinely non-eventually-periodic valuation sequence. This restriction is not a test of Turing completeness; aperiodicity alone does not imply universality.

## C. Connections and exact checks

* [Parent multiplicity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/charts/PARENT_MULTIPLICITY.md) distinguishes the named owners of a single output; the marked phases here are coset owners.
* [Aliquot continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/aliquot/ALIQUOT_CONTINUATION.md) is a warning that adding a new operation changes a quotient. Our domination optimizes one fixed repeated word, not the next arbitrary word.
* [Resonant tail](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/RESONANT_TAIL.md) uses literal binding owners; the maximal-depth phase plays that role instead of averaging all owners.
* [Peer's group-theoretic order-21 census](https://github.com/eliottcassidy2000/each-problem/commit/d7b2c45f13100eab3263318f0d9192d306e8e3e9) distinguishes a universal symmetry claim from its exact subgroup scope. The reduction here needs a single literal subgroup at every depth.

Independent exact finite checks in hosted JS: 254 pairs of controller and precision (all positive words of clock<=7, E=1,2), 66,040 arbitrary affine entry states, literal orbit generation and simultaneous suffix domination. Physical congruence verified directly against actual accelerated integer trajectories on all nonempty words of clock<=6, N=1,2,3 and all odd seeds below 512 (48,384 checks).

Replay (standard JS):

```js
function words(A){if(!A)return [[]];return Array.from({length:A},(_,i)=>words(A-i-1).map(w=>[i+1,...w])).flat()}
function inv(a,q){for(let x=1;x<q;x++)if(a*x%q===1)return x;throw Error("inv")}
for(let E=1;E<=2;E++){
 let q=5**E,units=Array.from({length:q},(_,a)=>a).filter(a=>a%5);
 let mul=(x,y)=>[x[0]*y[0]%q,(x[0]*y[1]+x[1])%q],
 F=w=>w.reduce((s,a)=>mul([3*inv(2**a%q,q)%q,inv(2**a%q,q)],s),[1,0]);
 let levels=Array.from({length:E},(_,i)=>5**(i+1)),key=(x,p)=>x.map(v=>v%p).join(",");
 for(let A=1;A<=7;A++)for(let w of words(A)){
  let M=F(w),V=w.map((_,j)=>F(w.slice(0,j+1))),U=w.map((_,j)=>F(w.slice(j+1)));
  let groups=levels.map(p=>{let s=new Set(),x=[1,0];do{s.add(key(x,p));x=mul(M,x)}while(!s.has(key(x,p)));return s});
  let prof=x=>V.map(v=>groups.map((g,e)=>Number(g.has(key(mul(x,v),levels[e]))))).flat(),bank=U.map(prof);
  for(let a of units)for(let b=0;b<q;b++){let p=prof([a,b]);if(!bank.some(y=>p.every((v,i)=>v<=y[i])))throw Error("entry")}
 }
}
for(let A=1;A<=6;A++)for(let w of words(A)){
 let P=1n,Q=1n,B=0n;for(let a of w){P*=3n;B=3n*B+Q;Q*=2n**BigInt(a)}
 for(let N=1;N<=3;N++)for(let n=1n;n<512n;n+=2n){
  let y=n,ok=true;outer:for(let j=0;j<N;j++)for(let a of w){
   let t=3n*y+1n,z=0;while(t%2n===0n){t/=2n;z++}
   if(z!==a){ok=false;break outer}y=t
  }
  if(ok!==(((Q-P)*n-B)%(2n**BigInt(N*A+1))===0n))throw Error("physical")
 }
}
```

Next: characterize primitive stalled controllers via the maximum empty-entry rotation rate; the much harder changing-controller descent and aperiodic highway problem remain open.
