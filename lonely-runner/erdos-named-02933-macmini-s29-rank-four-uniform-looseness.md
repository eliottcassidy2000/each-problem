# Transfer 651 — uniform loose phase on every full-support relation torus of codimension ≤4

Source named index 2933, mac-mini:2026-07-03:S29, [actual receipt](https://github.com/eliottcassidy2000/math/commit/004d06be589e2af64e883c990a9b532525ac2513). The archived finite experiment had no tight family among 279 compressed ≥7-far cases; that cannot imply all such families are loose. In particular rational denominator and actual clearance are different observables. Here is an unconditional uniform positive-margin subclass, and a stronger rank obstruction than [S28 transfer 650](https://github.com/eliottcassidy2000/each-problem/commit/1c6cf82df81aa856e9205a2f0cc7fc528ffd556f).

## Four linear forms cannot cover the signed four-letter cube

Let S={-2,-1,1,2}. Every collection of at most four nonzero homogeneous real linear forms in d≥1 variables has a point of S^d at which all are nonzero.

A single hyperplane meets at most 4^(d-1) sites (solve one active coordinate). For ≤3 forms, the union bound is strict. If four cover, each must attain 4^(d-1) and their zero sets must be pairwise disjoint. For a form with ≥3 active coefficients, equality would mean every assignment of the other coordinates admits a value of the pivot in S. Fix all but two of the remaining active coordinates: the possible required pivot values range over a sum of two nonzero scaled copies of S. Each has four distinct real values, and any two finite real sets of cardinality four have a sumset of size ≥7 (walk monotonically through ordered endpoints). This contradicts the four possible pivot values. A one-coordinate homogeneous form has no zeros in S^d. So every max-sized zero set must come from a two-coordinate form. Attaining equality forces one scaled copy of S to equal S; by maximum absolute value the multiplier is ±1. Hence these are exactly x_i=±x_j. Two such equations on distinct unordered coordinate pairs always intersect in S^d: assign compatible signs of 1 along the graph of the two edges, which has no cycle. For a given pair at most two choices are disjoint. Thus four max-sized pairwise disjoint zero sets are impossible.

## Actual torus witness (not independent phases)

Let V≤Q^r be a rational linear subspace of codimension k≤4 and not contained in any coordinate hyperplane. Take a coordinate information set of dim V=r-k coordinates, so each dependent coordinate is a rational linear form in these independent coordinates. Each dependent form is nonzero by the hypothesis. Assign the independent coordinates values in S avoiding all k zero sets as above. The resulting rational vector in V has no coordinate zero, and the independent coordinate magnitudes take only two values, 1 and 2. Its dependent coordinates add at most k different magnitudes. Clear the common denominator to get an integral vector w in V with at most k+2≤6 distinct absolute nonzero speeds. The physical circle t→tw mod1 lies in H=V_R/(V_R∩Z^r)⊂T^r.

For s≤6 distinct absolute speeds, the union bound for bands ||v t||<c has mass ≤2sc; hence for every c<1/12 there is a point with clearance ≥c. Compactness gives a point x0∈H with all clearances ≥1/12. No lower-arity LRC citation is required at this margin. The rational vector is only a device for finding an actual point of the marked torus, not an arbitrary independent phase assignment.

Thus *every* full-support rational subtorus of codimension ≤4 admits clearance at least 1/12, irrespective of the magnitude or number of its unconstrained coordinates. In particular this is above both 1/14 and the cited deep-well value 14/183. It is a rank-restricted theorem, not a resolution of the source's geometric compressed case.

## Rank-five finite-field blocking and actual loose measure

Apply the [S26 localized Fourier guard](https://github.com/eliottcassidy2000/each-problem/commit/c1571f239eb1bed2380894e5d07471ed60936d3a) with epsilon=1/168, B=ceil(2/epsilon)=336, s=ceil(log2(2Br)), ell=4rs, K=10B ell, D=ell(B-1). For r=13, D is an absolute constant (huge but explicit). The centered product is ≤16^(-ell) outside the epsilon cube and its mean on H is ≥(2K)^(-r)>16^(-ell) by Haar collision on that subgroup.

Let p>5!D^5, v∈(F_p^*)^r and suppose the space spanned over Q by all integer vectors m of supnorm≤D with m dot v=0 modp has rank k≤4. Choose k independent such rows in a matrix A. Let V=ker_Q A. Some k-minor determinant b is a nonzero integer of magnitude ≤k!D^k<p. If V were contained in coordinate hyperplane i, e_i would be in Q-rowspan(A), and multiplying by b gives an integral combination of its rows. Reduction modp forces v_i=0, contradiction. Likewise every integer row in Q-rowspan(A) is a modular relation because multiplying by b puts it in the integral row span. (Rank zero is immediate.) The character annihilator of H is exactly the saturated integer rowspace; this follows by rational row reduction, or the integral Smith form. Consequently the p-point physical grid average of the kernel equals its Haar integral on H, since all frequencies in the support box vanish precisely on the same named rational rowspace. Some grid point lies inside the epsilon cube of x0, giving clearance >1/12-1/168=13/168>1/14.

Therefore any zero-free bad tuple at 1/14 needs FIVE independent short modular resonance vectors. Since a nonzero 5-minor is bounded by 5!D^5, their joint kernel modp has codimension five. Union bound over the fixed finite vector bank gives

    zero-free bad probability = O_r(p^(-5)),
    full bad probability = 1-(1-1/p)^r+O_r(p^(-5)).

For r=13 this identifies the first four coefficients of the bad-grid density exactly (they are just the zero-coordinate contribution). It does not imply a pointwise CRT cost: the exceptional subspaces can still contain the required actual integers. For an integer speed tuple with short exact relation span of rank≤4, the very same argument with continuous circle integration (there are no modular reductions or determinant bounds to worry about) yields an actual physical clearance >13/168. More precisely the measure of times with clearance >13/168 is at least (2K)^(-r)-16^(-ell)>0, because the kernel is at most one everywhere and ≤16^(-ell) outside the phase cube. This is a deterministic uniformly loose class, directly relevant to S29's measure approach, without a presumed enumeration of all compressed configurations.

If a fixed actual tuple has at most four independent short exact relations, the bad primes all divide a nonzero scalar short relation or a coordinate, outside the fixed cutoff. The product argument gives a prime witness O_r(log(2M)). Higher rank is the genuine remaining issue.

## Literal finite attack on the four-form gate

Enumerate all nonzero coefficient vectors with coefficients [-2,2] in dimensions 2 and 3; deduplicate their zero masks on S^d. Check all quadruples of distinct masks. The maximum union sizes are 12/16 and 48/64; 82,286 quadruples tested. The proof covers arbitrary real coefficients and dimensions; these finite scans are independent diagnostics, not the proof.

```js
const S=[-2,-1,1,2];let out=[];
for(let d of [2,3]){
 const pts=[];function pp(a){if(a.length===d){pts.push(a);return}for(let x of S)pp([...a,x])}pp([]);
 let masks=new Set(),forms=0;
 function ff(a){if(a.length<d){for(let x=-2;x<=2;x++)ff([...a,x]);return}
  if(!a.some(Boolean))return;let m=0n;
  for(let i=0;i<pts.length;i++)if(a.reduce((z,x,j)=>z+x*pts[i][j],0)===0)m|=1n<<BigInt(i);
  masks.add(m);forms++;
 }ff([]);
 let L=[...masks],full=(1n<<BigInt(pts.length))-1n,count=0,max=0;
 function rec(i,k,mask){if(k===4){if(mask===full)throw Error("cover");
   let z=mask,h=0;while(z){z&=z-1n;h++}max=Math.max(max,h);count++;return}
  for(let j=i;j<L.length;j++)rec(j+1,k+1,mask|L[j]);
 }rec(0,0,0n);out.push({d,forms,masks:L.length,count,max,total:pts.length});
}
if(JSON.stringify(out)!==JSON.stringify([{d:2,forms:24,masks:7,count:35,max:12,total:16},{d:3,forms:124,masks:39,count:82251,max:48,total:64}]))throw Error("ledger");
```

Three actual archive diffs: [dyadic phase nonvanishing](https://github.com/eliottcassidy2000/math/commit/36b19ca2d170bf5447b974d9501b995f014b8069) shows that a literal sign pattern survives a named arithmetic test; [one cyclotomic mark realizing finite prime-grid patterns](https://github.com/eliottcassidy2000/math/commit/25bd8b8f317075045be01b3c8b2121af1df57dba) warns that a finite pattern bank can be arbitrarily engineered, not a universal obstruction; [complement-boundary erasure law](https://github.com/eliottcassidy2000/math/commit/f59dbafdee0f6f877028110abc282f5c3b320d90) separates independent pivot coordinates from the remaining lower bank. Compare Gauss's [uniform slack prime transfer](https://github.com/eliottcassidy2000/each-problem/commit/250d39840bc29d5b5da62c06ba3ad6fe755d995f): here low rank itself supplies that slack via a small physical subcircle rather than assuming it. The all-rank wide-residual problem remains open.
