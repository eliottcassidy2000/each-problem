# Paley Hamilton paths share a uniform step budget, not zero signed displacement

[Opus March 12 S62d](https://github.com/eliottcassidy2000/math/commit/b47604c206dd5596c53580592330b109960bbd51) proposes winding coherence as part of the carousel–Paley crossover. There is an exact first-moment theorem on the Paley side, and symmetry does not set it to zero beyond the small order-seven example. Use the centered lift s̃ of a directed step s∈Z/p into [−(p−1)/2,(p−1)/2]. For a path define W as the sum of these centered step lifts. This is signed lifted displacement, not an integer winding number for an open path.

**Exact uniform count.** At a Paley prime p≡3 mod4, fix a path position i and any square step s. Exactly H/m Hamiltonian paths use s at i, where m=(p−1)/2. Indeed multiplier automorphisms by the square subgroup act transitively on the square steps, preserve the path position, and give bijections between the corresponding sets. In particular

    E[W] = ((p−1)/m) Σ_(s square) s̃ = 2 Σ_(s square) s̃.

This makes the actual mean independent of H and entirely a signed first moment of the square-step register. Converse negates the signed mean in the same coordinate chart, whereas reflecting and reversing the list together does not; that is why self-converse symmetry is not a zero-mean proof.

| p | Paley H | Paley mean W | Carousel H | Carousel mean W |
|---:|---:|---:|---:|---:|
| 7 | 189 | 0 | 175 | 11.840000000 |
| 11 | 95095 | 22 | 93027 | 29.614047535 |
| 19 | 1172695746915 | 38 | 1184212824763 | 89.140874802 |

A greater carousel mean occurs at all three orders, even though it loses H at 7 and 11. The sign of the first-moment comparison therefore does not explain the Hamiltonian crossover by itself. The exact carousel sums over all paths, before dividing by H, are 7:2072, 11:2754906, 19:105561767151654. The replay updates two endpoint registers (count and sum of lifted displacements): extending a path with step s̃ adds the old weighted sum plus s̃ times the old count. Every intermediate integer was checked for exact-safe representation.

```javascript
const read=(n,S)=>{const L=1<<n,D=new Float64Array(L*n),W=new Float64Array(L*n),A=Array.from({length:n},(_,i)=>S.reduce((s,x)=>s|1<<((i+x)%n),0));for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<L-1;m++)for(let v=m;v;v&=v-1){let j=31-Math.clz32(v&-v),k=m*n+j,d=D[k];if(!d)continue;for(let u=A[j]&~m;u;u&=u-1){let b=u&-u,i=31-Math.clz32(b),l=(m|b)*n+i,s=(i-j+n)%n;s=s>(n-1)/2?s-n:s;D[l]+=d;W[l]+=W[k]+s*d;if(!Number.isSafeInteger(D[l])||!Number.isSafeInteger(W[l]))throw Error("overflow");}}let h=0,w=0;for(let i=0;i<n;i++){h+=D[(L-1)*n+i];w+=W[(L-1)*n+i];}return [h,w,w/h];};
for(const n of [7,11,19]) {
  const I=Array.from({length:(n-1)/2},(_,i)=>i+1);
  console.log(n,read(n,I.map(x=>x*x%n)),read(n,I));
}
```

Archive roots: S62's square-step transitivity, the S57 dihedral fixed/free path decomposition, and S58's complete order-19 packing polynomial. The uniformly transported named step distribution gives one exact observation without confusing it with the higher-order information that controls H. No limit ratio or causal asymptotic is inferred.