# Self-avoiding doubling complexes: a zero-sum ideal and the ramified Paley7 action

Transfer 491, [Opus March 13 S71](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), manifest index 227. The archived per-eigenspace claim is about a finite **distinct-vertex** complex, not GLMY (see the [convention audit](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/02-court/active/CASE-path-homology-regularity-convention.md)). The [preceding all-degree transfer](https://github.com/eliottcassidy2000/each-problem/commit/3cc93e0289446189ab88001d22b0d243912260b7) proves standard regular Paley7 acyclic in positive degrees. Here we deliberately return to the finite self-avoiding complex and identify its actual integral modules, including the nonsemisimple characteristic.

## Zero-sum-free normal form (all doubling graphs in the preceding theorem)

The regular Ω basis has a signed-symmetric word for every multiset of steps, anchored at a root. The distinct-vertex complex embeds as a subcomplex: deletion cannot introduce a repeated vertex, so the forbidden-face equations are the restrictions of the regular equations. In each multiset fiber adjacent swaps of distinct steps connect all words; the regular relations say the coefficients differ only by the sign of the shuffle. Thus if even one permutation repeats a vertex, that whole fiber vanishes in the self-avoiding subcomplex. A repeated vertex is exactly a consecutive segment of total step zero mod n. Since permutations are arbitrary, this occurs iff some nonempty **submultiset** has sum zero mod n. Conversely if none does then every permutation is self-avoiding. Therefore the dual complex is the skew polynomial cochain module of the earlier theorem, quotiented by the monomial ideal of zero-sum-containing multisets. The differential is induced from the same literal first/interior/last insertions; terms in the ideal are dropped. No distinct-root condition or ad hoc last-face truncation is added.

For Paley7 the minimal forbidden monomials, indexed cyclically by i mod3, are x0 x1 x2 and the three rotations of each of x0^7, x0^5 x1, x0^3 x2, x0^3 x1². These 13 minimal exponent vectors follow by the finite subset-sum test on 0≤a_i≤7. Higher exponents contain a pure seventh power. The rooted Hilbert polynomial is
`1+3z+6z²+9z³+9z⁴+6z⁵+3z⁶`.
In particular top distinct Ω6 has rank 21. For r4,n15, i.e. steps 1,2,4,8, the rooted dimensions are
`[1,4,10,20,34,48,56,56,48,36,28,20,12,8,4]`.
This is a sparse graph, not a tournament. Both alternating sums are 1.

## The actual group-ring complex for Paley7

Let R=Z[g]/(g^7−1), N=Σ_(j=0)^6 g^j, A=g−1. Using the sorted-word basis and literal face insertions, cancel only unit monomial entries ±g^k over R. At a pivot U=A_ij the remaining matrix is the Schur complement A_kl−A_kj U^−1 A_il. In the preceding matrix delete row j, in the following delete column i. The deleted pair is contractible, by the standard elementary basis changes and D²=0. This is a finite exact constructive certificate over Z, also valid over every field.

The 16 pivots, counted by degree, are (0,2,3,5,3,3), leaving the cochain complex
```
R --A--> R --N--> R --A--> R --N--> R
0          1          2          3          4
```
with no other cochains in the reduced model. Hence H^0=Z, H^4=R/(N)≈Z[ζ_7]; positive cohomology in every other degree is zero. Dualizing the unit eliminations gives H4=(g−1)R≈Z^6, all other positive H_i=0, including over characteristic 7 by base change. This recovers the archived nontrivial-character β4=1 when the group order is invertible, but proves much more than a floating-point rank: it gives the lattice and the full extension at the bad characteristic. Mod 7 the degree-four cochain module is the single Jordan block F7[g]/((g−1)^6), **not six independent eigenspaces**.

## The QR scaling action is a ramified twist

Let σ push the vertex label and each step index through multiplication by 2. With our root shift convention this sends g→g² and x_i→x_(i+1), reordering the skew word with its permutation sign. Track the lift and projection through each elementary pivot. In degree4 the reduced generator lifts to
`x2^4+(g^4−1)x0 x2³`.
Under σ this goes to x0^4−(g−1)x0³x1. The projection coefficient of x0³x1 is zero, and that of x0^4 is
`t=1+3g+2g²+2g³+3g⁴+g⁵+4g⁶`.
The code below checks these formulas by tracking both maps, not merely by matching character ranks.

Thus σ acts on H^4=O=Z[g]/N by x↦t(g)x(g²). Multiplication gives t(1+g)²=1+9N, so t=(1+g)^−2 in O. This is an integral twist, although it becomes a rational coboundary: put u=(1−g)², so t=u/σ(u). The map x↦x/u identifies the integral module with the fractional ideal (1−g)^−2 O equipped with ordinary Galois action. It is **not** isomorphic as a translation-and-scaling module to O with ordinary Galois action: on quotient by the prime (1−g), ordinary σ is the identity while the twisted σ multiplies by 1/4=2 mod7. This survives any R-linear lattice isomorphism. In characteristic 7 the six layers of the Jordan block have σ-eigenvalues 2^(j+1), j=0,…,5; each of 1,2,4 occurs twice, but the *marked ordering* distinguishes the action.

## Four-step Mersenne extension, n=15

Exactly the same zero-sum bank and monomial unit elimination applies to the four-step graph. The 187 pivots, counted by degree, are (0,3,6,13,20,27,27,27,20,16,12,8,4,4), leaving ranks (1,1,1,1,1,1,2,2,1). Write R=Z[g]/(g^15−1), N its norm, A=g−1 and B=−1−g−g⁴−g⁵−2g⁸−2g¹². The differentials up through degree5 are the same alternating A,N,A,N,A, followed by
```
d5 = [0,N]^T
d6 = [[B,A],[N,0]]
d7 = [N,−B].
```
Multiplication by B on R/(N), represented in the basis 1,g,…,g^13, has determinant **1** (exact Bareiss check below). We may therefore use that B is a unit on the norm quotient, without dividing by any prime. H^5 vanishes as usual. In degree6 a kernel vector (a,b) satisfies N a=0 and B a+A b=0, so write a=A q, b=−B q+kN. Modulo the image of d5, q is exactly an element of R/(N); hence H^6≈R/(N). In degree7, Nx=B y implies y is a multiple tN, and aug(x)=B(1)t=−8t. Pick a with aug(a)=t, then x−B a is in A R, proving that every kernel vector is an image of d6. Finally H^8=R/(N,B)=0 by the unit determinant. In homology the only positive group is H6≈Z^14, integrally and every field (rank 14). This gives a further self-avoiding example of the nontrivial translation characters appearing in one positive degree, *without tournament completeness*. No extrapolation to all r or Paley primes is claimed.

## Exact replay

The following runs the 203 unit eliminations on complete rooted sorted-word banks (37 and 385 words), tracks the degree-four Paley7 covariance, and computes the 14×14 integral norm determinant. The bitset accepts a sorted word iff adding its next copy does not produce a nonempty subset with residue zero. This enumerates all words up to n−1, since any walk of length≥n repeats a vertex. All coefficient arithmetic in the unit reductions is on small integers; Bareiss determinant arithmetic uses BigInt.

```js

function run(n,r){const S=Array.from({length:r},(_,i)=>2**i);
function valid(w){let reach=1;for(let i of w){let bit=1<<S[i],newreach=((reach<<S[i])|(reach>>>(n-S[i])))&((1<<n)-1);if(newreach&1)return false;reach|=newreach}return true}
function words(d){let a=[];function rec(w,i){if(w.length===d){if(valid(w))a.push(w);return}for(let j=i;j<r;j++)rec([...w,j],j)}rec([],0);return a}
const zero=()=>Array(n).fill(0),add=(a,b,sgn=1)=>a.map((x,i)=>x+sgn*b[i]),mul=(a,b)=>{let c=zero();for(let i=0;i<n;i++)for(let j=0;j<n;j++)c[(i+j)%n]+=a[i]*b[j];return c};
function unit(a){let z=a.map((x,i)=>x?[i,x]:null).filter(Boolean);if(z.length===1&&Math.abs(z[0][1])===1){let w=zero();w[(n-z[0][0])%n]=z[0][1];return w}return null}
let W=Array.from({length:n},(_,d)=>words(d)),D=[];
for(let d=0;d<n-1;d++){let V=W[d+1],map=new Map(V.map((x,i)=>[x.join(","),i])),A=V.map(()=>W[d].map(zero));for(let j=0;j<W[d].length;j++){let w=W[d][j];function ins(g,v,s){for(let a=0;a<v.length;a++)for(let b=a+1;b<v.length;b++)if(v[a]>v[b])s=-s;v.sort((a,b)=>a-b);let i=map.get(v.join(","));if(i!==undefined)A[i][j][g]+=s}
for(let t=0;t<r;t++){ins(S[t],[t,...w],1);ins(0,[...w,t],d%2?1:-1)}for(let i=0;i<d;i++){let t=(w[i]+r-1)%r;ins(0,[...w.slice(0,i),t,t,...w.slice(i+1)],i%2?1:-1)}}D.push(A)}
const id=d=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>{let v=zero();v[0]=+(i===j);return v}));let L=W.map(w=>id(w.length)),P=W.map(w=>id(w.length));let dim=W.map(w=>w.length),pivs=[];
for(let d=0;d<D.length;d++){let count=0;for(;;){let A=D[d],I=-1,J=-1,U=null;outer:for(let i=0;i<A.length;i++)for(let j=0;j<dim[d];j++){let u=unit(A[i][j]);if(u){I=i;J=j;U=u;break outer}}if(I<0)break;
let B=[];for(let i=0;i<dim[d+1];i++)if(i!==I){let row=[];for(let j=0;j<dim[d];j++)if(j!==J)row.push(add(A[i][j],mul(mul(A[i][J],U),A[I][j]),-1));B.push(row)}D[d]=B;
for(let row of L[d]){let v=row[J];for(let j=0;j<dim[d];j++)if(j!==J)row[j]=add(row[j],mul(v,mul(U,A[I][j])),-1);row.splice(J,1)}
P[d].splice(J,1);
for(let row of L[d+1])row.splice(I,1);
let v=P[d+1][I];for(let i=0;i<dim[d+1];i++)if(i!==I)P[d+1][i]=P[d+1][i].map((x,j)=>add(x,mul(mul(A[i][J],U),v[j]),-1));P[d+1].splice(I,1);
if(d>0)D[d-1].splice(J,1);if(d+1<D.length)for(let row of D[d+1])row.splice(I,1);
dim[d]--;dim[d+1]--;count++}pivs.push(count)}
let t=zero();if(n===7)for(let i=0;i<W[4].length;i++){let w=W[4][i].map(x=>(x+1)%r),sgn=1;for(let a=0;a<w.length;a++)for(let b=a+1;b<w.length;b++)if(w[a]>w[b])sgn=-sgn;w.sort((a,b)=>a-b);let j=W[4].findIndex(z=>z.join(",")===w.join(","));let a=zero();L[4][i][0].forEach((x,k)=>a[(2*k)%n]+=x*sgn);t=add(t,mul(P[4][0][j],a))}
return {dim,pivs,D,t,W:W.map(w=>w.length),L4:n===7?L[4]:null,P4:n===7?P[4]:null}}
const p7=run(7,3),p15=run(15,4);

function bareiss(a){a=a.map(x=>x.slice());let d=1n,sign=1n;for(let k=0;k<a.length-1;k++){if(a[k][k]===0n){let i=k+1;while(i<a.length&&a[i][k]===0n)i++;if(i===a.length)return 0n;[a[k],a[i]]=[a[i],a[k]];sign=-sign}let p=a[k][k];for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++)a[i][j]=(p*a[i][j]-a[i][k]*a[k][j])/d;for(let i=k+1;i<a.length;i++)a[i][k]=0n;d=p}return sign*a.at(-1).at(-1)}
const B=p15.D[6][0][0],n=15;let mat=Array.from({length:n-1},(_,i)=>Array.from({length:n-1},(_,j)=>BigInt(B[(i-j+n)%n]-B[(n-1-j+n)%n])));const det=bareiss(mat);if(det!==1n)throw Error("nonunit");let t=p7.t,v=Array(7).fill(0);for(let i=0;i<7;i++){v[i]+=t[i];v[(i+1)%7]+=2*t[i];v[(i+2)%7]+=t[i]}if(v[0]-v[6]!==1||v.slice(1).some(x=>x!==v[6]))throw Error("twist");
console.log({p7,p15,det:String(det)});

```

Archive lenses:
- [Actual Fano attachment and Frobenius orbit](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/kernel125_closed_carriers_20261028/THEORY.md): the 1,2,4 orbit is not a generic normal basis; our same orbit carries a nontrivial ramified scaling twist.
- [Four-local Fano cyclic ideal](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/systematic-four-local-fano-kernel-and-sidon-fanin.md): an exact polynomial ideal keeps named support, whereas the monomial ideal now records all zero-sum submultisets, not just short cycles.
- [Marked Frobenius carry on the Paley path polynomial](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/paley_marked_path_frobenius_carry_and_equivariance_20261212.md): rational equivariance and a literal integral lift are separate; the residue obstruction 2 versus 1 proves this directly for a homology module.
- Abel's [interval deletion contraction](https://github.com/eliottcassidy2000/each-problem/commit/bb2bcc9b7f1e649c6dac56da6b4709fd8f7b6002) is a genuinely different regular complex with a geometric consecutive skeleton, whereas the [doubling AP-free repair bank](https://github.com/eliottcassidy2000/each-problem/commit/ded326d633a409a4b388132d63ee052357cc85ea) keeps a pair-sum obstruction on the same doubling step set. Here the ideal remembers submultisets of every size.
