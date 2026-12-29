# Guarded prime toggles in the five-tournament chart: exact degree and conservative circuit tariff

Corpus C026, lines 12501–13000, read fully. The [pinned 16-to-12 chart](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/micro_macro_descent_atlas_20261205/FIFTEEN-CODES-TWELVE-TOURNAMENTS-AND-FIVE-BALL-VOLUME.md) fixes chords 03,14 forward along a named five-site spine, and uses four reversal bits on 02,04,13,24. Canonical class fibers are F={3,9,10}, G={7,11,14}, and ten singletons. This is a register of descriptions, not actual tournament automorphisms.

**Theorem 1.** Its full pointwise class-preserving permutation group is S₃×S₃ of order 36; all preserve the bit Hamming weight. Its coordinate Boolean algebraic degree histogram is 1 map of degree one, 1 of degree two, and 34 of degree three. The unique nonidentity quadratic map is (3 10)(7 14), exactly the positive-control Fredkin gate swapping bits 0 and 3 conditional on bit 1 being one. In particular no nontrivial ternary rotation is quadratic, even rotating both planes simultaneously.

Proof: the free singleton addresses are fixed. For a transposition within either fiber, its displacement is nonzero constant on the two points of an affine line, hence each nonzero coordinate has degree 3: the indicator of an affine line in F₂⁴ is a product of three independent affine equations, with nonzero cubic part. For a three-cycle on a punctured affine plane, its displacement on the plane is an invertible linear map of the direction plane (a rotation minus identity), extended by zero elsewhere. Every nonzero linear read of that displacement on its direction plane has exactly two nonzero points, again degree 3. The displacement span of a three-cycle is the whole 2-space, whereas that of a transposition is its direction. If two nontrivial moves are supported on distinct fibers and their spans differ, a linear functional killing one but not the other witnesses degree 3. If their spans coincide, they must both be transpositions on the shared direction 9 (the two direction planes intersect only there). Their displacement is 9 on the union of two parallel lines, an affine plane, so has degree 2. Their guard is x₁(x₀+x₃), and the controlled swap is x₀→x₀+x₁(x₀+x₃), x₃→x₃+x₁(x₀+x₃). Every single-cycle move and every combination has degree at most 3 since each displacement read is a sum of line indicators. This proves the histogram.

**Theorem 2.** Allow the 12 positive-control Fredkin gates on these four bits, with intermediate states permitted to change tournament class. The generated group on physical bit addresses is exactly the parity-matched S₆×S₄ on weight-two and weight-three layers, with the other layers fixed. It has 8640 elements, intersects the class-preserving subgroup in exactly 18, and contains every guarded ternary rotation. If class preservation is required after *each* gate, only the identity and the single shared-direction swap are reachable.

Each gate swaps a pair of weight-two words and a pair of weight-three words, so their permutation parities agree. On weight two the projected swaps are precisely the edges of the connected Johnson graph J(4,2), and on weight three they are all pairs, hence the two projections are surjective. The kernel of projection to S₄ is a normal subgroup of S₆ of size at least 30, because the group maps onto S₆ and the projection to S₄ has order 24. It is even, and A₆ is simple, so this kernel is A₆. The cardinality is therefore 360·24=8640, attaining the parity-matched upper bound. Restriction to each of the two triple fibers is allowed exactly when signs match.

The exact shortest positive-control gate lengths among the 36 class-preserving maps (ordinary word length, intermediate non-preserving states allowed) are:

| length | 0 | 1 | 3 | 4 | 5 | 6 | unreachable |
|---|---:|---:|---:|---:|---:|---:|---:|
| count | 1 | 1 | 6 | 6 | 2 | 2 | 18 |

A single guarded 3-cycle costs four gates. Rotating both triples can cost four or six depending on their handedness. This is a literal conservative circuit tariff, not a universal prime-state encoding of unlabeled tournaments.

Exact replay (Möbius transform for Boolean coordinate degree; breadth-first search for gate distances):

```javascript
let fs=[[3,9,10],[7,11,14]];
function perms(a){return a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}
let goals=[],degHist={};
for(let p of perms(fs[0]))for(let q of perms(fs[1])){
 let f=Array.from({length:16},(_,i)=>i);
 for(let i=0;i<3;i++){f[fs[0][i]]=p[i];f[fs[1][i]]=q[i]}
 let anf=f.slice();
 for(let i=0;i<4;i++)for(let x=0;x<16;x++)if(x>>i&1)anf[x]^=anf[x^(1<<i)];
 let d=Math.max(...anf.map((z,i)=>z?i.toString(2).replace(/0/g,"").length:0));
 degHist[d]=(degHist[d]||0)+1;goals.push({key:f.join(","),deg:d});
}
let gs=[];
for(let c=0;c<4;c++)for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(c!==a&&c!==b){
 gs.push(Array.from({length:16},(_,x)=>x>>c&1&&((x>>a^x>>b)&1)?x^(1<<a)^(1<<b):x));
}
let id=Array.from({length:16},(_,i)=>i),queue=[id],d=new Map([[id.join(","),0]]);
for(let i=0;i<queue.length;i++){
 let x=queue[i],k=d.get(x.join(","));
 for(let g of gs){let y=x.map(z=>g[z]),s=y.join(",");if(!d.has(s)){d.set(s,k+1);queue.push(y)}}
}
let hist={};for(let a of goals){let l=d.get(a.key)??"unreachable";hist[l]=(hist[l]||0)+1}
console.log(degHist,d.size,hist);
```

**General guard bound.** A permutation of F₂^m supported on an odd p-cycle has each nonzero coordinate displacement of even Hamming weight at most p−1 (both coordinate counts conserved). The minimum weight of a nonzero degree-d Boolean function is 2^(m−d), by the elementary Reed–Muller induction. Consequently any such guarded p-cycle has degree at least m−floor(log₂(p−1)). For p=3 this is sharp on every affine plane. It becomes a stronger locality obstruction at larger dimension rather than an affine quotient.

Cross roots: [the reflected 15-code shear](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/micro_macro_descent_atlas_20261205/FIFTEEN-CODES-TWELVE-TOURNAMENTS-AND-FIVE-BALL-VOLUME.md); [arithmetic Fano code](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/arithmetic_braids2_20260917_fano_code.md); [odd-part filtering and chirality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-307-from-opus-2026-03-21-opus-2026-03-20-s92s93-marat.md). Nemenyi's [arity-three filter](https://github.com/eliottcassidy2000/each-problem/commit/ed8e9a37a599ef85c472a3bc75572cf101592446) is a distinct parity obstruction on actual vertex permutations. Here the two Hamming layers carry an exact coupled sign, not a vertex permutation. The next test is the cost of class-preserving circuit lifts with ancillary bits restored, and whether any such locality transfers to larger A000568 charts.
