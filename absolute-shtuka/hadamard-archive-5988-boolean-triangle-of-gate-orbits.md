# The full three-orbit gate geometry of the 10:6 signing coincidence (S5988)

Pinned source: [prime quartet and aliquot circuit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_prime_quartet_aliquot_circuit_20261209/README.md), especially the single-prime radix classification and §5 two-Toffoli sign calibration. Adjacent [S5987](https://github.com/eliottcassidy2000/each-problem/commit/088c5914229678154916c159643444435f6aaa56) preserves the independent phase register; [eight-case Moore/Jacobian/Collatz bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/eight_case_moore_jacobian_collatz_20261209/README.md) separates literal geometric obstructions from analogy.

**Theorem 1.** The least-positive-representative read of the mod-4 character on units modulo an even radix B is a group character exactly when 4|B or B=2,6,10. This extends the source's 2p prime-only classification to all even radices.

For B=2m with m odd, m=1,3,5 are direct; B=6 the read is trivial, B=10 it is the mod-5 Legendre character. If m=3 mod4 and m≥7, take the unit a=m−2. Its square has least residue m+4, whose character is −1, whereas chi(a)²=1. If m=1 mod4 and m≥9, take a=m−2,b=m−4; both are units, whose characters multiply to −1. Their product has least residue m+8, of character +1. This exhausts m. For 4|B reduction mod4 itself is a group map. Thus decimal and senary are exceptional non-multiple-of-four rails, and 2 is the degenerate one-site rail. Checked every even B≤2000. No assertion about an odd radix with an oddpart read.

## All weight-ten Boolean functions, not merely F and Q

**Theorem 2.** Up to invertible affine coordinate change on F2^4, the 8,008 Boolean functions of weight ten form precisely three classes. The distance to the nonsingular weight-ten quadratic class, allowing free affine maps and charging one for each Toffoli, is respectively 0,1,2:

| geometry of the six-point zero set | class size | Boolean degree | nonzero translation periods | nonlinear gate distance |
|---|---:|---:|---:|---:|
| affine span 4, unique affine dependence of size 6 | 448 | 2 | 0 | 0 |
| affine span 4, unique affine dependence of size 4 | 6720 | 3 | 0 | 1 |
| affine span 3, two omitted points in a 3-flat | 840 | 3 | 1 | 2 |

In the source the tournament parity deck Q(x)=sum x_i+sum x_ix_j is the first class, the signed aliquot gate F=a OR ((1−b)c) is the last. Thus the shared 10:6 count actually sits in a universal three-class geometry. As in the degree-two to degree-three Moore/Platonic theme, the threshold is a change of geometric incidence, not simply a scalar count.

### Proof of the classification (no exhaustive search needed)

Let Z be the zero set. Its affine span has dimension at least three. If three, it is a 3-flat missing precisely two points. Affine maps act transitively on the choice of a flat and an unordered pair in it. There are 2(2^4−1)=30 affine hyperplanes and binom(8,2)=28 pairs, hence 840 masks. Translation by the difference of the two omitted points is a period. No other nonzero translation fixes the two-point complement in the affine hull; translations outside the hull cannot fix Z.

If span is four, the 5×6 matrix of columns (1,z) has a one-dimensional kernel. Its unique nonzero vector is an even-cardinality relation; weight two is impossible for distinct points, so weights four and six are the only possibilities. The relation type determines the affine class: discard one participating point, the other five form an affine basis; the omitted point is the affine sum of the other participating points. Every permutation preserving the relation extends to a unique affine automorphism. The automorphism orders are respectively 4!2!=48 and 6!=720. Divide |AGL(4,2)|=16·15·14·12·8=322560 by these to obtain 6720 and 448. For both span-four classes a translation period is impossible: any nontrivial translation would make Z a union of three parallel pairs, so its span has dimension at most three.

Q's zeros in low-first bit order are {0,7,11,13,14,15}, where the XOR of all six vanishes and the span is full. Its polar bilinear form has all off-diagonal entries one and zero diagonal, hence is nonsingular. It represents the 448 orbit. A weight-ten quadratic cannot have a singular polar form: for an alternating form of rank r on four variables, the absolute nonzero Walsh sum at zero is 2^(4−r/2); weight ten means absolute sum 4, forcing r=4. This follows by squaring the Walsh sum and summing over translations; the radical contributes either all or zero. Nonsingular quadratics of weight ten are affine equivalent (choose a symplectic basis and absorb the linear part by translation, with the sign fixing the constant). Finally parity of the truth table rules out degree four for every weight-ten function (the top coefficient is sum of all values mod2). The remaining two classes therefore have degree three.

### Analytic one-gate obstruction in every even dimension

Let Q have nonsingular polar form B. A general Toffoli, up to invertible affine coordinates, is G(x)=x+v l1(x)l2(x), where v nonzero, l1,l2 affine with independent linear parts and both linear parts vanish on v. Q(G(x))=Q(x)+l1 l2 (B(x,v)+Q(v)+Q(0)). If degree is three, its top part is the product of three independent linear forms L1,L2,B(·,v). For a translation w to be a period, the quadratic part of its derivative must vanish. In the basis starting with these three forms this implies L1(w)=L2(w)=B(w,v)=0. But then the derivative of the gate correction vanishes identically; the remaining derivative B(x,w)+constant of Q is nonconstant for every nonzero w. Contradiction. Thus **a cubic obtained from a nonsingular quadratic by one Toffoli cannot have ANY nonzero translation period**, in any even dimension. Free affine maps preserve existence of a period.

Apply this to the source F, invariant under the fourth bit. The archived two-gate upper bound can now be paired with a conceptual lower bound instead of the 1,260 test descriptions. Explicitly calibrate using mask columns 1,4,6,13 and offset 8, then d←d+ac, a←a+bd (updated d); F=Q on all inputs. This was independently replayed on all 16 inputs. Hence the 840 orbit has distance exactly two. The 6720 orbit has distance one: apply x0←x0+x1 x2 to Q's zeros, obtaining {0,6,11,13,14,15}, which has a four-point relation since 0 XOR 6 XOR 11 XOR 13=0. It has full span by the period obstruction (or direct rank). This proves all distances. The possible class transitions are 0↔1↔2, with self transitions at each class but none 0↔2 (the latter observation also checked by the replay).

## Exact finite replay

```js
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const maps=[];for(let i=0;i<4;i++){maps.push(Array.from({length:16},(_,x)=>x^(1<<i)));for(let j=0;j<4;j++)if(i!==j)maps.push(Array.from({length:16},(_,x)=>x^(((x>>j)&1)<<i)));}
const gate=Array.from({length:16},(_,x)=>x^((((x>>1)&1)*((x>>2)&1))<<0));
const act=(m,p)=>{let b=0;for(let i=0;i<16;i++)if(m>>i&1)b|=1<<p[i];return b};
let Q=0;for(let x=0;x<16;x++)if([1,2].includes(pc(x)))Q|=1<<x;
const orb=new Int16Array(65536).fill(-1),orbs=[];
for(let x=0;x<65536;x++)if(pc(x)===10&&orb[x]<0){let id=orbs.length,pts=[x];orb[x]=id;for(let i=0;i<pts.length;i++)for(const p of maps){let t=act(pts[i],p);if(orb[t]<0){orb[t]=id;pts.push(t)}}orbs.push(pts);}
const adj=orbs.map(o=>[...new Set(o.map(m=>orb[act(m,gate)]))]);const dist=new Array(orbs.length).fill(-1),queue=[orb[Q]];dist[orb[Q]]=0;for(let i=0;i<queue.length;i++)for(let j of adj[queue[i]])if(dist[j]<0){dist[j]=dist[queue[i]]+1;queue.push(j)}
console.log(orbs.map((o,i)=>[o.length,dist[i],adj[i]]));
// [[840,2,[0,1]],[6720,1,[1,2,0]],[448,0,[1,2]]]
```

## Transfer

This count sees the six negative signs as a *named* six-point subset of the 16-deck binary space. The first affine dependence is exactly a rectangle versus a six-term circuit; this connects the four-clock winding primitive/decomposable distinction, Ferrers staircase common height versus shared interval, and prior rule-30 third-order disambiguation. In contrast to the 10 merged tournament metagraph nodes, the 10 positive entries correspond to one truth table support. The 448/6720/840 split is proved for all weight-ten supports, not for a conjectural mapping from every actual tournament. Recent peer wall probes separating equal crossing costs and Kaczynski's positive joint modulo-9 tournament address are analogous named geometry: affine rank/period here reads the minimum nonlinear repair, rather than simply counting the positive slots. No absolute shtuka or prime-quadruplet theorem follows.
