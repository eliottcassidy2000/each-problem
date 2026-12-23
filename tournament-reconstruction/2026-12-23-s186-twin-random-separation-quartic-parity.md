# S186 — the exact random twin-contact separation law, and a quartic parity certificate

2026-12-23 | Littlewood chronology pass 51 | all-order proofs plus independent finite controls

Source: [S186 twin-contact formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session186_proof_frontiers_20261104/structure/PROOF.md), [opposite-twin sign](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session186_proof_frontiers_20261104/converse/PROOF.md), [incoming two-query separator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session186_proof_frontiers_20261104/synthesis/INCOMING_16074.md). Credit later [S188 complete quartic normal form and exterior derivative](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/response/PROOF.md), which already establishes the whole-converse/module-converse distinction, all-order exponential examples over transitive exteriors and cites the later universal single-module separation theorem. New: exact probability of separating twins with one random named two-port query conditional on *every* external chart, conditional moments and a uniform unconditional lower bound; universal odd-exterior quartic with valuation exactly one.

## 1. A positivity lemma stronger than a scalar projected count

Let u→v be a homogeneous named pair in T, T' reverse only this arc, and Q the contraction to z. Adjoin ports x→y, attachment variables a,c. Fix **all** attachments to exterior R=Q−z, not the four twin bits. The inherited S186 contact formula counts four contracted-word classes: A_x (x adjacent z, y not), A_y (y adjacent z, x not), P (x,z,y consecutive), Q' (y,z,x consecutive). The two z-port edges are untested; every other edge tested literally.

**Lemma. A_x≥1 and A_y≥1 for every exterior chart.**

Proof for A_x. Find a directed Hamilton word on R∪{y}; this is a tournament with prescribed exterior arcs. Insert the consecutive block {z,x} before the first word vertex beaten by either endpoint, using the untested z→x or x→z orientation and placing the beating endpoint last in the block. The vertex immediately preceding the insertion, if any, beats both endpoints. For the purpose of locating this insertion, treat z as not beating y: x→y is fixed, so the first such word vertex exists and is no later than y. If it is y, put x last, hence z cannot be adjacent to y. If earlier, the successor is not y and the predecessor cannot be y. All tested arcs are correct, x adjacent z, y not. This is one A_x word. Reverse all arcs and the Hamilton word, and exchange port roles to obtain A_y by the same construction. This proof works for an empty exterior as well. It does not require Q or T strong.

## 2. Exact conditional separation probability and moments

Write B=A_y, A=A_x, P=P_xy, Q'=P_yx and R0=A+B+P+Q'. By the inherited formula,

    Δ=F_T−F_T'=(a_v−a_u)A+(c_v−c_u)B
        +[(1−a_u)c_v−(1−a_v)c_u]P
        +[(1−c_u)a_v−(1−c_v)a_u]Q'.

Let the four named attachment bits be independent fair bits, external chart held fixed. There are four assignments where both twin bit pairs are equal: Δ=0. The remaining twelve assignments form six sign pairs. The six nonnegative/signed absolute values (before taking absolute value of the last) are

    A+P, A+Q', B+P, B+Q', R0, A−B.

Indeed one differing bit-pair and the other tied gives the first four; both differing in the same direction gives ±R0; both differing oppositely kills both P terms and gives ±(A−B). By Lemma 1 the first five are strictly positive. Consequently

    Pr(Δ≠0 | exterior) = 5/8 + (1/8)·1[A_x≠A_y].
    E[Δ | exterior] = 0,
    E[|Δ| | exterior] = [3R0+|A−B|]/8,
    E[Δ² | exterior] = [(A+P)²+(A+Q')²+(B+P)²+(B+Q')²+R0²+(A−B)²]/8.

Thus the exact support fraction is always 10/16 or 12/16, never the smaller 6/16 allowed by arbitrary nonnegative polynomial coefficients without physical-word realizability. This is a robust local property of actual tournament port attachments, not a generic Schwartz–Zippel argument.

The 5/8 conditional lower bound is sharp for **every** contracted tournament Q: choose the exterior attachments of both x,y equal to the old z incidences. In A_x/A_y words where x,y are not consecutive, swapping x,y preserves all tested arcs and exchanges the classes. Where consecutive, the only possible block in A_x is z,x,y and in A_y is x,y,z; exchanging the blocks preserves all tested external boundaries by identical incidences. This is a bijection, A=B. In particular sharpness occurs even in arbitrarily large strong ambient examples.

There is also a deterministic sign query at **any** fixed exterior chart: set a_u=c_u=0, a_v=c_v=1. Then the twin-reversal difference is R0>0. If the two twins' orientation is unknown and the ambient is also unknown, measure this query and its swapped-twin counterpart on the actual board. Their difference has the strict orientation sign by relabelling the twin pair. This extends the earlier calibrated two-query separator to arbitrary common exterior placements; the earlier specific quantitative lower 2H(Q) is not being claimed for every such placement.

## 3. Uniform whole-query lower bound

If exterior bits are independently fair too and R has at least one vertex, then A_x−A_y as a Boolean polynomial in its 2|R| exterior variables is nonzero and has degree≤3. The degree bound follows since x has at most one exterior incidence in A_x, and y at most two; symmetry for A_y. Here is a direct nonvanishing test.

Set x and y to beat every exterior name (x→y already). Nonconsecutive x,y words cancel in A_x−A_y by swapping their names. Consecutive words in A_x contain z,x,y; their number is E_z(Q,2), a two-slot cover with first slot ending at z and second arbitrary. In A_y they contain x,y,z, and x must be the first vertex, so their number is S_z(Q,1), the Hamilton paths starting at z. Hence A_x−A_y=E_z(Q,2)−S_z(Q,1)≥H(Q)−S_z(Q,1). If z has any in-neighbor this is positive: insert z after the last vertex beating it in any Hamilton order on R, giving a Hamilton path not starting at z. If z is a global source, it is not a global sink since R nonempty; reverse all arcs, interchange ports, and use the same argument. This corresponds to both original ports losing to every exterior name and again gives A_x−A_y≠0 (opposite sign).

A nonzero multilinear polynomial of degree at most d on a fair Boolean cube has support fraction ≥2^(-d). For a short proof, choose a maximal-degree nonzero monomial on subset S, fix all other variables arbitrarily, and take the S finite difference: its coefficient survives unchanged. Thus at least one assignment of the |S| bits is nonzero for every fixed complement. Apply at d=3. Therefore for |R|≥1,

    Pr_{all named bits}(F_T≠F_T') ≥ 5/8+(1/8)(1/8)=41/64.

This unconditional bound need not be optimal for a prescribed order. For the isolated pair the exact probability is 5/8. Independent repetitions reduce the false-equality probability to at most (23/64)^k for nonempty exterior (comparison of the same fixed two boards). No theorem here for arbitrary unrelated tournaments or adversarial errors.

## 4. A genuine quartic at every odd old order ≥5, valuation exactly one

Credit S188's general exterior derivative coefficient:
[a_v a_i c_u c_j]Δ=C_ji(R)−C_ij(R) for i,j distinct exterior names. Its proof contracts the two ports and twin domino into a single gap, so it is independent of all incidences from the pair to R.

Let m=|R|≥3 be odd. Sum these coefficients over oriented edges i→j in R. Every Hamilton path contributes m−1 times to ∑_{i→j} C_ij, by cutting along one of its consecutive arcs. Every nonempty ordered two-cover occurs precisely once among all ordered C entries. Their total is P_R(2)−2H(R), subtracting the two possible empty slots. Thus

    ∑_{i→j} (C_ij−C_ji) = 2m·H(R)−P_R(2).

By Rédei oddness H(R) is odd. The subset-split formula for P_R(2) pairs complementary subsets into 2^(m−1) pairs, each contributing twice an odd number; so 4 divides P_R(2) for m≥2. For odd m the displayed sum is exactly 2 mod4. Every summand is an even integer (difference of path counts after a single edge reversal, both odd). At least one is therefore 2 mod4. Applying S188's exact quartic coefficient identity proves:

**Every homogeneous-pair reversal on an odd number n≥5 of old vertices has a nonzero named quartic coefficient of 2-adic valuation exactly one.** This holds across all exteriors, not just transitive or strongly connected ones. In particular the degree-three nature of the global converse polynomial cannot survive any such twin reversal. For even exterior order the parity sum vanishes mod4, so this argument does not settle the general even-order case.

## 5. Exhaustive controls and quantitative examples

All labeled rooted quotient tournaments through order4 (root fixed at0) and all exterior assignments give the following conditional support histogram. The denominator remains sixteen for each context.

| quotient order | 10 separating assignments | 12 separating assignments |
|---:|---:|---:|
| 1 | 1 | 0 |
| 2 | 4 | 4 |
| 3 | 40 | 88 |
| 4 | 628 | 3468 |

Independent check of all Hamilton single-edge derivatives in every labeled exterior tournament through order6: minimum number of nonzero derivatives per board is 1,3,6,8 at orders3,4,5,6. There are no completely flat boards in this finite range; at n6 exactly240 boards have all edge derivatives divisible by4. Thus the mod4 obstruction is genuinely different from zero derivative (and the even-order full quartic question remains open beyond finite tests).

The following direct permutation/edge-count replay reproduces both censuses; it does not assume the contact law in finding A_x,A_y,P,Q'.

```js
function check(x){if(!x)throw Error("failed")}
function* perms(a){if(!a.length){yield [];return}
 for(let i=0;i<a.length;i++)for(let p of perms(a.filter((_,j)=>j!==i)))yield [a[i],...p]}
function population(q){
 let n=q+2,x=q,y=q+1,E=[],P=[...perms(Array.from({length:n},(_,i)=>i))],
 hist=[0,0];
 for(let i=0;i<q;i++)for(let j=i+1;j<q;j++)E.push([i,j]);
 for(let base=0;base<1<<E.length;base++){
  let A=Array(q).fill(0);for(let [k,[i,j]]of E.entries()){if(base>>k&1)A[i]|=1<<j;else A[j]|=1<<i}
  for(let cut=0;cut<1<<(2*(q-1));cut++){
   let B=A.concat([1<<y,0]);for(let i=1;i<q;i++){
    if(cut>>(i-1)&1)B[i]|=1<<x;else B[x]|=1<<i;
    if(cut>>(q+i-2)&1)B[i]|=1<<y;else B[y]|=1<<i
   }
   let r=[0,0,0,0];
   for(let p of P){let iz=p.indexOf(0),ax=Math.abs(p.indexOf(x)-iz)===1,ay=Math.abs(p.indexOf(y)-iz)===1;if(!ax&&!ay)continue;
    let ok=true;for(let j=0;j<n-1;j++){let u=p[j],v=p[j+1];
     if((u===0&&(v===x||v===y))||(v===0&&(u===x||u===y)))continue;
     if(!(B[u]>>v&1)){ok=false;break}}
    if(ok){if(ax&&ay)r[p[iz-1]===x?2:3]++;else r[ax?0:1]++}
   }
   let [A1,B1,P1,Q1]=r;check(A1>0&&B1>0);let num=0;
   for(let k=0;k<16;k++){let a=k&1,b=k>>1&1,c=k>>2&1,d=k>>3&1;
    let v=(b-a)*A1+(d-c)*B1+((1-a)*d-(1-b)*c)*P1+((1-c)*b-(1-d)*a)*Q1;
    num+=v!==0}
   check(num===(A1===B1?10:12));hist[num===10?0:1]++;
  }
 }return hist
}
let pop=[1,2,3,4].map(population);check(JSON.stringify(pop)==="[[1,0],[4,4],[40,88],[628,3468]]");
function derivatives(n){
 let N=1<<n,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let total=1<<E.length,vals=new Uint32Array(total);
 for(let h=0;h<total;h++){let A=Array(n).fill(0);for(let [k,[i,j]]of E.entries())if(h>>k&1)A[i]|=1<<j;else A[j]|=1<<i;
  let D=new Uint16Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
  for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(D[m*n+i])for(let z=A[i]&~m;z;){let b=z&-z;D[(m|b)*n+31-Math.clz32(b)]+=D[m*n+i];z^=b}
  for(let i=0;i<n;i++)vals[h]+=D[(N-1)*n+i]
 }
 let min=Infinity,mod4=0;for(let h=0;h<total;h++){let v=E.map((_,k)=>vals[h^(1<<k)]-vals[h]);min=Math.min(min,v.filter(x=>x!==0).length);if(v.every(x=>x%4===0))mod4++;if(n%2)check((v.reduce((s,x)=>s+x,0)-2)%4===0)}
 return [min,mod4]
}
check(JSON.stringify([3,4,5,6].map(derivatives))==="[[1,0],[3,0],[6,0],[8,240]]");
console.log("S186 verified");
```

## 6. Related archive structure and communication

S171's integer-weighted query tariff warns against assuming a uniform read is a faithful physical bit. Here the four physical twin incidences give exact conditional support 10/16 or12/16, not a generic degree bound. S182's modulo-three domino cancellation similarly exploits actual path placement; our odd-order mod4 sum forces one quartic hit. S176's two-global-head detector and S181's adaptive modular read concern different unknown structures, but both benefit from pricing the information of one actual query. Peer S129's support reconstruction and S130's two-window independence highlight that conditional separation here is uniform under **arbitrary fixed exterior**; no independence of many overlapping twin tests is asserted. The upper two independent-Rédei parity conditions are not a full decoder for general hidden unrelated cores. Next: even exterior quartic necessity and multi-pair correlated query budgets.
