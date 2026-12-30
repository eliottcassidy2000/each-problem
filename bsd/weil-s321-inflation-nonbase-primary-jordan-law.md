# All nonbase elementary divisors under tournament substitution

Transfer 734, S321 index5381 (2026-11-13). December 30, 2026. AI-assisted proof, seeded finite replay. Extends [binary descent parity for a transitive port](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/BSD_PARITY.md) to arbitrary simultaneous module substitutions and all nonbase primary Jordan data.

For a tournament T let D(T) be its row-zero adjacency matrix over F2 (diagonal equal to outdegree parity), and Phi(D)=D^2+D+I. Let T have k vertices and U=T[V_1,...,V_k] be the uniform arc inflation by nonempty tournaments V_i. Let O be the set of i for which m_i=|V_i| is odd, Q=T[O] (empty permitted), and epsilon_i=sum of m_j over outgoing quotient arcs i->j, mod2.

**Theorem.** For every irreducible f in F2[t] of degree >=2, the f-primary module of D(U) is the direct sum of those of D(Q) and of D(V_i)+epsilon_i I, with their actual operators. In particular for every j>=1,
```
nullity Phi(D(U))^j = nullity Phi(D(Q))^j + sum_i nullity Phi(D(V_i))^j.
```
Thus parity reduction commutes with the entire nonbase elementary-divisor register, not only the old two-Selmer nullity. The shift matters for a general irreducible polynomial, but Phi(t+1)=Phi(t) so it does not affect this nullity sequence.

## Proof

Write each module vector space X_i as E_i direct sum W_i, where E_i is the sum of all primary spaces of D_i=D(V_i) for irreducible factors of degree >=2 and W_i is the sum for t,t+1. Standard primary decomposition applies to the finite-dimensional linear operator even when it has nonsemisimple blocks. The row-zero tournament identity D_i+D_i^T=J+I gives D_i 1_i=0 and 1_i^T D_i=(m_i-1)1_i^T. Hence 1_i belongs to W_i and the sum functional vanishes on E_i: on E_i the operator D_i-(m_i-1)I is invertible, and that functional annihilates its image.

The block matrix D(U) has diagonal D_i+epsilon_i I and off-diagonal blocks A_ij 1_i 1_j^T. (A is the zero-diagonal adjacency matrix of T.) Every E_i is invariant and isolated, with the shifted operator on it. All off-diagonal maps vanish there. Also W=direct sum W_i is invariant since every cross output is a multiple of 1_i. So the first decomposition is exact, not just a characteristic polynomial factorization.

On W take the surjective sum map to F2^k, recording s_i=1_i^T x_i. Each individual sum is onto on W_i since it is onto on X_i and zero on E_i. Its kernel is the direct sum of W_i intersect ker(1_i^T); all cross terms disappear there. That kernel therefore has only base-field eigenvalues 0,1 after the shifts. The induced operator on the sum register is the matrix R with
```
R_ii=m_i-1+epsilon_i  (in F2)
R_ij=(m_i mod2) A_ij, i!=j.
```
The sum map gives a short exact sequence of F2[t]-modules. For f of degree>=2, the kernel has no f-primary part, so exactness of primary decomposition gives an isomorphism W_f -> R_f. Equivalently one can project by a Bezout idempotent computed from the finite annihilating polynomial.

Reorder the quotient register with even module indices first. Its even rows have no off-diagonal terms, and its odd-coordinate subspace is invariant. The quotient on even coordinates has diagonal 1+epsilon_i with only base-field eigenvalues. The odd subspace carries precisely D(Q), since for odd i its diagonal is epsilon_i=sum of A_ij over odd j. Again primary decomposition (or exactness using polynomial projectors) identifies all nonbase primary modules of R with those of D(Q). Combining the two exact reductions proves the theorem. In the empty O case R has only base eigenvalues and the quotient term vanishes.

This gives a particularly simple consequence for a single selective port V: the old archive's parity-dependent reduced operator remains, but one must add the internal nullity of Phi(D(V)) if the port is not transitive. For iterated inflations, apply the same formula recursively: even fibers disappear from the quotient observer without erasing their internal primary data. This is a binary algebra theorem; the specific arithmetic descent interpretation for eligible prime families is inherited from the archive. No inference about Mordell-Weil rank or BSD is made.

## Finite exact replay

600 seeded inflations, quotient orders 1..6 and module sizes 1..6, compared nullity of Phi^j for j=1,2,3 (1800 checks). 68 of these samples have strictly larger second-power nullity than first-power nullity, so the Jordan claim is genuinely stronger than replaying only the first nullity.

```js
let z=0x735ac4e1;function rng(){z=(Math.imul(z,1664525)+1013904223)>>>0;return z}
function randT(n){let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=(rng()>>>31)&1;A[i][j]=a;A[j][i]=1-a}return A}
function row0(A){return A.map((r,i)=>r.map((v,j)=>i===j?r.reduce((a,b)=>a^b,0):v))}
function prod(A,B){return A.map((r,i)=>r.map((_,j)=>r.reduce((a,v,k)=>a^(v&B[k][j]),0)))}
function nullity(C){C=C.map(r=>r.slice());let n=C.length,rank=0;for(let j=0;j<n;j++){let k=rank;while(k<n&&!C[k][j])k++;if(k===n)continue;[C[k],C[rank]]=[C[rank],C[k]];for(let k=rank+1;k<n;k++)if(C[k][j])for(let u=j;u<n;u++)C[k][u]^=C[rank][u];rank++}return n-rank}
function powNull(A){let B=row0(A),P=prod(B,B).map((r,i)=>r.map((v,j)=>v^B[i][j]^(i===j?1:0))),C=P;let out=[];for(let i=1;i<=3;i++){out.push(nullity(C));C=prod(C,P)}return out}
let count=0,nonsemis=0;
for(let k=1;k<=6;k++)for(let t=0;t<100;t++){
 let A=randT(k),V=Array.from({length:k},()=>randT(1+rng()%6)),labels=V.flatMap((v,i)=>v.map((_,j)=>[i,j]));
 let U=labels.map(([i,j])=>labels.map(([a,b])=>i===a?V[i][j][b]:A[i][a])),odd=V.map((v,i)=>v.length&1?i:-1).filter(i=>i>=0),Q=odd.map(i=>odd.map(j=>A[i][j])),a=powNull(U),b=V.map(powNull),c=powNull(Q);
 for(let r=0;r<3;r++){if(a[r]!==b.reduce((s,v)=>s+v[r],0)+c[r])throw Error("law");count++}if(a[1]>a[0])nonsemis++
}
if(count!==1800||nonsemis!==68)throw Error("census")
```

Three archive lenses: [Fano dissent port](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/FANO_METAGRAPH.md) retains actual module labels before quotienting; [selective bivariate layout](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/SELECTIVE_RAYS.md) separates the responses of two independent ports; [binary spine stencil](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/BSD_WIRING_STENCIL.md) isolates named off-diagonal contacts. The [peer's short-orbit Fourier/Jordan gate](https://github.com/eliottcassidy2000/each-problem/commit/b68ad56024ec6bc4258f644bcf555a158c1385a7) likewise distinguishes base-field Jordan behavior from nonbase kernel counts. Here an exact sequence certificate gives the entire decomposition, not a rational tangent-parameter lift or an elliptic rank claim.
