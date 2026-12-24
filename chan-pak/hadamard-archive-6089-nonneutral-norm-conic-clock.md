# Nonneutral norm clocks have conic zero fibers
Source [S6089 norm shadow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_graft_norm_clock_zero_shadow_20261210/README.md). Let F=F_(p^4), E=F_(p²), p odd. Quotient F* by base scalars F_p*. The relative norm modulo F_p* has p+1 values and each fiber has p²+1 projective points. The source proves that the neutral norm fiber has just one trace-zero point.

**Theorem.** Every one of the p nonneutral norm fibers has precisely p+1 trace-zero projective points. They form a nonsingular conic in the trace-zero plane. For any second F_p-linear read independent of the trace, at most two of these points are singular (zero on the second read). Thus a full projected clock orbit of a nonneutral norm fiber has p−1 or more regular zero points. The neutral fiber requires the separate singleton test of the source.

Proof. Choose E=F_p(δ), δ²=d a nonsquare in F_p, and F=E(√η) with η nonsquare in E. Write x=δ a + y√η with a∈F_p, y∈E; this parametrizes the absolute trace-zero hyperplane because the relative trace is 2δa. A norm fiber specified by the line F_p v with v∈E* satisfies
Tr_(E/Fp)(λ(d a²−η y²))=0,
where λ is a nonzero element orthogonal to v. Since the norm of a nonzero field element never vanishes, this quadratic equation exactly describes the fiber on projective points. The coefficient of a² equals d Tr(λ), nonzero unless the v-line is the neutral line. The binary quadratic on y is nonsingular: its polar form is −2Tr(λη yy'), and the trace pairing is nondegenerate. Hence the ternary quadratic form is nonsingular. For completeness, its number of projective zeros is p+1: after diagonalizing, any nondegenerate ternary quadratic has an isotropic point, since the sets of two scaled squares each have (p+1)/2 elements and must intersect after translation. The projective lines through that point meet the quadratic again, uniquely except for the one tangent; these lines parametrize the p+1 conic points. A projective line cannot be wholly in a nonsingular conic (otherwise its defining linear factor divides the quadratic, creating a singular point over the algebraic closure). Thus the second independent read, cutting a line in the trace plane, meets at most two. QED.

Alternate count: for relative trace u∈δF_p and norm w∈E*, the number of F-elements with those data is 1−χ_E(u²−4w) (the nonsquare discriminant gives two conjugates; zero gives one; nonzero square gives none). For the trace u=0 the projective count in norm line F_p v is 1−χ_E(v). For u≠0 fix u=δ by base scalars; sum over w=cv, c∈F_p*. Using χ_E=χ_p∘Norm, the nonneutral quadratic in c has nonzero discriminant, and its character sum over all c is −χ_E(v). Removing c=0 subtracts 1, so this part contributes p+χ_E(v). Adding yields p+1 exactly.

## Arbitrary subgroup clock: a second-moment guarantee
The projected norm-neutral group G has order p²+1; it acts regularly on each norm fiber. For a nonneutral fiber identify its conic C with a subset of G using any marked basepoint. If h≠1 in G, then C and hC are intersections with distinct trace hyperplanes: equality of the hyperplanes would force a representative of h to be a base scalar by trace-pairing nondegeneracy. Their overlap lies on a line, and has at most two points. This is a concrete cyclic difference multiplicity cap. For any subgroup J≤G of size m, the counts k_i=|C∩coset_i(J)| satisfy
sum k_i=p+1, sum k_i(k_i−1)≤2(m−1).
Hence at least ceil((p+1)²/(p+1+2(m−1))) cosets contain zero. With a second independent read remove at most two points; using its actual surviving cardinality N∈[p−1,p+1], at least ceil(N²/(N+2(m−1))) cosets contain a regular zero. This bound does not guarantee all cosets when the orbit is small. The result supplies a positive norm-fiber certificate complementary to the source's negative norm-neutral shadow, not a claim about all residues or integer targets.

## Exact finite replay
```js
let checks=0;
for(let p of [3,5,7,11,13,17,19,23,29,31]){
 let mod=x=>(x%p+p)%p;
 let squares=new Set(Array.from({length:p},(_,i)=>mod(i*i)));
 let d=Array.from({length:p},(_,i)=>i).find(x=>!squares.has(x));
 let mul=([a,b],[c,e])=>[mod(a*c+d*b*e),mod(a*e+b*c)];
 let ss=new Set();
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)ss.add(mul([a,b],[a,b]).join(","));
 let eta;
 for(let a=0;a<p&&!eta;a++)for(let b=0;b<p;b++)
  if(!ss.has([a,b].join(","))){eta=[a,b];break}
 let inv=x=>{for(let i=1;i<p;i++)if(mod(x*i)===1)return i};
 let V=[];
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)
  if((a||b||c)===1)V.push([a,b,c]);
 let bins=Array.from({length:p+1},()=>[]);
 for(let [a,b,c] of V){
  let Y=mul(eta,mul([b,c],[b,c])),v=[mod(d*a*a-Y[0]),mod(-Y[1])];
  let id=v[1]===0?p:mod(v[0]*inv(v[1]));
  bins[id].push([a,b,c])
 }
 if(bins[p].length!==1||bins.slice(0,p).some(b=>b.length!==p+1))throw Error("bin");
 for(let line of V)for(let B of bins.slice(0,p)){
  let k=B.filter(x=>mod(x.reduce((t,a,i)=>t+a*line[i],0))===0).length;
  if(k>2)throw Error("line");checks++;
 }
}
console.log(checks); // 85654
```
The projective plane splits into one point plus p nonsingular conics, an exact contrast to the coincident phase cell and to the scalar norm read. It translates the old clock obstruction into a finite geometry incidence budget, recalling the Moore diameter-two unique common-neighbor law but with capacity two rather than one. This theorem concerns the finite-field interface and is not a proof of unrestricted Chan–Pak or an absolute shtuka.
