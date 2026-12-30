# Hidden extra anchor: all-cycle affine fixed-point law and the exceptional 2/3 rank collisions

2026-12-30. Work on the switched orientation quotient of K_N, anchored at one vertex to identify it with the (N−1)-tournament orientation cube. Complementary to the [all-order affine stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/1864721466257a24f2bb5ce63f81245faac87753) and the exceptional S6 transposition-vs-triple-transposition question. No automorphism-tower undecidability reduction is implied.

Let U=F2^{E(K_N)}, cut space C=δF2^N, V=U/C, dim V=binom(N−1,2). Choose any reference orientation; vertex permutations act affinely on V by relabeling then switching the extra anchor back to its reference star. Denote cycle lengths l_1,…,l_c of a vertex permutation g. Put
  e(g)=sum_i floor(l_i/2) + sum_(i<j) gcd(l_i,l_j),
  o=1 if any length is odd, 0 otherwise.
Then the linear fixed space of g on V has dimension exactly
  e(g)−c+o.
The affine permutation has fixed points iff all l_i have the SAME 2-adic valuation. If so the exact number of fixed orientation classes is 2^(e−c+o); otherwise zero.

## Linear proof

The count e is the number of unordered edge orbits, with one orbit per cyclic distance within a vertex cycle and gcd(l_i,l_j) orbits across any pair. For the permutation linear part on U, im(g−I) consists exactly of functions of even sum on each edge orbit. A cut δx lies in that image iff each such sum is zero. Write a_i=sum of x on vertex cycle i. On an internal nonantipodal orbit the sum of δx is zero because each endpoint occurs twice. On the antipodal orbit of any even cycle it is a_i, so even cycles force a_i=0. On a cross orbit of length L=lcm(l_i,l_j), the sum is (L/l_i)a_i+(L/l_j)a_j mod2. Hence odd cycles must have a_i all equal, all other constraints already follow. There are N−c+o free binary dimensions before modding by the one-dimensional kernel of δ, so dim(C∩im(g−I))=N−c+o−1. Rank on quotient equals binom(N,2)−e minus that dimension, giving the formula.

## Affine proof

A class is fixed if relabeling its orientation differs only by a cut; write that cut δx. Summing the affine reference reversal over an edge orbit records whether a full orbit swaps its endpoints. Only the antipodal orbit of an even vertex cycle has a swap, so now the equations force a_i=1 on each even cycle, with cross equations still (L/l_i)a_i+(L/l_j)a_j=0. If one length has strictly larger 2-adic valuation than another, its coefficient is odd, the other's even, and the cycle with larger valuation is even, contradicting a_i=1. Conversely all even cycle lengths with equal valuation make every cross sum 1+1=0, and for all odd lengths one can take every a_i=0. These exhaust the constraints; the edge-orbit sums also suffice to solve the lifted equation on U (one cycle recurrence per edge orbit). Thus the fixed classes are either empty or a translate of the linear fixed space. If valuations differ, the least positive power of g having any affine fixed orientation class is 2^max v2(l_i): powering subtracts v2 of the exponent from each valuation down to zero, and the heterogeneity remains until all vanish.

For the transitive H=1 subset, fixed classes are precisely the circular orders of N names on which g acts as a rotation. They exist iff the cycle lengths are all equal, say l with c=N/l. Their exact count is φ(l)·l^c c!/N: choose one of φ(l) rotations with that cycle type, then a conjugating labeled linear arrangement (centralizer l^c c!), and divide by N cyclic presentations. Thus the transitive mark imposes equality of actual lengths, not only their 2-adic valuations.

## The abstract 2/3 exception and S6

For r transpositions and f=N−2r fixed vertices, quotient rank is r(N−r−2) if f>0 and (r−1)^2 if f=0. At N=6 single and triple transposition have ranks 3 and4 respectively, so an affine conjugation cannot implement the outer S6 automorphism exchanging these classes. However double and triple transpositions both have rank4; their affine fixed sets differ (the former has none, the latter has 2^6).

For odd N=2m+1>=5, involutions with m−1 and m transpositions have identical rank m(m−1) and neither has any affine fixed point. In fact they are affine-conjugate as individual maps: the linear involution has square-zero nilpotent part, its rank fixes Jordan blocks, and a fixed-point-free affine involution gives a nonzero class in ker(A−I)/im(A−I); the centralizer acts as full GL on the trivial Jordan blocks, transitive on those classes. Translation absorbs all coboundary differences. This does not identify their vertex cycle types or imply the global groups are conjugate. The missing named anchor is real.

For any odd prime p, suppose g consists of r p-cycles and f=N−pr fixed vertices. Adding one p-cycle by replacing p fixed vertices increases the quotient rank by
  (p−1)·(f−(p+3)/2).
This follows either from the formula or the edge-orbit loss: cross orbits with existing p-cycles are unchanged, cross with remaining f−p fixed lose (p−1)(f−p), internal p fixed lose (p−1)^2/2, and quotient correction subtracts p−1. Hence ranks strictly rise for p>=5, while for p=3 the transition f=3→0 has ZERO increment. For N=3m, three-cycles of types [3^(m−1),1^3] and [3^m] have identical linear rank and both have affine fixed points. At N=6, the former has zero transitive fixed circles, the latter has six. For every m>=2 the two affine maps are conjugate after translating away a fixed point: the order-three linear modules over F2 decompose into one-dimensional trivial and two-dimensional simple factors, so equal fixed dimensions imply isomorphism. The marked transitive subset distinguishes them even though the affine operators alone do not.

## Replay (exact binary ranks)

Exhaustively checked 680 partitions across N=3..15: for each canonical permutation and anchored bit basis built the affine map, row-reduced (A−I) and its augmented column. All ranks and fixed/nonfixed predictions agree (156 cycle types admit fixed points). Reproducible JS:
```js
const parts=(n,m=n)=>n===0?[[]]:Array.from({length:Math.min(n,m)},(_,i)=>i+1).flatMap(k=>parts(n-k,k).map(p=>[k,...p]));
const gcd=(a,b)=>b?gcd(b,a%b):a;
const v2=a=>{let i=0;while(a%2===0){i++;a/=2;}return i;};
function rank(vs){let b=[],r=0;for(let x of vs)while(x){let p=x.toString(2).length-1;if(b[p])x^=b[p];else{b[p]=x;r++;break;}}return r;}
let checked=0,good=0;
for(let N=3;N<=15;N++){
 let E=[];for(let i=0;i<N-1;i++)for(let j=i+1;j<N-1;j++)E.push([i,j]);
 let M=E.length,idx=new Map(E.map(([i,j],k)=>[i*N+j,k]));
 for(let l of parts(N)){
  let g=[],off=0;for(let x of l){for(let i=0;i<x;i++)g[off+i]=off+(i+1)%x;off+=x;}
  let inv=[];g.forEach((x,i)=>inv[x]=i);
  function bits(i,j){let a=inv[i],b=inv[j],k=idx.get(Math.min(a,b)*N+Math.max(a,b));return [k===undefined?0n:1n<<BigInt(k),a>b?1:0];}
  let rows=[],B=[];
  for(let [i,j] of E){let a=bits(i,j),b=bits(i,N-1),c=bits(j,N-1);rows.push(a[0]^b[0]^c[0]^1n<<BigInt(idx.get(i*N+j)));B.push(a[1]^b[1]^c[1]);}
  let e=l.reduce((s,x)=>s+Math.floor(x/2),0);
  for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++)e+=gcd(l[i],l[j]);
  let r=rank(rows),aug=rank(rows.map((x,i)=>x^(BigInt(B[i])<<BigInt(M)))),f=new Set(l.map(v2)).size===1;
  if(r!==M-e+l.length-(l.some(x=>x%2)?1:0)||(r===aug)!==f)throw Error("mismatch");
  checked++;good+=Number(f);
 }
}
if(checked!==680||good!==156)throw Error("counts");
```

Three archival lenses: [two meanings of even-graph enumerations](https://github.com/eliottcassidy2000/math/commit/0bba07ed994812b650ab743a4a539ca5d3591230) distinguishes switching and ordinary tournaments; [cut/cycle polynomial degree duality](https://github.com/eliottcassidy2000/math/commit/211458ac80b2d6eed9e1f1179f3af32a41347a13) keeps the field and marks separate; [anti-Rédei involutory twist](https://github.com/eliottcassidy2000/math/commit/dc83d63867764a4c73032bc65eb4bf67ef2ab7ac) shows why an involution must be distinguished from an arbitrary phase twist. The exact [all-order affine H stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/1864721466257a24f2bb5ce63f81245faac87753) is a peer theorem about global preservation; ours computes individual reanchoring operators. No claim to settle any automorphism-tower halting encoding.
