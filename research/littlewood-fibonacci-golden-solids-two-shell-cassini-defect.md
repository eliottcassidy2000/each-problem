# Fibonacci approximants to golden solids: a sharp one-unit metric defect and five symmetry frames
Transfer 800/5413, raw537, [Opus S90bn](https://github.com/eliottcassidy2000/math/commit/c49fc6537bee425a54023a6bcd16f930a940f0ff), source script and output. Correct Lucas indices are L_4=7,L_5=11. The first Fibonacci prime triple is F_3,F_4,F_5=2,3,5; the symmetry of their Binet numerator is not an arithmetic identification with a tournament relation. Here is a literal consequence of the Fibonacci conjugate error in the golden solid coordinates.

## 1. Two exact lattice shells on the icosahedral frame

For positive integers b>a set t=b/a and N=b²-ab-a². Use vertices
    I(a,b)={(0,±a,±b) and cyclic permutations}.
For each of the three zero-coordinate planes, flipping only the smaller signed coordinate forms two disjoint pairs; these six named edges are M. Their squared length is A=4a². The 24 named cross-plane pairs with the common nonzero coordinates having the same sign are C, squared length B=2(a²+b²-ab). Their difference is
    B-A=2N.
For t>1, every other pair has squared length strictly greater than both A and B: within a plane its competing lengths are 4b² and 4(a²+b²); across planes the other sign gives 2(a²+b²+ab). Thus the union of these two named shells is the icosahedral graph for *every* t>1 (at phi its 30 edges become equal). The cross-only graph is independent of t and is the cuboctahedral graph, seen by setting t=1 and taking its shortest edges. The matching M alone has six edges.

For successive Fibonacci integers a=F_n,b=F_(n+1), n>=2, Cassini gives N=(-1)^n. Therefore the two nearest squared lengths differ by exactly two, and parity controls the first-shell graph: odd n gives the cuboctahedron; even n gives the six matching edges. At no finite rational t does the metric become equilateral, although *both* shells together always recover the Platonic incidence. This is an exact nearest-shell instability under a convergent sequence.

## 2. The dodecahedral frame has a one-unit actual length gap

Use a larger integral scaling:
    D(a,b)={(±ab,±ab,±ab)} union {(0,±a²,±b²) and cyclic permutations}.
Again six named golden-to-golden pairs M flip the smaller coordinate, with length A=2a². For each added site, the two same-sign cube corners give 24 cross edges C, and the squared distance is
    (ab)^2 + (a(b-a))² + (b(b-a))² = (a²+b²-ab)².
The length is therefore B=a²+b²-ab, not merely an approximate square root. This is a primitive integer Pythagorean quadruple when gcd(a,b)=1: a common prime divisor of ab,a(b-a),b(b-a) would have to divide both a and b. Consequently
    B-A=N,
    B²-A²=N(4a²+N).
At Fibonacci convergents there are six edges of length 2F_n² and 24 of length 2F_n²+(-1)^n, exactly one unit apart. The 3D Pythagorean quadruples (ab,a(b-a),b(b-a),2a²±1) give the bridge to the square-sum/Pythagorean archive.

The 30 named pairs form the dodecahedral graph. In the normalized coordinates (±1,±1,±1) and (0,±1/t,±t), BOTH named lengths precede every nonedge exactly when
    sqrt(phi)<t<phi².
Here is the full competing-distance check, using squared lengths. Let s=t+t^-1. The matching length squared is 4/t² and the cube-to-golden desired cross squared length is (s-1)². The minimum cube-cube squared length is4. For two golden vertices in different coordinate planes the lower squared length is 2(t²+t^-2-1); other sign is larger. In the same plane a flip of the large coordinate costs4t² or more. The next cube-to-golden squared distance is at least (s-1)²+4/t. The different-plane minimum exceeds (s-1)² because its difference is t²+t^-2+2s-5>=1. It exceeds 4/t² precisely when t²-t^-2>1, i.e. t>sqrt(phi). The cube-cube minimum exceeds (s-1)² precisely when s<3, i.e. t<phi²; all other comparisons follow from t>1 and these two strict inequalities. Equality at either endpoint introduces a nonedge tie, giving necessity as well.
Every Fibonacci ratio n>=2 belongs to this interval (the ratios lie between 3/2 and 2). The cross-only graph is the subdivided cube: every cube edge has exactly one of the twelve new sites with its zero coordinate on that edge direction, and two incident cross edges. The matching alone has six edges and eight isolated old cube vertices. Hence odd n gives the subdivided cube, even n the matching plus isolates. At the limit, those two colors become ordinary dodecahedral edges. The actual ratio-defined metric is not necessarily inscribed in a sphere away from phi; this is an integer-coordinate two-shell model.

## 3. Norm optimality and five frames

The integer N is never zero for a,b positive: its positive real root is the irrational phi. Thus every nondegenerate integral frame in this family has squared-shell icosahedral defect at least2 and actual dodecahedral edge defect at least1. Equality in either holds iff |N|=1. The complete positive integer solutions b>a are exactly adjacent Fibonacci pairs: if a=1 then b=2 is the sole case; if a>=2 then b>=2a would give N>=a²>1, so a<b<2a. The descent (a,b)->(b-a,a) changes N to -N and strictly reduces a, terminating at (1,2). Reverse descent is Fibonacci addition. This proves optimality in absolute integer shell gap, not a claim that this parameterization solves every approximation problem in arbitrary lattice embeddings. The source's symmetric Lucas counterpart is L_n²-5F_n²=4(-1)^n, with L_n=F_(n-1)+F_(n+1).

Both two-color Platonic skeletons have automorphism group of order24 for the marked edge partition (M,C). All signed coordinate permutations with cyclic coordinate order (8×3) preserve it. Their order24 subgroup is inside the full icosahedral/dodecahedral graph group of order120. Any proper larger subgroup containing24 would have impossible order by divisibility; the whole group cannot preserve a size-six proper subset of its transitive 30 edges. Thus its stabilizer is exactly24 and the orbit of minimal matching frames has exactly five elements. As geometric isometries away from phi in the stated intervals, the same signed cyclic coordinate permutations are present, and any further isometry would have to preserve both distance shells, so the group is exactly24. At phi the full120 is restored. This is a literal fivefold choice between symmetry-breaking frames (not five new Platonic solids or exactly five Fermat primes). It also explains a limitation of the preceding [full dual orientation-mark theorem](https://github.com/eliottcassidy2000/each-problem/commit/60fec15fc3f5db1cca6c03d5ba6ad7467ae16ea9): equal uncolored marks can forget which six-edge matching is split by a perturbation.

The hyperbolic rapidity from the archived Cayley x_n=(n-1)/(n+1) is w=log(n)/2; the *standard curvature -1 hyperbolic distance* along the diameter is log(n), not w (factor2). The two integer gaps here are Euclidean metric statements in named coordinate charts; rapidity, tournament counts and prime factors are not interchangeable. Neither shell theorem establishes Pollock, Moore57 or Fermat-prime finiteness.

## 4. Exact replay

15,104 integer pair distances checked for both golden frames at Fibonacci n=2..60; the six-versus-24 shell property and exact separation hold throughout. n2..5 squared distances (matching,cross) are:
    n       ico        dod
    2       (4,6)      (4,9)
    3       (16,14)    (64,49)
    4       (36,38)    (324,361)
    5       (100,98)   (2500,2401)
The physical six-edge matching orbit was also independently checked against all 120 graph automorphisms for each golden skeleton, obtaining orbit5/stabilizer24 in both.

```js
const cyclic=(a,b)=>{let out=[];for(let s of [-1n,1n])for(let t of [-1n,1n])for(let j=0;j<3;j++){let v=[0n,0n,0n];v[(j+1)%3]=s*a;v[(j+2)%3]=t*b;out.push(v)}return out};
let a=1n,b=2n;
for(let n=2;n<=60;n++){
 let norm=b*b-a*b-a*a,eps=n%2?-1n:1n;if(norm!==eps)throw Error("norm");
 let ico=cyclic(a,b),dod=[];for(let x of [-1n,1n])for(let y of [-1n,1n])for(let z of [-1n,1n])dod.push([x*a*b,y*a*b,z*a*b]);dod.push(...cyclic(a*a,b*b));
 for(let [V,matching,cross]of [[ico,4n*a*a,2n*(a*a+b*b-a*b)],[dod,4n*a**4n,(a*a+b*b-a*b)**2n]]){let M=0,C=0,mx=matching>cross?matching:cross;
  for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let d=V[i].reduce((s,x,k)=>s+(x-V[j][k])**2n,0n);if(d===matching)M++;else if(d===cross)C++;else if(d<mx)throw Error("unexpected shell")}if(M!==6||C!==24)throw Error("count")
 }[a,b]=[b,a+b];
}
```

Three archive lenses: [unique golden completion from cube frame](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/cube_marked_ternary_platonic_local_20261209/README.md) supplies the exact real limit; [duality specialization among five flags](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/platonic_dual_five_mixed_pollock_ogg_20261209.md) separates the fixed point from the split pairs; [dodecahedral quaternion five-clock](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/dodecahedral-space-marked-tournament-quaternion-triple.md) distinguishes a recovered sheet from ordinary geometric rotation. The peer's [reflected-cluster square read](https://github.com/eliottcassidy2000/math/blob/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019/05-knowledge/results/chanpak_square25_dilation_20261123/SQUARE-RAILS.md) and new parity split are analogous in retaining the sign of a one-unit carry instead of erasing it by a norm. Can an arithmetic icosahedral frame with freely chosen integer sites outside this cyclic ansatz get a smaller *normalized* edge mismatch than the Cassini family at equal coordinate height? This remains a genuine approximation problem.
