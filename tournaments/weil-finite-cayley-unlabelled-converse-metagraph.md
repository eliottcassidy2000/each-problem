# Unlabelled finite-order Cayley tournaments, converse and hereditary metagraph seams

2026-12-30. This extends the completed labelled all-order classification https://github.com/eliottcassidy2000/proven-conjectures/commit/18725bd70aa436df76e15f6d4e3f432706ac641e to exact isomorphism/automorphism and converse counts, and induced-deletion edges. Let S be the skew adjacency of a tournament; finite Cayley means its rational orthogonal Cayley transform has finite order. We use the cited theorem: a finite Cayley tournament is switching-transitive, or a switched skew-conference four-core with transitive fiber lengths (ell,ell,ell,ell) or (a,a,2a,4a). All counts below are ordinary directed tournament isomorphism classes, not switching classes or labelled boards.

## 1. Switching-transitive classes: antiperiodic necklace

Choose the order 0,...,n−1 and switch by a sign word s, modulo simultaneous negation. For n≥3, the invariant of a labelled triple is the product S_ij S_jk S_ki, which on the transitive template reads precisely the cyclic orientation of the three sites. Thus any relabeling that induces a switch within this template preserves the oriented circular order, and is a rotation (for n=2 there is also exactly this permutation group; n=1 trivial). On sign words the generator is

 A(s)_i=s_(i+1) for i<n−1, A(s)_(n−1)=−s_0,

up to choice of inverse rotation. This antiperiodic action is not ordinary binary necklace rotation: A^n=−I and becomes order n only modulo global sign.

For rotation by r, write k=gcd(n,r), d=n/k. Each of its k length-d cycles has signed product (−1)^(r/k). A sign class is fixed iff A^r s=ηs for some global η=±1. When d is odd exactly one η works, so there are 2^(k−1) fixed sign classes. When d is even r/k is odd and no η works. Hence the total number of switching-transitive tournament isomorphism classes is

 T_n=(1/n) Σ_{d|n, d odd} φ(d)·2^(n/d−1).

For each odd d|n the number with automorphism group exactly C_d is

 (d/n) Σ_{d|e|n, e odd} μ(e/d)·2^(n/e−1).

Indeed the stabilizer of a sign class is the actual ordinary automorphism group, a subgroup of the cyclic rotation group. No even stabilizer is possible. The formula follows by Möbius inversion of the fixed-subgroup counts.

Converse acts by order reversal R(s)_i=s_(n−1−i) on the signs. RAR=A^(-1). The number of C_n orbits fixed by R is the average of the fixed counts of R A^r (Burnside on the converse extension, or orbit trace). If n is odd each reflection has a unique fixed site and all two-cycles have signed product +1, giving 2^((n−1)/2) fixed classes. If n is even, half the reflections have two fixed sites with opposite signs, hence no fixed sign classes modulo a common η; the other half have no fixed sites, and give 2^(n/2) fixed sign classes. Thus

 SC(T_n)=2^floor((n−1)/2).

The number of converse-merged transitive-switch classes is (T_n+SC(T_n))/2.

## 2. Tetrahedral conference lifts: binary tetrahedral sign action

Use the core with site 0 dominating a directed 3-cycle on sites 1,2,3. For each core permutation p solve for signs ε_i, modulo common sign, such that S_ij=ε_i ε_j S_(p(i),p(j)). Exactly the twelve even permutations work. This can be proved by the following complete 24-permutation check (and agrees with the core classification). The signed cycle types are:

|ordinary p|count|cycle lengths and sign products|
|---|---:|---|
|identity|1|four (+1) fixed sites|
|double transposition|3|two 2-cycles, both product −1|
|3-cycle|8|one 3-cycle and one fixed site, with the same sign product|

For completeness, the signed lifts preserving the core form a nontrivial double cover of A4: double transpositions lift to order four, not to involutions. This is exactly the usual binary tetrahedral group (the lifts of its normal Klein four give Q8; a lift of a 3-cycle can be chosen of order three, acting by cycling the three quaternion axes). The following count needs only the signed cycle table, not the group name.

The four fibers are intrinsic by the switch-twin path criterion proved in the cited all-order theorem. Cross-fiber products force a switch carrying one constant-cross-block presentation to another to be constant per fiber, so a relabeling within a fiber preserves its transitive linear order. Hence the only switching automorphisms of the blown-up template come from core even permutations preserving the lengths. Switching the template by any sign vector gives all the tournaments in that switching-isomorphism class, with ordinary isomorphism exactly orbit under this signed action on sign words modulo common sign.

Uniform lengths ell: the full A4 acts on four blocks of ell signs. Identity fixes 2^(4ell−1). A double transposition has a cycle of length two with product −1, hence fixes no class. Each 3-cycle has two core cycles with compatible signs and fixes 2^(2ell−1). Therefore

 U_ell=(2^(4ell−1)+8·2^(2ell−1))/12.

No sign class has a double transposition in its stabilizer, so the only possible ordinary automorphism groups are trivial and C3. The latter occurs for exactly 2^(2ell−1) ordinary classes (eight distinct nonidentity 3-cycles, two per C3 stabilizer, orbit size four). The remainder U_ell−2^(2ell−1) are rigid.

Mixed lengths (a,a,2a,4a): the length-preserving permutation subgroup of A4 is trivial, since swapping the two equal fibers alone is odd. A4 acts transitively on all twelve assignments of these lengths to the core, so there is exactly one such switching-isomorphism class, containing

 M_a=2^(8a−1)

ordinary classes, all rigid.

### Converse of tetrahedral lifts

The core antiswitch permutations solve −S_ij=ε_i ε_j S_(p(i),p(j)). They are exactly the odd permutations. A transposition (6 choices) has one 2-cycle with product +1 and two fixed sites with opposite signs. A 4-cycle (6 choices) has product −1. Converse reverses the order *inside each fiber*, as well as performing the signed permutation of fibers. In the uniform case, a 4-cycle therefore still has negative sign product on its length-four cycles and cannot fix any sign class modulo global sign. A transposition for odd ell leaves the two opposite-sign middle positions, hence fixes none. For even ell all its coordinate cycles have length two and positive product, so either global sign works; there are 2^(2ell) fixed sign classes per transposition. Average over the twelve antiswitch permutations to count the converse-fixed ordinary classes:

 SC(U_ell)=0 if ell odd, and 2^(2ell−1) if ell even.

In the mixed case exactly one antiswitch permutation preserves lengths: swap the two length-a blocks, keep the two even blocks. All actual signed coordinate cycles have length two and positive product. Both global signs work, giving

 SC(M_a)=2^(4a).

### A000568 subfamily count

For every n≥1 the number of ordinary finite Cayley tournament classes is

 T_n + [4|n] U_(n/4) + [8|n] M_(n/8).

Add the three corresponding SC counts, or take half the sum with SC to obtain the converse-merged count. For n=4 this gives all four tournament isomorphism classes, with two self-converse. For n=8 it gives 16+16+128=160 classes, of which 8+8+16=32 self-converse. These are a subfamily of A000568, not a formula for all tournaments. The labelled counts are recovered by weighting each ordinary class by n!/|Aut|, agreeing with the original classification.

The core signed action can be independently reproduced in short JavaScript:

```js
const S=Array.from({length:4},()=>Array(4).fill(0));
function edge(i,j){S[i][j]=1;S[j][i]=-1}
for(let j=1;j<4;j++)edge(0,j);edge(1,2);edge(2,3);edge(3,1);
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(r=>[x,...r])):[[]]}
for(const target of [1,-1]){
 let hist={};
 for(const p of perms([0,1,2,3])){
  let eps=[1,...[1,2,3].map(j=>target*S[0][j]*S[p[0]][p[j]])];
  if(!S.every((r,i)=>r.every((v,j)=>target*v===eps[i]*eps[j]*S[p[i]][p[j]])))continue;
  let cycles=[],seen=new Set();
  for(let i=0;i<4;i++)if(!seen.has(i)){let q=i,k=0,prod=1;while(!seen.has(q)){seen.add(q);k++;prod*=eps[q];q=p[q]}cycles.push([k,prod].join(":"))}
  const key=cycles.sort().join(",");hist[key]=(hist[key]||0)+1;
 }
 console.log(target,hist);
}
```

## 3. Exact induced-deletion deck and 3→5 metagraph seam

A switched transitive tournament remains switching-transitive under any vertex deletion. A switched four-core blowup restricted to a chosen subset has induced ordered fiber lengths t_i∈{0,...,ell_i}, with zero meaning the whole core site has disappeared. If some t_i=0, the remaining core has at most three vertices, always switching-transitive, and the restriction is switching-transitive. If all t_i>0, it contains an induced conference core and cannot be switching-transitive. The finite Cayley classification applies exactly when the remaining multiset is (d,d,d,d) or (d,d,2d,4d). Thus the complete marked induced finite-order deck is given by

 Σ_{t feasible with Σt_i=k} ∏_i binom(ell_i,t_i),

where feasible means at least one zero or one of those two multisets. This applies also to non-finite parent conference blowups. It comes from literal subset fibers, not a scalar estimate.

In particular the induced-deletion metagraph restricted to finite Cayley vertices has a sharp seam. A finite switching-transitive parent has all single-deletion cards finite. A uniform four-core at ell=1 has all four deletions finite; at ell>1 it has zero. A mixed core at a=1 has exactly two single-deletion cards finite (the singleton fibers); at a>1 it has zero. Every exceptional order is divisible by four, so its possible one-vertex finite child would be odd and switching-transitive, which is impossible by heredity. Thus exceptional vertices attach to the consecutive-size finite subgraph only at the 3→4 seam of the tetrahedral core and the 7→8 mixed seed. In particular there is no 4→5 finite-order continuation of the actual conference core. This is a typed finite-Cayley analogue of a tetrahedral transition, not a statement about Moore graphs, generic tournament metagraph connectivity, or Chan–Pak.
