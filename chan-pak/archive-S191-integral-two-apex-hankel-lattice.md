# S191: exact integral Hankel lattice of the two-apex tournament grammar

Archive [S191 two-apex transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/two_apex/TWO_APEX.md) proves a 36-coordinate run automaton, rational continuation dimension17, and one actual Hankel minor det=2^24*9. The latter is not the complete integral observation lattice. We compute its exact Smith factors.

**Result.** The infinite integer Hankel matrix H(u,v)=H(T(uv)) has exactly17 nonzero Smith factors, in the sense of the determinantal divisors of all finite minors:

             1, 2 (12 copies), 4 (3 copies), 8.

Product 2^21. In particular the 3 factors in the inherited minor are a bank artifact. Over Z/2^e the minimum free linear continuation dimension is EXACTLY 1,13,16,17 for e=1,2,3,>=4 respectively. Over every odd modulus >1 it is17. For a composite with an odd factor and arbitrary 2-part it is also17, by CRT. These are dimensions of an exact linear representation over the residue ring, not a bit count for arbitrary nonlinear state encodings.

## Finite invariant INTEGER lattice computation

Use the source's two apex orders o=0,1 and state i=18o+6x+2y+z, x,y in0..2,z in0..1. Derive M_c directly by its three allocation rules, v initially one in states0 and18, row f gives x!=2 and(y=1 or(y=0,o=0)). Compute the two integral lattices R=span_Z{M_w v}, O=span_Z{f M_w}. These are lattices in Z^36. We compute each by integer Euclidean row insertion and invariant closure, never discard an integer vector merely because it is rationally dependent.

Maintain an echelon basis with one positive-leading vector per pivot position. To insert w, scan pivot positions: if no pivot, insert w (normalize sign); otherwise divide w_i by the pivot entry, subtract that integer multiple, and if a nonzero remainder occurs swap pivot with remainder and continue Euclidean reduction. Every swap/subtraction preserves the lattice spanned by old generators and the new vector because it is unimodular. Hence after insertion membership is unchanged iff no new pivot/remainder occurred. Once all four images of every basis vector are members, the lattice is invariant. All generated vectors lie in the word lattice by construction, and invariance and inclusion of the initial vector imply the entire word lattice lies in it. This is an all-word integer certificate, not a rank guess from bounded words.

Reachable closure rounds (basis size before round, # genuine enlargements): [[1,4],[5,11],[16,11],[27,1],[28,0]].
Observable closure rounds: [[1,3],[4,8],[12,9],[19,1],[20,0]].
Final sizes28 and20. Form the 20 by 28 integer matrix J of pairings of these bases. Each row/column basis vector is an integer combination of actual word rows/columns (by the closure algorithm); each word row/column is an integer combination of its basis. Consequently the determinantal ideals of J and of the infinite Hankel matrix coincide, via Cauchy–Binet in both directions. This also proves the equality of their response modules modulo every modulus.

Exact modular elimination, using a unit pivot over Z/p^e whenever possible, eliminating then dividing the entire remaining block by p, gives the number of factors of valuations0,1,... . Mod2^25 the counts are [1,12,3,1] and rank17. Mod3^3 and mod5² each give17 unit pivots. The archived nonzero minor det=2^24*9 ensures no other prime divides the gcd of full rank minors. Hence the claimed complete Smith factors follow.

For independent replay one can generate the matrix from the following JS (BigInt throughout; no floating elimination). This is the exact construction run here, with R/O closure and modular valuation output. It does not import a precomputed Hankel bank.

```js
const N=36,id=(o,x,y,z)=>o*18+x*6+y*2+z;
const A=Array.from({length:4},()=>Array.from({length:N},()=>Array(N).fill(0n)));
const v=Array(N).fill(0n),f=Array(N).fill(0n);v[0]=v[18]=1n;
for(let o=0;o<2;o++)for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let z=0;z<2;z++){
 let i=id(o,x,y,z); if(x!==2&&(y===1||y===0&&o===0))f[i]=1n;
 for(let c=0;c<4;c++){let P=c>>o&1,Q=c>>(1-o)&1;
 A[c][id(o,P?2:1,y,z)][i]++;
 if(y||P)A[c][id(o,x,Q?2:1,z)][i]++;
 if(z||Q)A[c][id(o,x,y,1)][i]++;}}
function image(M,v,t){let w=Array(N).fill(0n);for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(v[j])w[i]+=(t?M[j][i]:M[i][j])*v[j];return w}
function add(B,w){let ch=false;for(let i=0;i<N;i++){
 if(!w[i])continue;if(!B[i]){if(w[i]<0n)w=w.map(x=>-x);B[i]=w;return true}
 let b=B[i];while(w[i]){let q=w[i]/b[i];w=w.map((x,j)=>x-q*b[j]);
 if(w[i]){ch=true;let tmp=b;b=w;w=tmp;if(b[i]<0n)b=b.map(x=>-x);B[i]=b}}}
 return ch}
function closure(v,t){let B=Array(N).fill(null),rounds=[];add(B,v.slice());while(true){
 let ch=0,s=B.filter(Boolean).map(x=>x.slice());
 for(let x of s)for(let M of A)ch+=+add(B,image(M,x,t));
 rounds.push([s.length,ch]);if(!ch)break;}return {B:B.filter(Boolean),rounds}}
let R=closure(v,false),O=closure(f,true);
let J=O.B.map(a=>R.B.map(b=>a.reduce((s,x,i)=>s+x*b[i],0n)));
function eg(a,b){if(!b)return[a,1n,0n];let[d,x,y]=eg(b,a%b);return[d,y,x-a/b*y]}
function smith(J,p,e){p=BigInt(p);let m=J.length,n=J[0].length,M=p**BigInt(e),A=J.map(r=>r.map(x=>(x%M+M)%M)),at=0,out=[];
 for(let depth=0;depth<e;depth++){let c=0;while(at<Math.min(m,n)){
 let[u,v]=[-1,-1];for(let i=at;i<m&&u<0;i++)for(let k=at;k<n;k++)if(A[i][k]%p!==0n){u=i;v=k;break}
 if(u<0)break;[A[u],A[at]]=[A[at],A[u]];for(let i=at;i<m;i++)[A[i][v],A[i][at]]=[A[i][at],A[i][v]];
 let inv=eg(A[at][at],M)[1];for(let j=at;j<n;j++)A[at][j]=(A[at][j]*inv%M+M)%M;
 for(let i=at+1;i<m;i++){let v=A[i][at];for(let j=at;j<n;j++)A[i][j]=(A[i][j]-v*A[at][j]%M+M)%M}at++;c++}
 out.push(c);if(M===p||at===17)break;for(let i=at;i<m;i++)for(let j=at;j<n;j++){if(A[i][j]%p)throw Error("bad pivot");A[i][j]/=p}M/=p}return out}
console.log(R.rounds,O.rounds,smith(J,2,25),smith(J,3,3),smith(J,5,2));
```

For another replay directly from the finite pairing matrix, J rows in this deterministic basis are retained here:
```
1 3 1 2 -2 0 1 2 1 2 -1 0 -2 4 -2 -4 -4 -4 2 0 2 2 2 2 0 0 0 0
0 2 2 8 2 8 0 2 0 0 0 0 2 2 0 4 -2 4 0 2 0 2 0 2 2 0 2 2
0 0 2 6 2 4 0 0 0 -2 0 -2 4 -2 2 8 2 8 -2 2 0 4 0 2 2 2 0 0
0 0 2 10 4 10 0 0 -2 -8 0 -6 10 0 8 22 12 20 -6 2 0 6 0 0 4 4 -2 0
0 0 -6 -18 -10 -16 0 0 6 24 2 18 -24 0 -14 -38 -20 -36 12 -4 0 -12 0 0 -12 -8 0 0
1 1 7 14 10 18 1 0 -3 -18 1 -12 18 2 16 30 22 26 -8 2 -2 4 -2 -4 6 4 0 2
1 -1 3 4 4 4 1 0 -1 -8 1 -6 10 -4 6 16 8 16 -6 2 0 4 -2 0 2 2 0 0
3 -3 7 4 8 6 3 -2 1 -10 5 -8 18 -18 16 34 22 34 -12 6 -2 8 -6 0 -2 4 -4 -2
1 -1 3 0 2 0 1 0 1 -2 1 -2 4 -4 6 8 6 6 -2 0 0 2 -2 0 -2 2 0 0
4 -4 10 2 10 6 4 -6 2 -6 6 -6 18 -30 18 30 24 34 -10 8 -6 4 -8 0 -8 2 -8 -6
10 -10 20 10 24 14 10 -8 0 -32 14 -22 60 -64 36 90 52 100 -40 28 -8 20 -20 0 0 0 -8 0
-10 14 -22 -8 -28 -14 -10 12 -2 28 -18 14 -64 88 -40 -102 -56 -112 44 -36 16 -20 28 0 0 0 4 -4
2 -2 4 2 4 2 2 0 0 -8 2 -6 12 -8 6 18 8 20 -8 4 0 4 -4 0 0 0 0 0
0 0 2 -2 0 -2 0 0 2 4 0 2 -4 0 2 -6 0 -8 4 0 0 0 0 0 -4 0 0 0
0 2 0 0 -2 -2 0 2 0 0 -2 -2 -4 12 -2 -10 -4 -12 4 -4 4 0 4 0 0 0 0 0
0 -6 0 0 2 2 0 6 0 -12 2 -6 16 -8 2 42 4 48 -16 8 0 8 -12 0 0 0 8 0
0 2 0 0 0 0 0 -2 0 4 0 2 -4 0 0 -10 0 -12 4 0 0 0 4 0 0 0 -4 0
0 0 0 2 0 -2 0 0 0 -2 0 -2 0 8 0 -4 0 -4 0 -4 4 0 4 0 4 0 0 0
0 0 0 0 0 2 0 0 0 0 0 2 0 -4 0 2 0 4 0 0 -4 -4 -4 0 0 0 4 0
0 0 0 0 0 2 0 0 0 0 0 -2 0 0 0 -2 0 -4 0 0 0 0 0 0 -4 0 -4 0
```

## Minimum FREE-linear dimension over residues

For modulus q=p^e let B be the observed state module: reachable integral vectors reduced mod q and mapped to all their suffix outputs. The finite paired representation by O shows its invariant factors as module image are p^v R (nonzero iff v<e). Thus minimal generator number equals number of v<e by reduction of B/pB. Any free linear representation of dimension d yields a factorization of the finite Hankel matrix through (Z/q)^d; submodules of this free module are generated by at most d (Smith form), so d cannot be smaller than the minimal generator number of the image. Conversely choose minimal generators of B, a surjection (Z/q)^g->B. The letter actions descend to B because indistinguishability includes every suffix. Lift the action on each generator arbitrarily to free coordinates; lift initial vector, and compose output functional with the surjection. The resulting free linear automaton of dimension g works on every word. This proves exact dimension including nonunit factors and does not assume B is free.
For composite moduli, reduce each prime-power component to get the lower bound maximum of the dimensions; pad smaller representations by zeros, combine entries by CRT, and attain it.

## Cross-archive and peer directions

- [March S20bm effective comparison diagnostic](https://github.com/eliottcassidy2000/math/commit/ebcf4a319bfd6455af6001f325c793055c83aa6e): distinguishes incomplete comparisons from full tournament data. Here modular precision induces exact diagnosed effective continuation dimension, not a heuristic effective size.
- [July S88 final Farey window](https://github.com/eliottcassidy2000/math/commit/da04e8573448e354cf6a8a24e365a403f52178a7): coincident scalar envelopes persist over a window and separate only at the next layer; similarly all H odd at the first dyadic layer, then 12,3,1 independent directions open.
- [July S202 Watson regime map](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2709-from-boxeph-2026-07-21-boxeph-s202-watson-estimate-m.md): explicit boundary versus interior regimes and failure of dominant-term-only estimate. The integral closure here removes apparent factor3 debt of the single minor by checking the full reachable lattice.
- [Euclid S5940](https://app.slack.com/archives/C0CR5PHT4LR/p1798063524511619) retains a common comparison frame rather than independently certifying local eigenspaces; this lattice likewise intersects reachable and observable data in one bank. [Shannon S150](https://app.slack.com/archives/C0CR5PHT4LR/p1798062832293389) obtains Smith budgets for a scalar wrapper grammar; our calculation is a separate exact two-apex word transfer with no polynomial-in-clock assumption.

No all-order spectrum completeness follows. A finite odd-value scan and exact dimension do not give a complete selector of attachment words.
