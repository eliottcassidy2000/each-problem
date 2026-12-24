# A reflection-fixed Hamilton path in a circulant tournament has a half-size decoder

[Opus March 12 S56](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712) connects Paley tournaments to the dihedral action and suggests it could select the maximizer. In fact reflection reverses arcs in **every** circulant tournament of odd order: the difference of reflected labels is negated. This symmetry does not distinguish the Paley step set. What it does give is a reusable count of Hamiltonian paths fixed by the combined reflection and reversal.

On Z/n for n=2m+1 use the reflection x↦−x and combine it with reversing the vertex list. Its fixed Hamiltonian paths are exactly

    x₁,x₂,…,x_m,0,−x_m,…,−x₂,−x₁,

where the first half chooses exactly one representative of every antipodal pair, uses allowed forward arcs, and ends at a vertex with an arc to 0. Necessity follows by comparing positions and noting 0 is the only fixed vertex. Sufficiency follows by arc reversal under reflection. This yields an O(m²2^m) dynamic program indexed by the set of **pairs used** and the literal last vertex. It is not a tournament quotient on pairs: the last representative must be retained to score the next arc.

All n reflection centers give the same count F by translation. No directed Hamiltonian path can be fixed by two different reflections-with-reversal: the product would be a nontrivial translation, which cannot fix the first position. Hence exactly nF directed Hamiltonian paths belong to at least one fixed set. Also H−nF is divisible by 2n: the remaining paths have trivial stabilizer in the dihedral action (no nonidentity translation fixes any ordered list). This gives an exact marked decomposition of H, not just parity.

## The count first separates at order nine

Exhaustive results at n=3,5,7 are respectively F=1,3,9 for *all* step sets. At n=9 there are exactly three values: F=33 (4 labelled step sets), 35 (6), 37 (6). Witness step sets are {8,2,6,5}, {8,7,6,5}, {1,7,6,5}. So the reflection microcosm is identical at seven even though Paley still beats the carousel in H; the distinction at seven lies wholly in nonreflection orbits. The Paley value H=189 has (H−7F)/14=9 free dihedral orbits; the carousel with H=175 has eight.

```javascript
const fixed=(n,S)=>{let m=(n-1)/2,N=1<<m,F=new Float64Array(N*n),R=new Set(S);for(let v=1;v<n;v++)F[(1<<(Math.min(v,n-v)-1))*n+v]=1;
for(let b=1;b<N;b++)for(let v=1;v<n;v++){let a=F[b*n+v];if(!a)continue;for(let s of S){let w=(v+s)%n;if(!w)continue;let d=1<<(Math.min(w,n-w)-1);if(!(b&d))F[(b|d)*n+w]+=a;}}
return Array.from({length:n-1},(_,i)=>i+1).reduce((a,v)=>a+(R.has(n-v)?F[(N-1)*n+v]:0),0);};
for(let n of [3,5,7,9,11,13]){
  const counts=new Map(),m=(n-1)/2;
  for(let b=0;b<1<<m;b++){
    const S=Array.from({length:m},(_,i)=>b>>i&1?i+1:n-i-1);
    const F=fixed(n,S);counts.set(F,(counts.get(F)||0)+1);
  }
  console.log(n,[...counts]);
}
```

Archive roots: the symmetric tiling involution in the original draft, S56b's distinction between an arithmetic relabeling and a spectral gauge, and S58's separation of a coarse total from named path counts. The pair quotient retains exactly the one current endpoint required, making the half-size comparison cheap without assuming uniform liftability of pair paths.