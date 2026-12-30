# Exact fixed-K envelope for the marked arithmetic rule

This is a subspace-lattice calculation for the actual architecture of [M56484 `w828347`](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M56484.lean), not a proof of the arithmetic rule bank. The source has a shared left operand S, a constant atom C, marks T_i at z, marks Z_i at o, and K=C+Σ(P_i∩Z_i). In the source Z_i uses threshold θ+g_i, not θ. [M71008](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M71008.lean) identifies the dimension difference, normalized in M56484 by the common ambient rank. Write rel(A,B)=dim A−dim(A∩B), β_i≥0, and put δ equal to the unnormalized difference of the left side and the weighted right side before the tolerance.

Hold S,C,K,T_i,Z_i fixed. For **arbitrary linear subspaces** P_i with the exact stated K, the maximum δ is
```
D = Σ β_i [dim(S∩T_i) − dim(S∩Z_i) − rel(V,Z_i)]
    − γ dim(S/V),                    V = S∩K.
```
The feasibility condition is exactly K=C+Σ(K∩Z_i). If it fails there is no such bank. The maximizers need not be expressible by the actual restricted arithmetic atom words.

## Proof and exact gap

Put A_i=S∩P_i and L_i=S∩Z_i. Then A_i∩L_i⊆V∩Z_i. The modular identity gives the **nonnegative exact gap**
```
D−δ = Σ β_i [
    codim_S(A_i+L_i) + dim(V∩Z_i) − dim(A_i∩L_i)
].
```
Indeed first expand the source rule as Σ β_i[dim A_i+dim(S∩T_i)−dim S−dim V]−γ dim(S/V). Subtract to get the displayed gap. For attainment choose a complement W_i to V+L_i in S, and take
```
A_i=V+W_i,    P_i=A_i+(K∩Z_i).
```
The second summand introduces nothing new into S beyond V. Also P_i∩Z_i=K∩Z_i, since A_i∩Z_i⊆V. This recovers K by feasibility. Each gap term vanishes: A_i+L_i=S and A_i∩L_i=V∩Z_i.

Compared with the directional-leak bound rel(S∩T_i,Z_i), the i-th bracket in D subtracts both the *reverse* leak rel(S∩Z_i,T_i) and the common-S rebate rel(V,Z_i). In particular the gap is a way to price the **actual named P_i** rather than claiming arbitrary banks attain the separate directional bounds. For a strict example take S the plane, V=0, T_i and Z_i two different lines. The directional leak is one, the bracket in D is zero. Conversely just projecting the two marks to E/K is not enough: with S=T_i=⟨e₁⟩, K=C=⟨e₂⟩, Z_i=⟨e₁+e₂⟩ and P_i=S, the projected marks coincide but δ=β_i−γ.

## Next source-specific test

Compute the signed difference of the two intersections with S in the same Witt spectator chart; a bound for the positive directional leak alone can overcharge. For example, in any shared spectator block modeled by two Hasse-jet spaces of orders 0…a and 0…b on polynomials of degree ≤d, their intersection has dimension min(a,d)+min(b,d)+2−min(d+1,min(a,d)+min(b,d)+2) at distinct centers, and min(a,b,d)+1 at the same center (for nonnegative a,b,d). This is rank-nullity for their simultaneous evaluation, using the product of the two vanishing powers in distinct-center charts. Applying it requires checking the exact spectator decompositions and thresholds. The additional rebate rel(V,Z_i) depends on the actual K. The calculation makes no assertion about choice of p, N, arithmetic axiom validity, or global absolute shtuka.

## Exact replay

Independent enumeration of all candidate P,Q in each of 2,000 seeded instances over F₂⁴ checks both feasibility and the optimum (1,069 feasible instances).

```js
const all=[1], memo=new Map();
function join(a,b){let k=a*65536+b;if(memo.has(k))return memo.get(k);
let m=0;for(let i=0;i<16;i++)if((a>>i)&1)for(let j=0;j<16;j++)if((b>>j)&1)m|=1<<(i^j);memo.set(k,m);return m;}
for(let i=0;i<all.length;i++)for(let j=1;j<16;j++){let m=join(all[i],1|1<<j);if(!all.includes(m))all.push(m)}
const D=Array(65536).fill(0);for(const m of all)D[m]=Math.log2(m.toString(2).replace(/0/g,'').length);
let seed=789,count=0;const next=()=>{seed=Math.imul(seed,1664525)+1013904223>>>0;return seed>>>8;}; const take=n=>next()%n;
for(let trial=0;trial<2000;trial++){
 const [S,C,T0,T1,L0,L1]=Array.from({length:6},()=>all[take(all.length)]);
 const K=(trial%2)?all[take(all.length)]:join(join(C,all[take(all.length)]&T0),all[take(all.length)]&L0);
 const v=S&K,b=1+take(4),d=1+take(4),g=take(5);
 let best=-Infinity;
 for(const P of all)for(const Q of all)if(join(join(C,P&T0),Q&L0)===K)
 best=Math.max(best,(b+d-g)*(D[S]-D[v])-b*(2*D[S]-D[S&P]-D[S&T1])-d*(2*D[S]-D[S&Q]-D[S&L1]));
 const feasible=join(join(C,K&T0),K&L0)===K;
 const f=(T,Z)=>D[S&T]-D[S&Z]+D[v&Z]-D[v];
 const pred=feasible?b*f(T1,T0)+d*f(L1,L0)-g*(D[S]-D[v]):-Infinity;
 if(best!==pred)throw Error(JSON.stringify({S,C,T0,T1,L0,L1,K,b,d,g,best,pred}));
 if(feasible)count++;
}
if (all.length!==67 || count!==1069) throw Error("replay");
```

This fixes the *ambient K itself* (and gives the exact deficit of a given feasible bank), rather than maximizing over the S-part of a variable K as in the [independent free-P envelope](https://github.com/eliottcassidy2000/each-problem/commit/bd963f595e3949c4d7d4696507b46269cb8255fd).

Archive parallels: [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/blob/a5de3e65c58d8b4c4b33a2dfb978601448f0932e/05-knowledge/results/beta2_badtt_coeff.out) tests whether a named contribution survives changing a representation, [Farey cell recombination](https://github.com/eliottcassidy2000/math/blob/2e03037b7e8ab1c8835d723c1eb9cb538345592d/04-computation/lean/TournamentH7/TournamentH7/LRCFareyCellMoment.lean) permits exact summation only over a common decomposition, and [hierarchical clocks](https://github.com/eliottcassidy2000/math/blob/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee/01-canon/theorems/THM-740-two-cluster-hierarchical-clocks.md) shows the separate work needed to justify factorizing optimizations around one held register.
