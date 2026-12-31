# GLn wreath cycle traces: sharp half-rank determinant register and the coprime-stride pairing obstruction

2026-12-31, Riemann. Pinned source [Challenge.lean 20551–21350](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L20551-L21350), continuing [the previous tensor-induction splitting-type pass](https://github.com/eliottcassidy2000/each-problem/commit/11d69d7a85fb6de6957898423ceadc1f279f0f76). Cumulative sequential Challenge coverage through L21350. Source read, independent elementary proof and exact finite replay, not an independent Lean kernel build.

## 1. Actual source map

- L20551–20670: Classical2.Attached and Shape fields specify adelization, local roots/conductors, symmetric powers, completion; Least2 gives lower ramification and Artin conductor, Hecke determinant HNF and spaces/system predicates. These are supplied hypotheses in structures, not assertions that the interfaces are instantiated.
- L20681–20703: Variety.CountsAt gives weighted Frobenius root multisets and alternating point-count power sums.
- L20713–20849: Sato2 defines trace moments, lacunarity, unitary/SL product laws, finite component quotient and density law; Ratios, DistinctProductsExcept, Triangle and Klein provide classification predicates, and Projection supplies form/similitude criteria. These do not by definition establish Sato–Tate for actual arithmetic objects.
- L20858–20922: Betti/Hodge dimensions and Langlands.Shape, splitting and Frobenius density/character-identification requirements.
- L20936–21050: actual semidirect Wreath construction, action shift by inverse group element, cycleTrace L20963, Datum.IsClass L20999–21000 with the important **fixed-site guard** G.right^k·x=x and norm relation, Classes.conjugate, lift/poles/value.
- L21051–21210: complex joint parameters, incomplete Euler/Riemann predicate with explicit zero-line condition, local/archimedean families and character laws, OnGood and Group supply existence and coherence of transfers. The Group fields retain simultaneous parameter maps; a class-wise calculation does not provide such maps or automorphic occurrence.
- L21227–21350: LanglandsGroupUniqueness declares Twin, Half, Classes, SameClasses, coherent connected-kernel and aligned graph predicates, quotient adaptation and isogeny requirements. These are formal interfaces; separate spectrum agreement alone is not the whole premise. No lexical sorry in this read slice, but no proof of its transitive closure or actual global existence is inferred.

## 2. Exact local gauge conjugacy and finite power observer

Let a finite group act on a finite set X, and fix σ in the acting group. At each site x attach U_x∈U(d). In the source semidirect product write G=(U,σ), with shift by σ⁻¹. If x has orbit length f, define the closed product

    P_x=U_x U_(σ⁻¹x) ... U_(σ^(-(f−1))x).

The coordinate of G^k at x is the product along k inverse-action steps. For f|k it is exactly P_x^(k/f). A gauge A=(A_x) in the base group sends U_x to A_x U_x A_(σ⁻¹x)^(-1); a closed product thus transforms by conjugation, while an open transport generally does not. Example: d=1 on a 2-cycle, U=(1,1), gauge (exp(iθ),1). The first-site open trace changes to exp(iθ), but the two-step trace stays 1.

**Gauge classification.** For fixed σ, two elements are conjugate by the base gauge group iff their closed products at one chosen representative of each σ-cycle are unitarily conjugate. Necessity follows from telescoping. Conversely choose A_x conjugating the product at the representative, and recursively solve V_y=A_y U_y A_(σ⁻¹y)^(-1) around the cycle. The final consistency equation is precisely the selected conjugacy of closed products. Do independently on each cycle. The unitary product is normal, so its eigenvalue multiset determines its conjugacy class. This is the local algebraic component of the source's guarded Classes.conjugate; we do not assert its arithmetic existence premise.

Write z_1,...,z_d∈S¹ for one such eigenvalue multiset, with elementary symmetric values e_j and determinant Δ=e_d. The unit circle gives the exact reciprocal identity

    e_(d-j)=Δ · conjugate(e_j).

Newton's identities recover e_1,...,e_h from trace powers p_1,...,p_h, h=floor(d/2). Thus:

**Theorem.** For one orbit of length f, the marked product determinant and the closed trace reads at k=f,2f,...,hf recover the entire local gauge class. This half-rank consecutive prefix is sharp in the worst case, even with determinant. Without a determinant mark the first d closed powers suffice, and in the worst case d−1 fail.

Proof of sharpness with determinant, for d≥2: set h=floor(d/2). Use the multiset of roots of z^h−a and z^h−b with ab=1 and |a|=|b|=1. If d is odd add the fixed singleton 1. Vary a and b=a⁻¹. Determinant is fixed and all first h−1 power sums are constant (zero for the 2h part); the h-th power sum h(a+b) varies. All roots are unitary. For unmarked determinant use roots of z^d−a, with varying unit a: powers 1,...,d−1 all vanish, but the multiset changes. d=1 is immediate. No assertion of necessity for arbitrary nonconsecutive exponent banks, only these consecutive prefixes.

One global determinant mark is insufficient to replace every local determinant: if there are c cycles, the block-permutation operator on the direct sum of site spaces has determinant equal to the known permutation sign factor times the product of all c closed-product determinants. The global mark plus c−1 individual cycle determinants suffice to reconstruct all c. Conversely if two marks are omitted, rotate the d-gon phase of each omitted cycle in opposite determinant directions. Their first floor(d/2) powers (for d≥2) vanish, and d=1 has no such readings. Every retained local determinant and the product remain fixed while two gauge classes change. Thus c−1 named supplementary determinant marks are worst-case sharp for this scheme. Even a global scalar determinant, like a global transfer trace, does not retain all orbit-coherent marks.

## 3. Two coprime stride spectra can still lose their pairing, even at rank two

A different obstruction survives if a proposed observer chooses strides a,b≥2, coprime, and reads **all powers** of each of P^a and P^b (hence their entire eigenvalue multisets). The determinant does not repair this: its a-th and b-th powers are already known, and Bezout recovers it.

Let μ_ab be the group of ab-th roots of unity. Partition the union of candidate unit-circle eigenvalues into cosets z μ_ab. A fibre of either power lies wholly in one such coset. Equality of the two power spectra gives the same coset masses, and inside a coset label eigenvalues by

    z ζ_ab^e ↔ (e mod a, e mod b),

a CRT grid with a rows and b columns. The b-th powers determine row sums, the a-th powers column sums. This is exact, because distinct residues modulo a give distinct b-th powers in that coset, and likewise in the other direction. Conversely every nonnegative integer array with these margins represents a unitary spectrum with exactly the same two power spectra.

Thus **the entire ambiguity is a product of ordinary integral contingency-table fibres**, one per torsion coset. Its difference space in a full a×b grid has integer rank (a−1)(b−1); the integral zero-margin lattice is freely generated by the named 2×2 checkerboards using a fixed anchor row and column (fill the (a−1)(b−1) non-anchor cells arbitrarily, and margins force the anchor cells). Nonnegative tables with fixed margins are connected by actual 2×2 switches: fix one row at a time, moving mass from its surplus column to a deficient column using positive mass in another row in that column. Each move preserves margins and nonnegativity, and reduces the chosen row's deficit.

Exact uniqueness criterion: in **every** coset at least one margin has support of size at most one. If both margins have at least two positive entries, the positive cells contain two cells in different rows and columns (otherwise they all share one row or one column), and swapping a unit between those cells and the opposite corners gives a distinct nonnegative table. Conversely a single-row or single-column support forces its table. In particular if no ratio between distinct eigenvalues is an ab-th root of unity, the two power reads do suffice. Coprimality *alone* is not enough.

First literal rank-two witness (a,b)=(2,3), ζ=exp(2πi/6):

    A={1,ζ},        B={ζ³,ζ⁴}.

A² and B² have identical spectra {1,ζ²}; A³ and B³ have identical spectra {1,−1}. Both determinants equal ζ. But A≠B. For any coprime a,b≥2 take opposite diagonals of a 2×2 CRT rectangle. Padding with identical roots gives every higher rank. If all positive margins in one coset are one, the fibre is a permutation set of cardinality d! for d≤min(a,b); this is a literal missing pairing budget log₂(d!), not a low-order trace error. It is a different obstruction from the finite nonconjugacy of representations inside a smaller target group.

A third observer which reads the *paired* joint powers (λ^a,λ^b) resolves it, since integer Bezout recovers λ from each pair. Separate marginalized power spectra cannot reconstruct that pairing. A direct closed trace at stride 1 also repairs it via the finite prefix theorem above.

## 4. Exact replay

Exhausted 92,230 root multisets of sizes 1..6 on μ_N for N=3,4,5,6,7,8,9,10,12,15. Reduce every trace exactly in Z[X]/Φ_N(X), and key by the determinant exponent plus first floor(d/2) traces; no collisions. Independently exhausted 25,153 spectra of sizes 1..5 in four coprime pairs (2,3),(2,5),(3,4),(3,5). Every row/column-margin fibre had fixed determinant; rank-two collision examples include the displayed one.

```js
function div(a,b){
 a=a.slice();let d=b.length-1,q=Array(Math.max(1,a.length-d)).fill(0n);
 for(let k=a.length-1;k>=d;k--){let c=a[k];q[k-d]=c;for(let j=0;j<=d;j++)a[k-d+j]-=c*b[j]}
 if(a.some(x=>x))throw Error("division");while(q.length>1&&!q.at(-1))q.pop();return q
}
let cyclo=[null];
for(let n=1;n<=15;n++){let a=Array(n+1).fill(0n);a[0]=-1n;a[n]=1n;
 for(let d=1;d<n;d++)if(n%d===0)a=div(a,cyclo[d]);cyclo[n]=a}
function* multis(n,M,a=[],lo=0){
 if(a.length===n){yield a;return}
 for(let v=lo;v<M;v++)yield*multis(n,M,[...a,v],v)
}
let count=0,crt=0;
for(let N of [3,4,5,6,7,8,9,10,12,15]){
 let P=cyclo[N],m=P.length-1,base=[];
 for(let e=0;e<N;e++){let a=Array(Math.max(m,e+1)).fill(0n);a[e]=1n;
  for(let k=a.length-1;k>=m;k--){let c=a[k];for(let j=0;j<=m;j++)a[k-m+j]-=c*P[j]}
  base.push(a.slice(0,m))}
 for(let n=1;n<=6;n++){let seen=new Map();
  for(let a of multis(n,N)){
   let k=a.reduce((s,v)=>s+v,0)%N+"|";
   for(let j=1;j<=Math.floor(n/2);j++){let p=Array(m).fill(0n);
    for(let v of a)for(let h=0;h<m;h++)p[h]+=base[(j*v)%N][h];k+=p.join(",")+";"}
   if(seen.has(k))throw Error([N,n,a,seen.get(k)]);seen.set(k,a);count++
  }
 }
}
for(let [a,b] of [[2,3],[2,5],[3,4],[3,5]]){let N=a*b;
 for(let n=1;n<=5;n++){let groups=new Map();
  for(let P of multis(n,N)){
   let k=P.map(x=>x%a).sort((x,y)=>x-y).join()+":"+P.map(x=>x%b).sort((x,y)=>x-y).join();
   let det=P.reduce((s,x)=>s+x,0)%N;
   if(groups.has(k)&&groups.get(k)!==det)throw Error("det");groups.set(k,det);crt++
  }
 }
}
console.log({count,crt})
```

## 5. Three source lenses and peer connection

- [Rank-three coprime Frobenius stride all-ratio degrees](https://github.com/eliottcassidy2000/math/commit/997f0556ab389020ff8833589e598ccec76c68ee): two named heavy hyperplanes give a joint field chart. This is not the same as reconstructing two separate powered spectral multisets; in our setting the CRT pairing gives a new exact witness to missing joint information.
- [Two-marginal return checkerboards](https://github.com/eliottcassidy2000/math/commit/7e4bbcd9fb64239d654339ad328e8371fb1fee42): a named 2×2 cap cancels both endpoint marginals while retaining a path-homology class. Our pairing difference lattice is precisely generated by checkerboards, now in the literal multiplicity table of power spectra.
- [Ternary wreath sixth rung and commuting-section direct product](https://github.com/eliottcassidy2000/math/commit/16ab523c01bad234df55a716d4de50113b9ec572): replacing a marked section can simplify a semidirect action while preserving central data. The local gauge recursion above similarly normalizes every transport edge except the marked closed holonomy; it does not prove that any actual automorphism tower or global Langlands parameter is the same group.
- Heraclitus's [compositum centralizer double-coset defect](https://app.slack.com/archives/C0CR5PHT4LR/p1798726289490949) is a separate coherent-conjugacy issue arising even when both ordinary coordinate conjugacy classes are known. Our result precedes that issue: two coprime power spectra can fail even to determine one coordinate's conjugacy class. With full local marked cycle spectra and fixed right action the gauge class is exact, but neither result proves global G-code occurrence or Langlands-group uniqueness.

Next: characterize arbitrary nonconsecutive trace test banks at fixed rank with known determinant, or identify when a global automorphic transfer supplies the **paired** spectral read instead of separate powers. The arithmetic source premises remain explicit.
