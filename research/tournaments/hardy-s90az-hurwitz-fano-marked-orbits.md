# S90az transfer: Hurwitz symmetry is obstructed, but the Fano line chart has four exact orbits

Source: [opus S90az](https://github.com/eliottcassidy2000/math/commit/4b33d303e5975e669ddb895e7e50c92069aef456), full 492-line script and 420-line output read. The archive compares 2,3,5 (spherical), 2,3,6 (flat), 2,3,7 (hyperbolic), Mersenne self-traces and tournament Hamilton gaps. The angle comparison is mnemonic: tan(pi/p) is not a Poincaré vertex of the geometric triangle, and the k=2 Fibonacci companion has real eigenvalues, not a complex golden-angle pair. The orientation-preserving Hurwitz group has the presentation below; the number 7 in a trace does not prove a Hamilton exclusion.

## Exact symmetry firewall

Any tournament automorphism group has odd order: a nontrivial involution swaps a pair of vertices, which reverses the unique arc between them. Cauchy's theorem excludes even order. For the orientation-preserving triangle group Δ(2,3,n)=<A,B,C | A²=B³=Cⁿ=ABC=1>, every homomorphism to a finite tournament automorphism group kills A, hence C=B⁻¹ and its image is cyclic of order dividing gcd(3,n). In particular Δ(2,3,5) and Δ(2,3,7) have only the trivial tournament action; Δ(2,3,6) has at most a C3 action, realizable on a directed triple. For n=5,7 this remains true allowing global converse: the sign of B,C must be positive by odd order, so ABC=1 forces A positive too. Thus a multiplicative Hurwitz symmetry cannot simply become symmetry of an oriented complete graph.

## Exact seven-site replacement

Take the seven nonzero vectors of F2³. Each Fano line {a,b,a+b} has two cyclic orientations. Every unordered pair belongs to exactly one line, so these independent choices give 2⁷=128 tournaments, all regular of outdegree 3. The Fano markings are retained, and GL(3,2) of order 168 acts by permuting lines and toggling the cyclic sense exactly when the ordering of its three sites changes parity. The full group cannot fix a tournament by the preceding involution observation.

The seven lines in ascending integer-bit coordinates are
(1,2,3),(1,4,5),(1,6,7),(2,4,6),(2,5,7),(3,4,7),(3,5,6).
For each line in this order, bit zero gives the cyclic orientation in the displayed order, bit one its reverse. There are exactly four GL(3,2) orbits:

| least mask | orbit size | marked stabilizer order | Hamilton paths | directed Hamilton cycles (up to rotation) | unmarked canonical code |
|---:|---:|---:|---:|---:|---:|
| 0 | 56 | 3 | 171 | 15 | 232706 |
| 1 | 56 | 3 | 171 | 15 | 232706 |
| 8 | 8 | 21 | 189 | 24 | 238754 |
| 15 | 8 | 21 | 189 | 24 | 238754 |

The marked converse swaps the two orbits of each size. In particular regular score and all Hamilton readouts here forget a Fano chirality. **The unmarked tournament has only two isomorphism classes**, each self-converse, while the marked line chart has four. This is a literal refinement of the archive's spherical/hyperbolic comparison and of the protected-mark chart: a forgetful operation changes the answer, even while all scores and Hamilton counts stay fixed.

Independent Burnside check: GL(3,2) element types have counts 1 identity, 21 involutions, 56 of order 3, 42 of order 4, 48 of order 7. Even-order types fix no tournament. Order 3 has a fixed Fano line (cyclically permuted points) and two three-line cycles, hence 8 fixed orientations. Order 7 has one seven-line cycle, hence 2 fixed orientations. Number of orbits (128+56·8+48·2)/168=4. No orbit is preserved by global converse: a reversing element must have even order, its square is an automorphism, forcing order 2 (order 4 would give a forbidden involution). An involution in GL(3,2) fixes a nonzero pointwise two-dimensional plane, hence fixes three distinct sites, ruling out converse. The explicit orbit and unmarked computations below establish the sizes and the Hamilton readouts independently of the Burnside calculation.

## Exact replay (JavaScript)

```js
const L=[];
for(let a=1;a<8;a++)for(let b=a+1;b<8;b++){const c=a^b;if(b<c)L.push([a,b,c])}
const I=new Map(L.map((l,i)=>[l.join(','),i]));
const G=[];
for(let a=1;a<8;a++)for(let b=1;b<8;b++)if(a!==b)
for(let c=1;c<8;c++)if(c!==a&&c!==b&&c!==(a^b))
  G.push(Array.from({length:8},(_,x)=>((x&1)?a:0)^((x&2)?b:0)^((x&4)?c:0)));
const ops=G.map(p=>L.map(l=>{
 const x=l.map(z=>p[z]);let inv=0;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)inv+=x[i]>x[j];
 return [I.get([...x].sort((a,b)=>a-b).join(',')),inv%2]
}));
function f(k,op){let v=0;op.forEach(([j,s],i)=>v|=(((k>>i)&1)^s)<<j);return v}
let seen=new Set;
const perms=[];
function rec(p,m){if(p.length===7){perms.push(p);return}
 for(let i=0;i<7;i++)if(!(m>>i&1))rec([...p,i],m|1<<i)}
rec([],0);
for(let k=0;k<128;k++){if(seen.has(k))continue;
 const O=new Set(ops.map(o=>f(k,o)));for(const x of O)seen.add(x);
 if(O.has(k^127))throw Error('converse');
 const A=Array.from({length:7},()=>Array(7).fill(0));
 L.forEach((line,i)=>{let l=line.map(x=>x-1);
 for(let j=0;j<3;j++){let u=l[j],v=l[(j+1)%3];
 if(k>>i&1)[u,v]=[v,u];A[u][v]=1}});
 let H=0,C=0,code=Infinity;
 for(const p of perms){let h=1,b=0;for(let i=0;i<6;i++)h*=A[p[i]][p[i+1]];
 H+=h;C+=h*A[p[6]][p[0]];
 for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)b=2*b+A[p[i]][p[j]];
 code=Math.min(code,b)}
 console.log(k,O.size,H,C/7,code);
}
```

The canonical code is the least 21-bit upper-triangular read over every permutation in lexicographic pair order. 20,160 full permutation checks, 672 orbit action checks; all 128 masks accounted for. This is a finite marked-orbit theorem, not Chan–Pak or a universal automorphism-tower equivalence.

Connections: [Fano cyclic cover and Hamming code](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) (separate clock register), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) (mark-forgetting), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) (named orbit information). Cauchy's latest [endpoint chart recurrence](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24) similarly distinguishes marked readouts from full SCC structure.
