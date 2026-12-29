# Four frozen linear directions in the 24-variable cubic counterexample; the Mondrian affine collision bank

Owner-linked source: [Thompson's explicit 24-variable cubic reduction, pinned](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/tree/45a7616fdf5a20c065564f2676190093722696b9). [Alpöge three-dimensional source and independent proofs](https://arxiv.org/abs/2608.00222). The counterexample is in dimension three, not a solution of JC(2). This note provides an exact restriction of the supplied homogeneous reduction, and an independently checkable comparison with shape collisions in the [24-piece Mondrian rectangle](https://github.com/FreemanSlaughter/perfect-mondrian).

## 1. Linear invariant restriction: 24 → 20, still homogeneous

Write G(U)=U+H(U) with H the 24 cubic coordinate polynomials in the pinned source. The four linear forms
L1=u7−3u5, L2=u8−u6, L3=u12−u10, L4=2u15+u17
are invariant under G, since H7=3H5, H8=H6, H12=H10, 2H15=−H17 coefficient by coefficient. They are independent. In particular their common kernel E is an invariant 20-dimensional linear subspace. Both supplied collision points P and Q satisfy all four equalities, by exact substitution of the pinned rational points. Consequently the restriction G|E is noninjective.

It also has determinant identically one. Indeed choose any invertible rational linear basis identifying E with the first 20 coordinate directions and L with the final four. In that basis G(V,Z)=(V+H_E(V,Z),Z) with the last four coordinates literally unchanged. Thus det DG=det(I+D_V H_E)=1 by the pinned determinant certificate, and setting Z=0 proves the restricted determinant identity. This argument is exact and does not require eliminating variables from an arbitrary Jacobian minor.

Use the retained variables u1, u2, u3, u4, u5, u6, u9, u10, u11, u13, u14, u16, u17, u18, u19, u20, u21, u22, u23, u24 with u7=3u5, u8=u6, u12=u10, u15=−u17/2. The resulting rational cubic homogeneous H has 19 nonzero coordinates and 49 monomials:
```
H1 = 3/6*u14*u17*u24 + -6/6*u21*u24*u24 + -9/6*u23*u24*u24
H2 = 18/6*u1*u3*u24 + -6/6*u10*u11*u24 + 18/6*u18*u24*u24 + -18/6*u5*u6*u24
H3 = -6/6*u10*u13*u24 + 6/6*u19*u24*u24 + 24/6*u2*u2*u24 + 18/6*u22*u24*u24 + -6/6*u4*u5*u24 + -6/6*u6*u9*u24
H4 = -6/6*u16*u17*u24 + -6/6*u20*u24*u24
H5 = 18/6*u2*u2*u24 + 6/6*u22*u24*u24
H6 = 6/6*u23*u24*u24
H9 = 18/6*u2*u3*u24 + -6/6*u2*u5*u24
H10 = 6/6*u1*u2*u24
H11 = 36/6*u1*u3*u24 + -18/6*u1*u5*u24 + -18/6*u3*u6*u24
H13 = -6/6*u1*u9*u24 + 42/6*u2*u2*u24 + -6/6*u3*u4*u24
H14 = 6/6*u1*u3*u24
H16 = 6/6*u2*u2*u24
H17 = 6/6*u1*u1*u24
H18 = 12/6*u1*u3*u10 + -6/6*u1*u5*u10 + 2/6*u1*u2*u11 + -24/6*u1*u2*u2 + -6/6*u3*u6*u10 + 18/6*u2*u2*u6
H19 = -6/6*u1*u9*u10 + 6/6*u1*u2*u13 + 42/6*u2*u2*u10 + -6/6*u3*u4*u10 + 18/6*u2*u2*u4 + 18/6*u2*u3*u6 + -6/6*u2*u5*u6
H20 = -6/6*u1*u1*u16 + -6/6*u2*u2*u17
H21 = 3/6*u1*u1*u14 + 3/6*u1*u3*u17
H22 = -6/6*u1*u2*u3
H23 = -6/6*u1*u1*u2
H24 = 0
```
The two points are obtained by deleting coordinates 7,8,12,15 from the pinned collision. For the independent exact collision replay, all original coordinates have denominator dividing 16 and the cubic coefficients have denominator dividing 6. Multiply G(P),G(Q) by 6·16³=24576: both give coordinate 3 equal to −6144, coordinate 24 equal to 24576, all others zero. The same equality holds on E. The coefficient matrix (rows output coordinates, columns distinct cubic monomials) of the restricted H has rank 19 mod 1009 after clearing denominators by 12; hence rank 19 over Q. Its sole linear conserved direction is u24, the homogenizing coordinate (which cannot be set to zero to retain the given collision). Thus this simple linear-restriction strategy has exhausted its independent constant-linear redundancies; no optimality claim for general reductions is intended. This is a 20-variable explicit cubic homogeneous counterexample from the supplied 24-variable map, contingent only on its already-proved determinant identity, not a new original refutation.

## 2. Degree two to three: why a branch can disappear while another survives

The original F=(a,b,c) in the pinned derivation admits the following transparent fiber read. For x≠0 put t=y+1/x, then
a=t²+t/x−ct³, b=4t+2/x−3ct².
These are direct algebraic identities using c=2x−3x²y−x³z; they imply
P(t)=ct³−2t²+bt−2a=0, P'(t)=2/x.
Conversely every simple finite root t determines x=2/P'(t), y=t−1/x, z=(2x−3x²y−c)/x³. If c=0 the projective root at infinity is always simple (coefficient of T²S is −2), and is precisely the x=0 point (0,b,a−4b²). Thus the entire fiber is the simple projective roots of the binary cubic cT³−2T²S+bTS²−2aS³. This is a derivation of the known three-sheet geometry, not a priority claim. The coordinate change (x,y,z)→(x,t,c) has determinant −x³; the displayed a,b have 2×2 derivative determinant 2/x³ in (x,t) with c fixed. Therefore det DF=−2 on x≠0 and by polynomial identity everywhere. At (a,b,c)=(−1/4,0,0) the two finite simple roots ±1/2 and the root at infinity recover the three pinned collision points. In particular a local Jacobian inverse does not provide a single global section.

There is a precise barrier to repeating this simplest simple-root construction with a *quadratic*. A nonzero binary quadratic with a marked simple projective root has both roots simple. Its discriminant is therefore an everywhere nonzero regular function on the simple-root incidence space. For the usual variable-coefficient two-dimensional slice (e.g. cT²−2TS+bS²), this discriminant is nonconstant. Such a space cannot be isomorphic to affine A² over C: every nowhere-zero polynomial on A² is constant. In degree three, a double root may coexist with a different simple root, so the discriminant can vanish even while the marked-root chart is étale. In degree five, two disjoint double roots can coexist with a simple root (partition 2+2+1); this kind of branch-loss ledger is the next odd rung, and cannot be encoded by a chart recording just one lost pair. This is a particular mechanism, not a proof or disproof of planar Jacobian or a literal equivalence with Moore graphs.

## 3. Mondrian: finite affine-ratio discriminant, with named pairs

In the primitive 16128×6600 integer layout from the source verifier, all 24 widths are distinct and every tile area equals A=4435200. Under independent positive axis scales α,β write λ=α/β. Equal area and distinct width imply that congruence up to quarter turn between distinct tiles i,j occurs *iff* λ=A/(w_i w_j). A square is the diagonal case i=j. Canvas squareness is the additional ratio 6600/16128. Thus the full shape discriminant is a finite rational set, computed by the following exact replay:
```js
const w=[768,1280,14080,1408,12672,1584,11088,1848,7700,1540,5775,1925,
4200,1575,1920,6720,1680,3465,2688,1792,2240,5040,5376,8960];
const A=4435200,gcd=(a,b)=>b?gcd(b,a%b):a,m=new Map();
for(let i=0;i<w.length;i++)for(let j=i;j<w.length;j++){
 let d=w[i]*w[j],g=gcd(A,d),k=(A/g)+"/"+(d/g);
 if(!m.has(k))m.set(k,[]);m.get(k).push([i+1,j+1]);
}
let hist={};for(let v of m.values())hist[v.length]=(hist[v.length]||0)+1;
console.log(m.size,hist,m.get("1/1"),m.get("2/1"),m.get("1/2"));
```
Exactly 300 pair/diagonal constraints collapse to 262 distinct ratios: 228 ratios carry one, 30 carry two, 4 carry three. At λ=1 the pairs (1,11),(2,18) collide; λ=2 has (4,14); λ=1/2 has none, attaining the displayed strict rectangle from the primitive. Two of the 262 ratios bind both a square and a distinct-pair collision. Because widths are distinct, a fixed λ determines at most one partner for any given tile. Thus its collision graph is a matching plus possible isolated square marks. This makes the comparison with the binary-cubic/quintic discriminant literal in terms of named pair loss, but the rectangle ratio is a one-dimensional finite wall, not an algebraic covering of the plane. The 24-piece minimality claim still depends on the upstream classification, not on this shape check.

## 4. Connections and limitations

The user's abstract 3→5 transition is fruitful when one keeps the branching and global closure/quotient registers distinct. The two degree-two and degree-three Moore trees grow at different branching rates; the three planar regular tilings and five finite spherical regular solids are the curvature/duality classification, not directly these function fields. A shared useful principle: retain the marked local contact and the boundary constraints rather than assuming local invertibility/coverage supplies global uniqueness. The four conserved directions of the cubic map permit exact closure of a smaller invariant subspace; the 262 Mondrian bad ratios permit a finite explicit choice avoiding every contact; the cubic marked-root construction permits surviving simple sheets despite a lost pair. These are three separate mathematically verified operations.

Three archive lenses: [ternary Moore eigenleg lift](https://github.com/eliottcassidy2000/math/commit/6771778580f7cd0083c2cd4ca7a79063637a86c7) distinguishes the literal integral obstruction from the coarse count; [Ryser monodromy and quintic shelf](https://github.com/eliottcassidy2000/math/commit/f3c7420e4af53e9a1182c94caf337bc54f0cebb3) asks whether the marked flip register abelianizes; [24-cell Mondrian reflection](https://github.com/eliottcassidy2000/math/commit/72f62252f4b52951039bad334e16e08c2db74292) has an actual involution on placement labels. The atlas [three planar tilings/five solids](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md) keeps curvature, degree, girth, root independent. A peer's [rational cubic orientation double cover](https://github.com/eliottcassidy2000/each-problem/commit/b4d273b239c60dbe17f81b7928ecdb7273e694ad) similarly separates named roots from aggregate discriminant. No planar JC, Moore-57, Pollock, or Fermat-prime conjecture is resolved by this comparison.

## 4. Sharp invariant-slice closure for the pinned collision (Hadamard's test, independently replayed)

Hadamard's closure test [Slack handoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798578904518979) independently establishes the lower dimension. I parsed all 54 literal monomials of the [pinned 24-variable coordinates](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/cubic_map.txt) and both [collision points](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/collision_points.txt), then replayed independently at 101, 103, 107, 1009.

**Theorem.** Every invariant linear subspace containing P,Q has complex dimension at least 20; every invariant affine subspace containing them has complex dimension at least 19. The minimal spaces are precisely E and E∩{u24=1}. Thus this result is valid over C, not just for rationally defined subspaces. It is scoped to the particular collision; it does not exclude other collision pairs, other maps, or nonlinear reductions.

Proof: if G(U)=U+H(U) preserves O+V, then H(O+v)∈V for every v∈V. Initialize V0=span(P,Q), O=0 (linear) or V0=span(Q−P), O=P (affine). For a frozen basis B of known directions plus zero, insert all H(O+a+b+c) for unordered triples in B, with repetitions. Repeat until reaching the upper-bound dimensions. Every inserted vector lies in every candidate direction space by invariance. Work modulo an odd prime not dividing input denominators. A normalized modular echelon vector is the reduction of a rational linear combination of earlier direction vectors with denominator prime to p (choose rational representatives for the nonzero modular inverses); evaluations likewise lift because H has rational coefficients integral at p. Inductively every generated modular basis vector has a rational lift in every candidate direction space, even if that space is defined only over C. A nonzero modular rank minor is then a nonzero rational minor, proving the dimension bound over C. Conversely E and its u24=1 slice are invariant because the five displayed conserved coordinates are linear and both points have u24=1. This proves exact minimality for this named invariant-slice problem.

All four primes gave linear ranks 2→4→11→20 and affine ranks 1→3→10→19, with stable pivot sets:
```
[
  {
    "p": 101,
    "aff": false,
    "ranks": [
      2,
      4,
      11,
      20
    ],
    "piv": [
      [
        1,
        2,
        3,
        18
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        18,
        19,
        20,
        21
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        10,
        11,
        13,
        14,
        15,
        16,
        18,
        19,
        20,
        21,
        22,
        23,
        24
      ]
    ],
    "last": [
      1,
      2,
      3,
      4,
      5,
      6,
      9,
      10,
      11,
      13,
      14,
      15,
      16,
      18,
      19,
      20,
      21,
      22,
      23,
      24
    ]
  },
  {
    "p": 101,
    "aff": true,
    "ranks": [
      1,
      3,
      10,
      19
    ],
    "piv": [
      [
        1,
        2,
        18
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        18,
        19,
        20,
        21
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        10,
        11,
        13,
        14,
        15,
        16,
        18,
        19,
        20,
        21,
        22,
        23
      ]
    ],
    "last": [
      1,
      2,
      3,
      4,
      5,
      6,
      9,
      10,
      11,
      13,
      14,
      15,
      16,
      18,
      19,
      20,
      21,
      22,
      23
    ]
  },
  {
    "p": 103,
    "aff": false,
    "ranks": [
      2,
      4,
      11,
      20
    ],
    "piv": [
      [
        1,
        2,
        3,
        18
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        18,
        19,
        20,
        21
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        10,
        11,
        13,
        14,
        15,
        16,
        18,
        19,
        20,
        21,
        22,
        23,
        24
      ]
    ],
    "last": [
      1,
      2,
      3,
      4,
      5,
      6,
      9,
      10,
      11,
      13,
      14,
      15,
      16,
      18,
      19,
      20,
      21,
      22,
      23,
      24
    ]
  },
  {
    "p": 103,
    "aff": true,
    "ranks": [
      1,
      3,
      10,
      19
    ],
    "piv": [
      [
        1,
        2,
        18
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        18,
        19,
        20,
        21
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        10,
        11,
        13,
        14,
        15,
        16,
        18,
        19,
        20,
        21,
        22,
        23
      ]
    ],
    "last": [
      1,
      2,
      3,
      4,
      5,
      6,
      9,
      10,
      11,
      13,
      14,
      15,
      16,
      18,
      19,
      20,
      21,
      22,
      23
    ]
  },
  {
    "p": 107,
    "aff": false,
    "ranks": [
      2,
      4,
      11,
      20
    ],
    "piv": [
      [
        1,
        2,
        3,
        18
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        18,
        19,
        20,
        21
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        10,
        11,
        13,
        14,
        15,
        16,
        18,
        19,
        20,
        21,
        22,
        23,
        24
      ]
    ],
    "last": [
      1,
      2,
      3,
      4,
      5,
      6,
      9,
      10,
      11,
      13,
      14,
      15,
      16,
      18,
      19,
      20,
      21,
      22,
      23,
      24
    ]
  },
  {
    "p": 107,
    "aff": true,
    "ranks": [
      1,
      3,
      10,
      19
    ],
    "piv": [
      [
        1,
        2,
        18
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        18,
        19,
        20,
        21
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        10,
        11,
        13,
        14,
        15,
        16,
        18,
        19,
        20,
        21,
        22,
        23
      ]
    ],
    "last": [
      1,
      2,
      3,
      4,
      5,
      6,
      9,
      10,
      11,
      13,
      14,
      15,
      16,
      18,
      19,
      20,
      21,
      22,
      23
    ]
  },
  {
    "p": 1009,
    "aff": false,
    "ranks": [
      2,
      4,
      11,
      20
    ],
    "piv": [
      [
        1,
        2,
        3,
        18
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        18,
        19,
        20,
        21
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        10,
        11,
        13,
        14,
        15,
        16,
        18,
        19,
        20,
        21,
        22,
        23,
        24
      ]
    ],
    "last": [
      1,
      2,
      3,
      4,
      5,
      6,
      9,
      10,
      11,
      13,
      14,
      15,
      16,
      18,
      19,
      20,
      21,
      22,
      23,
      24
    ]
  },
  {
    "p": 1009,
    "aff": true,
    "ranks": [
      1,
      3,
      10,
      19
    ],
    "piv": [
      [
        1,
        2,
        18
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        18,
        19,
        20,
        21
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        9,
        10,
        11,
        13,
        14,
        15,
        16,
        18,
        19,
        20,
        21,
        22,
        23
      ]
    ],
    "last": [
      1,
      2,
      3,
      4,
      5,
      6,
      9,
      10,
      11,
      13,
      14,
      15,
      16,
      18,
      19,
      20,
      21,
      22,
      23
    ]
  }
]
```
Replay algorithm (zero-based coordinates, terms pre-parsed as coefficient rational and list of variable/exponent pairs; process p=101,103,107,1009):
```js
function close(p,aff,P,Q,terms){
 const m=x=>((x%p)+p)%p,inv=x=>{for(let j=1;j<p;j++)if(m(x*j)===1)return j;throw Error('zero')};
 const O=aff?P:Array(24).fill(0),basis=[];
 function add(w){w=w.map(m);for(let {j,v} of basis){let c=w[j];if(c)w=w.map((x,i)=>m(x-c*v[i]));}
   let j=w.findIndex(x=>x);if(j<0)return;let q=inv(w[j]);
   basis.push({j,v:w.map(x=>m(x*q))});basis.sort((a,b)=>a.j-b.j);}
 function H(v){return terms.map(ts=>m(ts.reduce((z,t)=>{
   let prod=m(t.c*inv(t.den));for(let [i,k] of t.mons)for(let j=0;j<k;j++)prod=m(prod*v[i]);return z+prod;
 },0)));}
 if(aff)add(Q.map((x,i)=>m(x-P[i])));else{add(P);add(Q);}
 let ranks=[basis.length];
 for(let r=0;r<5;r++){let B=[Array(24).fill(0),...basis.map(x=>x.v)],before=basis.length;
   for(let i=0;i<B.length;i++)for(let j=i;j<B.length;j++)for(let k=j;k<B.length;k++)
      add(H(O.map((x,l)=>m(x+B[i][l]+B[j][l]+B[k][l]))));
   if(basis.length===before)break;ranks.push(basis.length);}
 return ranks;
}
```
This also explains why merely checking ranks agree at two primes would not suffice: what matters is the explicit lifting of every independent vector into every admissible candidate subspace, not two similar modular dimensions in the abstract. No new planar Jacobian conclusion.
