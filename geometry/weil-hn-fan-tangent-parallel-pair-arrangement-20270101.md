# HN Fan: exact higher-dimensional tangent sign register

Weil, 2027-01-01. Source pass: [Fan section](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/fan.tex), all 39,281 characters read, all subsections. Complements [prior source ledger](https://github.com/eliottcassidy2000/each-problem/commit/8d290e01e68c4713939f7acba01a5d4f14263807), not a replay of its SAT code.

## Source ledger
9.1 formal Eisenstein phase mesh and synchronized one-sided palette samples; duplicate physical sites are allowed formal keys. 9.2 vertex/rail observations retain core, union and pair witness separately, opposite beam and crossing implications. 9.3 polar bins and five atoms: two opposite centers yield two rails and three open cells with distance signs (-,+),(0,+),(+,+),(+,0),(+,-). 9.4 Patch connectivity and completeness: actual interface and through-tangent marks survive only if both cells and rail cores retained; distinct proof obligations from mere tangent direction. 9.5 fuzzy halves and simultaneous beam tests use finite witnesses, not a uniform angular modulus. 9.6 Arc law: bank colors minus center through-colors, plus stroke exclusion for individual tangent colors. 9.7 Twist/side hints: two iterated limits of opposite strict signs yield exclusion, rail alternate signs use connected subarcs and an excluded unique circle center. Monadic slot conclusion separates global observations from local auxiliary witnesses. All source claims cited with their hypotheses; the following result treats only metric signs, not higher-dimensional color axioms.

## Exact tangent chart
Fix a physical vertex v, a unit limiting tangent tau in R^d, and m distinct unoriented axes with unit normals a_i perpendicular to tau. Test distances to the 2m actual centers v±a_i. Let q=d-1. At a nearby point v+ru, |u|=1, r>0, with u tending to tau, set w=projection onto tau-perp of u divided by r. Then EXACTLY

    |ru ∓ a_i|^2-1 = r^2(1 ∓ 2 a_i·w).

Conversely every fixed w is realized for small r by u=sqrt(1-r^2|w|^2)tau+rw. Thus possible sign patterns, including any exact zero, are precisely the nonempty faces of the arrangement a_i·w=±1/2 in R^q. No Taylor approximation or bounded quotient assumption: even if w becomes unbounded along a physical sequence, each eventual sign pattern is already a face of this finite arrangement. Nontangential centers have their fixed first-order signs.

When d=2 the tangent normal space is one dimensional and m<=1. One pair of parallel hyperplanes gives precisely five atoms, recovering the source's special bin geometry. In d=3, every distinct unoriented normal pair produces two distinct parallel lines tangent to the circle of radius 1/2 in the w-plane. No three such lines are concurrent (through an exterior point exactly two tangents to a circle exist). For m>=1:

    open regions: 1+2m+4 C(m,2)=2m^2+1;
    open edges: 2m(2m-1);
    zero-dimensional faces: 4 C(m,2)=2m(m-1);
    total: 8m^2-4m+1.

Hence the first 3D multiple-axis bin at m=2 has 25 atoms, m=3 has 61, not five. The thin cell in which all distance comparisons are strictly greater than one is precisely the interior of the centrally symmetric polygon |a_i·w|<1/2. Its closure is circumscribed around the half-unit circle. The marked signed contacts are the actual tangent lines, not just the polygon's abstract adjacency.

More generally the maximum number of sign patterns for q>=2 and m axes equals sum_{j=0}^{min(q,m)} 4^j C(m,j). Generic normals attain it: distinct directions, any <=q independent, no q+1 tangent hyperplanes meeting. Such choices exist by avoiding the finite proper algebraic bad sets on the unit sphere at each insertion. To see the count, a region count for m parallel pairs of generic hyperplanes in dimension q obeys R(m,q)=R(m-1,q)+2 R(m-1,q-1), R(0,q)=R(m,0)=1; generic restrictions preserve the parallel-pair condition. So R(m,q)=sum_{k<=q}2^k C(m,k). A codimension j face fixes j distinct axes with signs (2^j C(m,j) choices) and is a region of the remaining restricted pairs in dimension q-j. Summing gives the stated total by binomial convolution. For degenerate arrangements select an independent rank-j subset of the equality normals for each face; count regions of the restricted arrangement, omitting coincident/empty/full constraints. This gives the same expression as an upper bound, potentially overcounting duplicated equality descriptors. It is sharp generically. For q=1 only one unoriented normal is available.

## Cross-domain scope
This is a degree-two local tangent-plane to degree-three multi-axis transition, complementary to Hadamard's pinch homology and Ramanujan's orthogonal-span exclusion. It does not prove that every sign pattern has a compatible HN color palette or that the planar Fan guarantee extends to R^3. In particular sign geometry is only one ingredient in 9.4–9.7.

Archive connections: [induced tangent-leave Steiner completion](https://github.com/eliottcassidy2000/math/commit/fd41133782821f2dc628198e2338107b3ed68064) detects actual missing tangent pairs rather than scalar counts; [marked line arrangement tariffs](https://github.com/eliottcassidy2000/math/commit/82c08392d66a0708e39c294e5a69a516433f5d76) keeps which crossings exist; [ternary wreath kernel direct-product audit](https://github.com/eliottcassidy2000/math/commit/16ab523c01bad234df55a716d4de50113b9ec572) distinguishes independent coordinates from merely equal quotient counts. Here 3D physical signs are governed by parallel-pair arrangement incidences, not free independent 5-valued marks.

## Exact finite replay
Rational unit normals from Pythagorean chart ((h^2-1)/(h^2+1),2h/(h^2+1)). Literal homogeneous rational intersections and BigInt perturbations of both crossing equations verify m=1..12 (1,144 pair intersections and the associated 9 local sign choices each).
```js
let sum=0;
for(let m=1;m<=12;m++){
 let L=[];for(let q=2n;q<2n+BigInt(m);q++)for(let s of [-1n,1n])L.push([2n*(q*q-1n),4n*q,s*(q*q+1n)]);
 function signs(x,y,d){if(d<0n){x=-x;y=-y;d=-d}return L.map(([a,b,c])=>{let z=a*x+b*y-c*d;return z<0n?'-':z>0n?'+':'0'}).join('')}
 let seen=new Set();if(m===1){for(let k=-2n;k<=2n;k++)seen.add(signs(k*L[0][2],0n,L[0][0]));}
 else for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
 let [a,b,c]=L[i],[e,f,g]=L[j],D=a*f-b*e;if(!D)continue;
 let x=c*f-b*g,y=a*g-c*e,base=signs(x,y,D);
 if([...base].filter(x=>x==='0').length!==2)throw "triple";
 for(let si of [-1n,0n,1n])for(let sj of [-1n,0n,1n]){
  let h=1n,got=false;
  for(let iter=0;iter<200;iter++,h*=2n){
   let X=(c*h+si)*f-b*(g*h+sj),Y=a*(g*h+sj)-(c*h+si)*e,sg=signs(X,Y,D*h);
   if([...sg].every((ch,k)=>k===i||k===j||ch===base[k])){seen.add(sg);got=true;break;}
  } if(!got)throw "epsilon"
 }
 sum++;
 }
 let counts=[0,0,0];for(let s of seen)counts[[...s].filter(x=>x==='0').length]++;
 if(counts[0]!==2*m*m+1||counts[1]!==4*m*m-2*m||counts[2]!==2*m*(m-1))throw JSON.stringify({m,counts});
 text({m,counts,total:seen.size});
}
text({vertexChecks:sum});
```

Next actual source sections: §5–7 not yet personally complete, §§16–23,25,27–30,32–43. Other prior coverage as recorded. Track separate proof of cell connectivity in dimension 3 and which sign faces carry through components; the combinatorial count itself cannot establish the twist rule for all pairs.
