# Harmonic support bound for a near-full two-shore midpoint blocker

In the two-ended exchange, after the one-point blockers are removed, the remaining cross obstruction through an old point is the midpoint graph. Let L,R be the named left/right candidate sets and A the retained 3-AP-free old set. Put a=|L|, b=|R|, and T=2A. Let E count cross pairs (l,r) with l+r∈T, let h be the number of represented sums in T, and write d_l,d_r for endpoint degrees and e_s for the multiplicity of each represented sum.

**The exact second-moment inequality is**

    sum_s e_s² + sum_l d_l² + sum_r d_r² ≤ (a+b+1)E.

In particular, when E>0,

    E (1/h + 1/a + 1/b) ≤ a+b+1.

This is valid for arbitrary integer endpoint sets, regardless of diameter or whether they are AP-free. The exchange interpretation uses the original admissibility assumptions on the two exterior batches. The bound extends the full-rectangle implication E=ab ⇒ h≥ab continuously to near-full rectangles. If a=b=m and h≤m, at least m(m−1)/3 pairs are not blocked by their midpoint. This does not rule out a matching saturating a shore.

## Named 2×2 charge

Two distinct edges of one sum s occupy opposite corners (l,r+d) and (l+d,r) with d nonzero. The other corners have sums s−d and s+d. Since T has no nonconstant 3-AP, these two corners cannot both be blocked.

Charge each unordered same-sum pair to one absent corner. At an absent corner (u,v) the witnesses are indexed by nonzero d with u+d∈L, v+d∈R and u+v+d∈T: the two edges are (u,v+d),(u+d,v). Thus its load is bounded by the literal intersection

    | (L−u) ∩ (R−v) ∩ (T−u−v) |,

or just by min(d_u,d_v). Summing the latter bound by its arithmetic-mean majorant gives

    sum_s binom(e_s,2)
      ≤ (1/2)[sum_l (b−d_l)d_l + sum_r (a−d_r)d_r].

Expand, using the fact that each of the three registers sums to E. This proves the second-moment formula. Cauchy produces the harmonic support read. The unaveraged load bound is often stronger and retains the exact physical gap where each absent corner can pay. The coefficient in the second-moment formula is sharp already on L={0,1}, R={0,1}, T={0,1}, a 2×2 graph with one absent corner (translate and double coordinates if required). Here all three squared sums equal 5 and (a+b+1)E=15. The arrays over one five-position test universe give 173,056 exact checks, including 3,753 nonempty equalities.

```js
let N=5,S=1<<N,T=1<<(2*N-1),ls=Array.from({length:S},(_,m)=>Array.from({length:N},(_,i)=>i).filter(i=>m>>i&1));
let checks=0,eq=0, ts=[];
for(let m=0;m<T;m++){let ok=true;for(let i=0;i<2*N-1;i++)for(let d=1;i+2*d<2*N-1;d++)if((m>>i&1)&&(m>>(i+d)&1)&&(m>>(i+2*d)&1))ok=false;if(ok)ts.push(m)}
for(let L of ls)for(let R of ls)for(let m of ts){let s=Array(2*N-1).fill(0),l=Array(N).fill(0),r=Array(N).fill(0),e=0;
for(let a of L)for(let b of R)if(m>>(a+b)&1){e++;s[a+b]++;l[a]++;r[b]++}
let v=[...s,...l,...r].reduce((a,b)=>a+b*b,0);if(v>e*(L.length+R.length+1))throw Error("bad");checks++;if(e&&v===e*(L.length+R.length+1))eq++;}
console.log({checks,eq});
```

Compare the [window-independent fixed-cost release bound](https://github.com/eliottcassidy2000/each-problem/commit/d9096f72683fa8696f0d8f13734284ae7bdf676f): it controls each shore before pairing; the present toll controls the mixed blocking budget and measures the exact midpoint collisions. No estimate here establishes a cheap supply of batches, either signed mean, or the fixed-length asymptotic.

## Three archive connections

* [Parent-tree reversal degeneracy](https://github.com/eliottcassidy2000/math/commit/fec6827ee319f0af8cc78a874f874a70da780dcc) likewise reads the collision tally as the sum of binomial pairs over named fibers; here there is a transport inequality charging the tally to absent cross pairs.
* [Farey-grid rectangle reach](https://github.com/eliottcassidy2000/math/commit/45b7ca3235c4320fa321153560e68db7e218ee95) distinguishes grid size from the distinct addresses it covers. Here the harmonic mean reports the three registers' losses separately.
* [Cayley address system](https://github.com/eliottcassidy2000/math/commit/9b16836a987cb1df8c0547d7e9fcd99a2a8154a4) is a contrast: the nonlinear coordinate is useful for a multiplication identity but need not retain the literal midpoint relation that makes the missing-corner argument work.
