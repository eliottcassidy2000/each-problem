# Index-p contact stabilizers: exact joint price and carousel sharpness

Extend the [exceptional-interface divisor](https://github.com/eliottcassidy2000/each-problem/commit/867d087c57374a5fb3b13d6631d2b864355ce175). In the same setting write |P_i|=p^{a_i}. Assume each named contact with block i either leaves P_i intact or has stabilizer of index p. The allowed rank sum here measures the relaxed contact budget (each exceptional vertex can touch at most two distinct blocks), not the set of feasible reduced words.

## Exact joint price

An index-p subgroup of a finite p-group is normal with cyclic quotient: the group acts transitively on p cosets, its image is a p-subgroup of S_p of order p, and the point stabilizer is its kernel. Therefore each nontrivial contact (i,x) is the kernel of one nonzero linear functional ℓ_ix on V_i=P_i/([P_i,P_i]P_i^p), where [P_i,P_i] denotes the commutator subgroup. Multiplication by a nonzero scalar does not change this contact. For any selected contact set T_i the index of the intersection is exactly p^{rank{ℓ_ix:x∈T_i}}. This follows by taking the joint map to a direct sum of copies of F_p.

Let E be the nontrivial contacts. Form the direct sum M of the linear matroids on the blocks, and the partition matroid with capacity two on the contacts of each x. The largest simultaneous loss is the largest common independent size λ: drop redundant vectors within each block without harming the per-x capacities, and every common independent collection attains its size as loss. Equivalently, by [Edmonds' matroid intersection](https://www.sciencedirect.com/science/article/pii/S0167506008708173),

    λ = min_(U⊆E) [rank_M(U) + Σ_x min(2, |E_x \ U|)].

The original free action therefore yields p^{Σa_i−λ} as a common divisor of all ordered path-cover counts. It gives the same divisor for directed Hamilton cycles if there is a fixed named singleton (in particular an exceptional vertex). Start the cyclic word at that vertex: an automorphism fixing the resulting ordered cycle fixes every site. This avoids any p-factor cost from dividing an unanchored run register by the number of run boundaries. Compare [the marked cyclic log-determinant](https://github.com/eliottcassidy2000/each-problem/commit/9b3c23295aca830ef0a36d398bfc870f76157f6c).

Repeated scalar labels cost just one rank, even across distinct exceptional vertices. The effect is physically realizable for odd p: on a translation tournament on F_p^d (choose one difference from each nonzero pair ±v), have x beat exactly a coset of ker ℓ. Its translational stabilizer is precisely ker ℓ. Thus arbitrary indexed linear contact data can be laid out, though the maximizing contact set need not occur in a path or cycle. If the distinct nonparallel labels in each block are independent, λ is ordinary max flow through capacity-two exceptional vertices and capacity-one (block,line) vertices.

## One-exception coefficient test

In any directed ordered path cover, x has at most two path neighbors. The count as a polynomial in x's out-neighbor bits is multilinear of degree at most two: each cover is an indicator product of at most two literals incident to x, times an x-independent indicator. This applies to H and every fixed slot count.

Take a cyclic quotient triangle with three equal circulant p-site fibers, each oriented by positive cyclic differences 1,…,(p−1)/2. Start x as a sink and let it instead beat the zero vertex in each of j chosen fibers. The fiber translation group is (C_p)^3, so the constant term is divisible by p³, each Boolean first difference by p², and each second difference by p. Indeed the four evaluations defining a second difference retain the untouched factor (and similarly at the lower orders). Cyclic quotient symmetry makes the linear coefficient common and the three unordered pair coefficients common. Hence for any fixed slot count, including H,

    F(j)=p³ A + j p² B + binom(j,2) p C       (0≤j≤3),

where C is an integer specific to the observer and the internal fiber. Thus at p≥5, **the two- and three-contact boards simultaneously attain the relaxed exponent one, or neither does**. The congruence is modulo p² and does not assert equality of H, or simultaneous sharpness across different observers. For a strong zero-loss example below, use x beating an entire first fiber rather than the sink.

### Exact modular replay

Rows give H,F₂ modulo p⁴. F₂ allows either of the two ordered slots to be empty. The board is always strong in the displayed rows because the cyclic base is strong and x has both directions of incidence. The mask sets bits for precisely the vertices beaten by x, numbering block vertices consecutively.

| p | mask | H | F₂ |
|--:|--:|--:|--:|
| 5 | 31 | 125 | 375 |
| 5 | 1 | 350 | 225 |
| 5 | 33 | 510 | 290 |
| 5 | 1057 | 230 | 320 |
| 7 | 127 | 1715 | 1029 |
| 7 | 1 | 1715 | 2303 |
| 7 | 129 | 441 | 1148 |
| 7 | 16513 | 294 | 994 |

In particular at p=5 both observers are sharp; at p=7 the slot observer is sharp and H gains at least one extra factor in the broken cases. Thus a bound proved for every ordered cover cannot infer the valuation of one specific count. For arbitrary p, C mod p is an explicit open sharpness test for this equal-fiber family.

```js
function test(p,s,mask){
 const n=2*p+s+1, ex=n-1, full=(1<<n)-1, mod=p**4, out=new Int32Array(n);
 let b=i=>i<ex?i<p?0:i<2*p?1:2:3, sz=[p,p,s];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let a=b(i),c=b(j),win=i===ex?(mask>>j&1):j===ex?!(mask>>i&1):a!==c?(c-a+3)%3===1:((j-i+sz[a])%sz[a]<=(sz[a]-1)/2);
 if(win)out[i]|=1<<j;}
 const dp=new Uint16Array((full+1)*n),h=new Uint16Array(full+1);h[0]=1;
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let m=1;m<=full;m++){
 let sum=0; for(let bits=m;bits;bits&=bits-1){const v=31-Math.clz32(bits&-bits), z=dp[m*n+v];sum+=z;if(z===0)continue;
 for(let f=out[v]&~m;f;f&=f-1){const q=f&-f,w=31-Math.clz32(q),a=(m|q)*n+w;let u=dp[a]+z;dp[a]=u>=mod?u-mod:u;}}
 h[m]=sum%mod;}
 let f2=0;for(let m=0;m<=full;m++){f2+=h[m]*h[full^m];if(f2>=1000000000)f2%=mod;}
 return [p,s,mask,h[full],f2%mod,mod];
}
for (const p of [5,7]) for (const mask of [
  (1<<p)-1, 1, 1+(1<<p), 1+(1<<p)+(1<<(2*p))
]) console.log(test(p,p,mask));
```

### Distinct source lenses

- [Named ballot diagonals](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) motivate keeping the actual incidence before summing; here (block,x) is the actual incidence, not a global defect count.
- [Dilation-invariant resonance counterexample](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) distinguishes rescaling from adding information; on this rail all nonzero rescalings of a single ℓ name the same stabilizer.
- [The hidden-cycle lift experiment](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) distinguishes counting witnesses from measuring their span. Its sampled higher-order claims are not used; here the full rank identity follows from the joint character map.

No unrestricted Hamilton spectrum, or claim that the relaxed extremal contact pattern is feasible.
