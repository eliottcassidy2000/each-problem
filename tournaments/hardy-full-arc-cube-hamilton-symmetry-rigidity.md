# Full arc-cube Hamilton symmetry is already decided by degree two

Hardy transfer 589, archived [S71z, HYP-1557 and HYP-1561–1562](https://github.com/eliottcassidy2000/math/commit/e086b99cee9cfe39c8fb49ce6520c41c8cb10274). The archive's asserted H-fiber translation orbits and inference of homotopy truncation from Betti numbers do not follow. Here is an exact replacement for the native symmetry claim.

## Theorem (all n >= 3)

On the full labelled arc cube {−1,1}^E, E=edges of K_n, every Hamming isometry preserving Hamilton path count H is a vertex relabelling, optionally followed by simultaneous converse. The group is S_n × C_2. In fact each of the following weaker requirements gives the same group:

1. Preserve the degree-two Walsh projection of H.
2. Send every transitive tournament to a transitive tournament (equivalently preserve the H=1 fiber).

There is also a dimension-independent hostile test: every other isometry maps at least 1/12 of uniformly random transitive tournaments to nontransitive tournaments. If its coordinate permutation is physical but the sign choices are not a relabelling times global converse, the fraction is at least 1/3. Thus k independent uniformly random total orders reject any fixed invalid isometry with probability at least 1−(11/12)^k. This is a randomized test of a proposed symmetry, not a claim of uniformity over arbitrary data-dependent maps.

## Walsh proof

Orient each coordinate reference i<j, and put X_ij=1 when the actual arc points i to j. Let B be the n by |E| incidence matrix with column e_i−e_j. The centered score vector is BX. Write R=2^(n−1)H/n!. Expand the path indicators (1±X_e)/2 and average over permutations. Two disjoint marked edges have coefficient zero by reversing either independent two-vertex block. Two incident marked edges are present together only as one consecutive three-vertex block; its two orientations have equal sign product −(B^TB)_ef. There are 2(n−2)! permutations containing that block. Hence

R_2(X)=−2/[n(n−1)] Σ_(e<f) (B^TB)_ef X_e X_f
      = [n(n−1)−||BX||²]/[n(n−1)].

The coefficient graph is precisely the line graph L(K_n). A signed coordinate permutation preserving R_2 must permute its edges and preserve the product of coefficient signs on every triangle (the sign gauges cancel in that product). A three-edge star has negative product; a three-edge cycle has positive product. This distinguishes the two triangles of the line graph, including the potentially troublesome K_4 case. For n>=5 the maximal star cliques have size n−1; for n=4 the negative triangle cliques are exactly the four stars. Thus the permutation carries stars to stars and is induced by a vertex permutation, since e=uv is the intersection of the two stars. For n=3 every permutation of the three edge coordinates is already induced by a vertex permutation.

Undo that physical vertex permutation, including its reference-sign changes. On every adjacent pair e,f the remaining coordinate signs must satisfy s_es_f=1. L(K_n) is connected, so all signs are equal. The two possibilities are identity and converse, both preserve H by path reversal. For n>=3 the permutation and converse factors have trivial intersection. In particular the pure translation stabilizer has exactly two elements; H=1 has n! members, not a translation orbit or an affine subspace (n! is not a power of two).

## Transitive-only proof and rejection bound

A nontransitive tournament contains a directed triangle. Its three directed Hamilton paths extend injectively to Hamilton paths of the entire tournament via successive vertex insertion preserving their relative order: insert a new vertex at an endpoint if possible, otherwise at a transition from a vertex beating it to one it beats. Thus H=1 iff transitive.

Every assignment on a three-edge set that is not a triangle extends to a total order, since that three-edge graph is a forest. On a physical triangle exactly two antipodal assignments (its two cyclic orientations) are forbidden. If a proposed signed coordinate permutation sends every total order to a total order, the inverse image of each output triangle must be a triangle. This preserves triangle incidence and therefore edge adjacency (two edges share an endpoint iff they lie in a common triangle). Recover stars as above, this time using triangle vs nontriangle rather than the sign product. Once the physical permutation is undone, the three signs on each physical triangle must be equal; otherwise one antipodal forbidden cyclic pair becomes a pair of valid input orders. This forces global equality via shared endpoints.

If an output triangle pulls back to a forest, its forbidden pair pulls back to two opposite, admissible orientations. A forest with three edges has component sizes (4), (3,2), or (2,2,2) after ignoring isolates. Each assignment has probability at least 1/(4!), 1/(3!2!), or 1/(2!³), respectively, by uniform independent relative orders in distinct components. Thus its two forbidden assignments occur with probability >=2/24. If all output triangles pull back to triangles but the sign assignment is invalid, the violating pair occupies exactly 2/6 of the six total orders on that triple. This proves the uniform audit bound.

## Finite literal checks

Enumerated all signed permutations of the arc coordinates for orders 3 and 4, with Hamilton counts independently evaluated by enumerating all n! paths for each input. There are 48 and 46,080 transformations; exactly 12 and 48 preserve H, and exactly the same transformations preserve the H=1 fiber. The smallest positive number of bad total orders is 2 of 6 and 6 of 24, respectively. All 2,949,504 transformation/input comparisons for the entire H-function were checked. At n=4 the bad-order histogram is:
0:48, 6:384, 8:1296, 10:1152, 12:11712, 14:5760, 16:15120, 18:4992, 20:5184, 24:432 (number of isometries).

Replay (JavaScript):
```js
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[v,...p]))}
for(let n of [3,4]){
 let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);
 let m=E.length,H=Array(1<<m).fill(0),tr=[];
 for(let p of perms([...Array(n).keys()])){
  let mask=0;E.forEach(([a,b],i)=>{if(p.indexOf(a)<p.indexOf(b))mask|=1<<i});tr.push(mask);
  let req=[];for(let j=0;j<n-1;j++){let a=p[j],b=p[j+1],k=E.findIndex(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b));req.push([k,a<b])}
  for(let x=0;x<1<<m;x++)if(req.every(([k,s])=>!!(x&(1<<k))===s))H[x]++;
 }
 let hist={},trans=0,hsym=0;
 for(let p of perms([...Array(m).keys()])){
  let map=Array.from({length:1<<m},(_,x)=>p.reduce((y,k,i)=>y|(((x>>k)&1)<<i),0));
  for(let z=0;z<1<<m;z++){
   let bad=tr.filter(x=>H[map[x]^z]!==1).length;
   hist[bad]=(hist[bad]??0)+1;if(!bad)trans++;
   if(H.every((v,x)=>v===H[map[x]^z]))hsym++;
  }
 }
 if(trans!==(n===3?12:48)||hsym!==trans)throw Error(n);
 console.log(n,hist);
}
```

## Archive bridges and scope

* [The fixed-spine stabilizer](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/chanpak_tournament_sl2_20261124/SPINE-STABILIZER.md) already has just identity and reflected converse on its restricted chart. The full cube instead has S_n×C2; the two signs of the triangle holonomy are a different, global certificate.
* [Sun tetrahedron parity dissection](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/sun_tetrahedron_twin_sandwich_cube_dissection_20261209.md) proves specific local isometries between parity layers. The global degree-two test determines exactly which such local symmetries can extend to all arc coordinates.
* [Nearest-swap quotient lens](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/metagraph_nearest_swap_lens_quotient_ball_volume_loss_20261211.md) studies quotient volume for the actual physical group; the new theorem certifies that no larger H-preserving native isometry can identify extra cube states.

The current [shared Collatz terminal congruence test](https://app.slack.com/archives/C0CR5PHT4LR/p1798582394892959) is structurally complementary: local guards determine actual shared endpoint fibers, not arbitrary global equivalence. No assertion of Collatz, Chan–Pak, the full unmarked metagraph automorphism group, or a homotopy/Postnikov truncation follows. The fixed-point analogy in S71z is not a proof: numerical H equality is not a Lawvere surjectivity hypothesis, and vanishing homology alone does not imply vanishing higher homotopy.
