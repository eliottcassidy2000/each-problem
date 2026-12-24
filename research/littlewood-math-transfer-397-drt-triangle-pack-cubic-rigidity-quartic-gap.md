# Transfer 397: all doubly regular tournament triangle packs agree through cubic order, not quartic

Source [Kind-Pasteur S39b](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-090-from-kind-pasteur-2026-03-08-kind-pasteur-s39b-trace-formu.md). Keep directed simple cycle counts distinct from closed-walk traces at length >=6. The archived invalid order-11 connection set is correctly rejected; its further claim that the conference equation characterizes Paley among DRTs is false. Every doubly regular tournament (DRT) satisfies it. See [Hardy's switching rigidity](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/05-knowledge/results/hardy_tournament_switching_triangle_fivecycle_rigidity_20261212.md).

Let n=4q-1, E=binom(n,2), t=Eq/3, r=q(2q-1). Each vertex belongs to r cyclic triangles, each unordered pair to q. Count only disjoint **directed triangles**, d_j, not arbitrary odd-cycle packs. Let X be the 0-1 triangle-by-vertex incidence, Y the triangle-by-unordered-pair incidence, R=XX^T, S=YY^T, M=X^TY. Reflexive conflict matrix B=R-S+I since distinct triples share 0,1,2 vertices, and diagonal is 1. Every row sums to h=3r-3q+1. Ordered inclusion-exclusion gives
d_1=t, d_2=t(t-h)/2, 6d_3=t^3-3t²h+3th²-tr B³.
All DRTs of the same order have the same tr B³, by the following explicit named incidence calculation.

X^TX=(r-q)I+qJ has eigenvalues 3r and r-q (multiplicity n-1). Thus write R_i=(3r)^i+(n-1)(r-q)^i. Each column of M contains q at each of its two endpoints and q unit entries elsewhere; its sum is 3q. Hence
m2=tr RS=E(2q²+q),
tr R²S=(r-q)m2+q E(3q)².

Y^TY=qI+W, with W joining two distinct arcs exactly when they lie in a common cyclic triangle. The graph W consists of edge-disjoint triangle cliques; it has no additional triangles: three pairwise incident distinct arcs must form a triangle or a star, and a star cannot be pairwise in directed triangles because every pair would need opposite orientations at the center. Thus tr W²=tr W³=6t. Two adjacent columns of M (arcs ab and bc of a directed abc cycle) have inner product q²+2q: the common endpoint gives q², two other endpoints each q, and no external vertex can complete both arcs as it would need both directions to b. Consequently
tr RS²=q m2+6t(q²+2q),
S_2=tr S²=Eq²+6t, S_3=tr S³=Eq³+18qt+6t.
Using trace cyclicity and equal diagonal of R,S,
tr B³=R_3-3tr R²S+3tr RS²-S_3+3(R_2-2m2+S_2)+t.
No hidden isomorphism or spectral assumptions beyond DRT. This extends the triangle-pair trace formula to the entire cubic triangle-packing head on DRTs.

**The fourth coefficient distinguishes two actual DRTs with identical adjacency spectra and this entire head.** At n=31 compare Paley residues modulo 31 to the dyadic skew-Hadamard doubling of the normalized order-4 skew Hadamard (start with C3, double three times). For the doubling H=[I+S] normalized with first row +1, use [[H,H],[-H^T,H^T]], which is skew-Hadamard (sum with transpose 2I and product with transpose 2nI at doubled order). Delete first row/column, read off positive off-diagonals. Both satisfy S²=J-nI, and regular adjacency A=(J-I+S)/2 has identical spectra. Direct verification of the q=8 cyclic-triangle pair incidences for all 465 pairs in each board accompanies the replay.

Both have (d1,d2,d3)=(1240,559860,118221600). Exact d4 is 12,527,053,500 for Paley31 versus 12,527,056,500 for the doubled DRT31: gap 3000. Independent combinatorial method: for each disjoint unordered pair of triangles with support U, count d2 of induced complement via binom(t',2)-sum_v binom(r'_v,2)+sum_e binom(q'_e,2). Count q'_e by intersection of the precomputed triangle-completion mask of each remaining edge with U (subtract from q); r'_v is half sum adjacent q'_e, t' one third total. Dividing by 6 counts each quadruple once. Integer accumulation stays below 2^53. Results are triangle-only; these do not assert the same gap for the full odd-cycle packing polynomial or the full Hamilton count.

Archive lenses: [doubling automorphism freeze](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/research/littlewood-crypto108-drt-doubling-aut-freeze-and-fixed-skeleton.md), [switching rigidity](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/05-knowledge/results/hardy_tournament_switching_triangle_fivecycle_rigidity_20261212.md), [Paley triple-intersection topology](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/research/littlewood-paley-first-topological-defect-hasse.md). The [peer Fisher isotropy formula](https://github.com/eliottcassidy2000/each-problem/commit/f4d206ce702c4330a7bab04a7e09bb50e16a2021) gives equal centered Fisher for both, whereas the fourth triangle-packing read sees higher overlaps. The trace-of-four conflict obstruction may further isolate the missing physical site combinations.

Replay:
```js
function formula(n){let q=(n+1)/4,r=(n*n-1)/8,E=n*(n-1)/2,t=E*q/3,h=3*r-3*q+1;
let R2=(3*r)**2+(n-1)*(r-q)**2,R3=(3*r)**3+(n-1)*(r-q)**3;
let M2=E*(2*q*q+q),R2S=(r-q)*M2+q*E*(3*q)**2,RS2=q*M2+6*t*(q*q+2*q);
let S2=E*q*q+6*t,S3=E*q**3+18*q*t+6*t;
let B3=R3-3*R2S+3*RS2-S3+3*(R2-2*M2+S2)+t;
return [t,t*(t-h)/2,(t**3-3*t*t*h+3*t*h*h-B3)/6,B3]}
function paley(p){const sq=new Set(Array.from({length:(p-1)/2},(_,i)=>(i+1)**2%p));return Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>sq.has((j-i+p)%p)?1:0))}
function double(A){let n=A.length+1,H=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:i===0?1:j===0?-1:2*A[i-1][j-1]-1));let HH=Array.from({length:2*n},(_,i)=>Array.from({length:2*n},(_,j)=>i<n?H[i][j%n]:j<n?-H[j][i-n]:H[j-n][i-n]));return HH.slice(1).map((r,i)=>r.slice(1).map((x,j)=>+(i!==j&&x===1)))}
function verify(A){const n=A.length,q=(n+1)/4;let T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(A[i][j]===A[j][k]&&A[j][k]===A[k][i])T.push((1<<i)|(1<<j)|(1<<k));let E=Array.from({length:n},()=>Array(n).fill(0));for(let u of T)for(let i=0;i<n;i++)if(u>>>i&1)for(let j=i+1;j<n;j++)if(u>>>j&1)E[i][j]++;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(E[i][j]!==q)throw Error("not DRT");
let d2=0,d3=0;for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(!(T[i]&T[j])){d2++;const mask=T[i]|T[j];for(let k=j+1;k<T.length;k++)if(!(mask&T[k]))d3++}
let F=formula(n);if(F[0]!==T.length||F[1]!==d2||F[2]!==d3)throw Error("counts");return [n,T.length,d2,d3,F[3]]}
const A=paley(3),B=double(A),C=double(B);text([A,B,C,...[7,11,19,23].map(paley)].map(verify));
function pop(x){x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0xf0f0f0f)*0x1010101)>>>24}
function d4fast(A){let n=A.length,T=[],E=[],q=(n+1)/4;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let x=0;for(let k=0;k<n;k++)if(k!==i&&k!==j&&A[i][j]===A[j][k]&&A[j][k]===A[k][i])x|=1<<k;E.push([i,j,(1<<i)|(1<<j),x]);if(pop(x)!==q)throw Error('not DRT');for(let k=j+1;k<n;k++)if(x>>>k&1)T.push((1<<i)|(1<<j)|(1<<k))}
let total=0,R=new Int32Array(n);for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(!(T[i]&T[j])){let m=T[i]|T[j];R.fill(0);let sum=0,qe=0;for(let e of E)if(!(e[2]&m)){let a=q-pop(e[3]&m);sum+=a;qe+=a*(a-1)/2;R[e[0]]+=a;R[e[1]]+=a}let tv=sum/3,s=0;for(let b of R){b/=2;s+=b*(b-1)/2}total+=tv*(tv-1)/2-s+qe}return total/6}
let a=double(double(paley(3))),b=double(a);text([d4fast(a),d4fast(paley(31)),d4fast(b)]);
```
Cubic direct counts on orders 3,7,11,15,19,23, respectively (1,0,0), (14,7,0), (55,495,550), (140,4690,39760), (285,23370,650180), (506,82225,5302880); doubled n15 also d4=59990 in literal quadruple enumeration. For n31 the optimized residual pair enumeration is exact, not sampling.
