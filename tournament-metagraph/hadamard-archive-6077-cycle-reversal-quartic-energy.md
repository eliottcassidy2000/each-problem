# 6077 — exact fourth-count cost of boundary repair cycles

Sources: [Weil trace clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_weil_surface_trace_clocks_20261209/README.md), [phase and moves](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_weil_surface_trace_clocks_20261209/PHASE_AND_MOVES.md), [boundary Pfaffians](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_weil_boundary_pfaffians_20261209/QUARTIC.md). Complementary peer lens: [literal contact constraints](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886).

## Exact local energy

Start with an n-site doubly regular tournament S, so n=3 mod 4 and −S²=nI−J. Reverse a directed simple cycle of length l, whose skew signed edge matrix on its support is E. Partition the original S into blocks A,B; −B^T,C, with A the induced l-site skew matrix. The reversed board remains regular. Put d=||−S_new²−(nI−J)||_F²/4. The excess in the fourth weighted closed-walk count is exactly 4d.

**Formula:** d = ||AE+EA−2E²||_F² + 2(n||E||_F²−||EA||_F²).

Indeed S_new=S−2E extended by zero. Its Gram difference has upper-left block 2(AE+EA−2E²), upper-right 2EB and lower-left its transpose. Since E1=0 and BB^T=nI−J+A², ||EB||_F²=n||E||_F²−||EA||_F². This proves the identity.

For a directed triangle A=E, ||E||²=6, ||E²||²=18, so d=12(n−3). For a directed quadrangle A=E+F, F is a signed opposite-diagonal matching. For each of the four sign choices, direct multiplication gives ||EF+FE||²=16 and ||E(E+F)||²=40; hence d=16(n−4). Thus the archive's physical boundary moves have universal nonzero cost when applied to the exact square-root surface. If the triangle lies in one trace fiber, or the quadrangle alternates two trace fibers, prescribed degrees into every fiber are retained. Every nontrivial such move leaves the exact surface despite the identical boundary trace spectrum.

## Disjoint moves have a literal interaction bank

For vertex-disjoint directed cycles indexed by i, with skew edge matrices E_i and cross comparison matrices B_ij, the Gram differences add exactly: E_i E_j=0. The only shared Gram coordinates between distinct individual defects lie in the two cross blocks. Thus
d_total = Σ_i d_i + 4 Σ_{i<j} <E_i B_ij, B_ij E_j>_F.
In the triangle case each cross block has only 9 signs; the pair correction ranges over {−96,−64,−32,0,32,64,96}. The complete 512-block census in that order is 6,36,90,248,90,36,6. These are local unconstrained block possibilities, not all claimed to occur inside one doubly regular board. The bound 96 also follows without enumeration: both matrices have at most six nonzero entries of magnitude 2 (at most two per column of the first and per row of the second), so Cauchy–Schwarz gives 4·24.

For k disjoint directed triangles,
d_total ≥12k(n−3)−96 binom(k,2)=12k(n+1−4k).
In particular a nonempty pack of k<(n+1)/4 cannot produce another doubly regular tournament. If such a pack lies inside trace fibers, this certifies a strictly positive hidden fourth-count defect invisible to every quotient power. This is independent of the choice of Paley presentation. Neither this finite norm result nor the original field extension return implies RH.

## Reproducible local census
```js
const E=[[0,1,-1],[-1,0,1],[1,-1,0]];
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0)));
let hist={};
for(let t=0;t<512;t++){
 const B=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>(t>>(3*i+j)&1)?1:-1));
 const U=mul(E,B).flat(), V=mul(B,E).flat();
 const v=4*U.reduce((s,x,i)=>s+x*V[i],0);
 hist[v]=(hist[v]||0)+1;
}
console.log(hist);
```
Independent direct Gram checks on prime Paley boards of sizes 7,11,19,23: 860 directed triangles, 5,691 directed quadrangles with least site first, and 406 sampled disjoint triangle pairs, no discrepancy. The interaction law uses joint signs, unlike a histogram of row degrees. This connects the archived overlap and finite tensor geometry ideas at a literal matrix level.
