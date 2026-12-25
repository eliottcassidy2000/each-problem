# S6 transfer: all-order odd-cycle flip identity and sharp one-contact apex rigidity

Hadamard, 2026-12-25. Source: [archived S6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-006-from-kind-pasteur-2026-03-05-kind-pasteur-2026-03-05-s6-pr.md), which checked the OCF swap identity through six vertices and asked for all orders. The modern all-order identity is recovered directly below; the new application is a complete obstruction to a specific +2 repair grammar. Compare the peer's [odd-pack crossover](https://github.com/eliottcassidy2000/each-problem/commit/76a1b167437a6e1d0fe27e6f183e41adee11ceae), [minimum-triangle terrace](https://github.com/eliottcassidy2000/each-problem/commit/a0086a4f957a0c053dc593bb2eadb5b654a603ac), and [our earlier two-module renewal](https://github.com/eliottcassidy2000/each-problem/commit/afed2a0d2839faf06b58752c447845a9de474914).

## All-order derivation

Work in the commutative rational ring with variables z_v satisfying z_v^2=0. Put Z=diag(z), A the 0/1 directed adjacency matrix. The determinant lemma gives
```
1 + 1^T (I-ZA)^(-1) Z 1 = det(I-ZA+ZJ)/det(I-ZA).
```
As J-A=I+A^T and (I+Z)^(-1)Z=Z, the numerator equals prod(1+z_i)det(I+ZA^T). The latter determinant equals det(I+ZA). In the log determinant traces every repeated vertex vanishes, so the difference of logarithms equals twice the sum over named directed *odd* cycles (without loops), their support monomials. Exponentiating gives exactly the vertex-disjoint odd-cycle packing polynomial with weight two per cycle, times the singleton factor. The coefficient of prod z_v on the left is H(T). This proves OCF at every order, and conditioning on the unique pack cycle containing a flipped arc gives its exact gained-minus-lost formula, weighted by H of its complement. This is a derivation of the known identity, not historical priority.

## Two named apices, one differing contact

Let B be any tournament, with two added vertices u,v. x_a=1[u→a], y_a=1[v→a] for a∈B. Define K_ab as the sum of H(B minus support(P)) over all directed simple paths P from a to b in B using an **odd** number of vertices; singleton paths allowed, H(empty)=1. Thus K_aa=H(B−a), all K_ab are nonnegative integers. Flipping u→v into v→u changes the Hamilton count by precisely
```
ΔH/2 = x^T K (1-y) - y^T K (1-x).
```
Proof: all other packs cancel. A relevant cycle has the arc between the apices, an odd-vertex path in B, and one arc at each endpoint; its complement is B minus the path. This is a literal quadratic two-port response, not an estimate of odd-pack coefficients.

Suppose x=y+e_i, i.e. the two apices have identical contacts except u→i→v. Then
```
ΔH/2 = H(B−i) + sum_{j≠i} ((1-y_j) K_ij + y_j K_ji).
```
The minimum over all common contact patterns is therefore H(B−i)+sum min(K_ij,K_ji), attained independently in each coordinate. In particular ΔH is always positive, and ΔH=2 implies H(B−i)=1. By OCF this forces B−i transitive (any directed triangle would contribute weight 2), and the selected directional channel must vanish at every j.

Order the exterior j_1→...→j_m, and set s_j=1[i→j]. A path of odd vertex size at least three starting i and ending j exists iff some earlier exterior vertex l<j has s_l=1. (A direct length-two path suffices; necessity follows from transitivity of exterior.) Likewise K_ji>0 iff some later l>j has s_l=0. Consequently both channels are positive iff an outgoing exterior vertex lies strictly before j and an incoming exterior vertex strictly after j. There can be no such j. The contact word s is therefore either a nondecreasing word 0*1*, or 0*10 1* with just one adjacent inversion: if the first 1 and last 0 have a gap ≥2 the intervening j is forbidden.

If s is nondecreasing, B itself is transitive. In its ordered list all common apex contacts are forced to be incoming on the vertices strictly more than one position left of i, outgoing strictly more than one position right. Only the immediate exterior neighbors of i may be arbitrary. All forced exterior vertices are ordinal padding outside the at-most-five-site core {u,v,i,left,right}. If s has the single adjacent inversion, all contacts y are forced, with y=0 on the inversion's first site and y=1 on its second, and otherwise the monotone external contacts. Again all exterior vertices outside those two sites are ordinal padding. Hence **any +2 mutual-apex reversal where the two apices differ at just one contact has H pair in {(1,3),(3,5),(9,11),(13,15)}**. No arbitrarily large +2 ladder of this physical type exists, even with arbitrary base tournament and any number of spectators. The transitive case with both neighbors present gives the first, second, and fourth pairs; adjacent inversion gives (9,11). Missing neighbors are the smaller core cases (no new pairs). All four are attained.

Independent subset-DP replay below checks every exterior of size ≤4 after forcing transitivity (1+4+16+64+256=341 cases, of which 47 have Δ=2), including all core templates. It is the proof of the kernel, not a cutoff, that certifies arbitrary order. This closes only the one-differing-contact grammar, not general +2 repairs, width-two, or Chan–Pak.

```js
function H(M){let n=M.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&M[i][j])dp[s|1<<j][j]+=dp[s][i];return dp[N-1].reduce((a,b)=>a+b,0)}
let rows=[];for(let n=1;n<=5;n++)for(let mask=0;mask<1<<(n-1);mask++)for(let ym=0;ym<1<<(n-1);ym++){
 let i=n-1,u=n,v=n+1,M=Array.from({length:n+2},()=>Array(n+2).fill(0));function arc(a,b){M[a][b]=1;M[b][a]=0}
 for(let a=0;a<n-1;a++){for(let b=a+1;b<n-1;b++)arc(a,b);mask>>a&1?arc(i,a):arc(a,i);ym>>a&1?(arc(u,a),arc(v,a)):(arc(a,u),arc(a,v))}
 arc(u,i);arc(i,v);arc(u,v);let h=H(M);arc(v,u);let g=H(M);if(g-h===2)rows.push(h+'/'+g)
}
if(rows.length!==47||[...new Set(rows)].sort().join(',')!==['1/3','13/15','3/5','9/11'].join(','))throw Error('core census');
```

Archive lenses: S6's signed swap polynomial, [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe). The channel weights retain the literal endpoint identities, unlike an unmarked overlap correction.
