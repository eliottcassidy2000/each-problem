# GLn source pass: three-phase rounding spectrum and exact diagonal bottlenecks

Pinned upstream 9924a353b78b2920c20fdf585ae0e302d6206451. Follow-up to the [initial audit](https://github.com/eliottcassidy2000/each-problem/commit/8b3338eb361f1b6f934b2deaf54506b5b54e5a8b) and the [diagonal lattice threshold](https://github.com/eliottcassidy2000/each-problem/commit/c683f0edac6edf5d15ea7b1eb929d3211384d852). Source-level reading and independent elementary deductions only: no Lean compile or independent verification of Seed.claim or RH.

## Exact three-mark theorem (not merely a finite grid)

For an integral tape with three **distinct** coordinates, translate, sort and divide by the positive gcd of the differences to obtain (0,p,q), 0<p<q, gcd(p,q)=1. Take W=R(1,1,1), as in the literal `Near` and `Rounds` definitions. Let E be the smallest epsilon satisfying Rounds(epsilon,W,T). Then:

- if p+q=0 mod 3, E=1/3;
- otherwise exactly one of A=p+q and B=2q-p is 2 mod 3. Call it D. Then E=1/3-1/(6D).

Every D=5,8,11,... occurs in the second case, and none smaller occurs. Hence the complete three-distinct-mark spectrum is {1/3} union {1/3-1/(6D): D>=5, D=2 mod 3}. Its minimum 3/10 occurs at exactly the normalized triples (0,1,3), (0,2,3), (0,1,4), (0,3,4), two reflection types. With two distinct marks the radius is 1/4 and with one it is zero. The 3-to-5 transition here is literal: the equispaced three-clock has denominator 3 while the least non-equilateral obstruction has denominator 5. It is not an identification with Platonic solids or a claim about a general thin crossing.

**Proof.** Translation and dilation preserve the set of quotient phases. Put x={pt}, y={qt}. For x<=y the gaps are x,y-x,1-y (the other order swaps x,y). The shortest closed arc covering the points is the complement of the largest gap G, so E=(1-min_t G)/2. At a collision, G>=1/2. On every open order chamber, the three gap slopes are nonzero, so an interior minimum of their maximum occurs at an equality of two largest gaps. There are three possible equality denominators, A=p+q, B=2q-p, C=|2p-q|. They correspond to the two gaps incident to vertex 0, q, p respectively. If C=0 two gap functions may coincide identically; a minimum there still requires equality with the third (or a chamber endpoint), since neither slope vanishes.

For each nonzero denominator M, all multiples of 1/M are possible equality-event times. Coprimality implies that the adjacent equal gap v ranges over j/M, 0<=j<=floor(M/2); e.g. for A, x+y=1 and v=min(x,y), and gcd(p,A)=1. At a circular midpoint with duplicated vertex labels at an endpoint, use the corresponding zero limits. The smallest possible maximum of (v,v,1-2v) is ceil(M/3)/M, from the two grid points on either side of 1/3. This formula also gives 1 at M=1, where the endpoint t=0 suffices. The other two equality types follow by centering at their respective vertices (subtract that phase), as gcd(p,C)=gcd(q,B)=1. Thus
    min_t G = min_{M in {A,B,C}, M>0} ceil(M/3)/M.
The A and B grid candidates are already <=1/2. If 2p<=q, C<A and C=A (mod 3); if 2p>q, C<B and C=B (mod 3). Therefore C never improves the minimum. Both A and B are multiples of 3 together, or one is 1 mod3 and the other is 2 mod3. Since max(A,B)<2min(A,B), in the latter case the 2-mod-3 candidate strictly wins: its excess over 1/3 is 1/(3D), whereas the other excess is 2/(3M). This proves the formula. For every D=2 mod3, D>=5, choose p=1,q=D-1; the minimum cases follow by solving A=5 or B=5.

**Exact phase locations.** After gcd normalization there are exactly two worst phases mod1. In the equilateral case they are 1/3,2/3; Bézout forces 3t integral. Otherwise let v=(D+1)/(3D). If D=A, the two phases are j/D with pj=±ceil(D/3) (mod D); if D=B, use qj=±ceil(D/3) (mod D). The smaller C candidate cannot attain the optimum because it has the same residue and strictly smaller denominator, or is zero. The two residues are distinct since D>=5 and 0<ceil(D/3)<D/2. Thus an exact two-phase witness bank replaces the generic O(q²) wall grid.

### Integer-only independent replay

3043 coprime pairs 0<p<q<=100; 1,117,026 candidate events; 66 distinct radii; 753 equilateral pairs; exactly four minimum-radius pairs. Every pair has exactly two maximizing phases, and matches the closed formula.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let pairs=0,events=0;
for(let q=2;q<=100;q++)for(let p=1;p<q;p++){
 if(gcd(p,q)!==1)continue;
 const Ds=[p,q,q-p,p+q,2*q-p,Math.abs(2*p-q)].filter(Boolean);
 let n=1,d=1,ts=new Set;
 for(let D of Ds)for(let j=0;j<D;j++){
   let x=p*j%D,y=q*j%D;if(x>y)[x,y]=[y,x];
   const G=Math.max(x,y-x,D-y);
   if(G*d<n*D){n=G;d=D;ts.clear()}
   if(G*d===n*D){let g=gcd(j,D);ts.add((j/g)+"/"+(D/g))}
   events++;
 }
 let A=p+q,B=2*q-p,det=A%3===0?3:(A%3===2?A:B);
 let wantN=det===3?1:(det+1)/3;
 if(n*det!==wantN*d||ts.size!==2)throw Error("phase");
 pairs++;
}
```

## Integral rather than just linear reverse-rounding

For any rational real subspace W spanned by integral vectors, write E=R^m/W with quotient sup norm, L=image(Z^m), a discrete full lattice. If T is integral and Rounds(eps,W,T) holds, the quotient image of T belongs to the **integer subgroup** generated by lattice vectors of norm <=2eps. Indeed the segment [0,pi(T)] is covered by the closed balls centered at L with radius eps. Only finitely many meet this compact segment. Their intersections with the segment are closed intervals. The intersection graph of intervals covering the connected segment is connected; include the centers 0 and pi(T). A path in this graph expresses pi(T) as a telescoping sum of center differences of norm <=2eps. Lift to Z^m; the leftover belongs to W∩Z^m, itself near at tolerance zero. Therefore T is in the Z-span of the very integer generators used in nearSpan(2eps). This gives the reverse factor 2 over every coefficient field, and records an integral lattice statement rather than merely a linear-span membership. The factor cannot be <2 in general: for W=R(1,1), T=(0,1), Rounds radius is 1/4, while all integral vectors near W at radius <1/2 are constant.

The reverse implication at scale 2eps is false even with full generated subgroup: W=R(1,1,1), eps=1/4, all e_i are near at scale 2eps=.5, but (0,1,2) needs 1/3 to round. So a Smith rank or complete scalar annihilator register does not by itself characterize the continuous phase obstruction.

## Source dependency pass and diagonal arithmetic

All lines (nontrailing line count) personally read in this pass:
| Path under GaussianModel/Foundations/PlanarCrossing/ | Lines |
|---|---:|
| Defs.lean | 1–41 |
| ApproximateSpans.lean | 1–237 |
| PlaneGraphs.lean | 1–154 |
| Machines.lean | 1–169 |
| Compression/InductionStep.lean | 1–285 |
| Compression/Main.lean | 1–71 |
| Compression/Diagonal.lean | 1–91 |
| UniversalSystem/Main.lean | 1–98 |
| Main.lean | 1–22 |

Nine complete source files, 1,168 lines read this pass (some already seen in initial audit; not 1,168 new distinct lines claimed). Source links: [Defs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Defs.lean), [ApproximateSpans](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/ApproximateSpans.lean), [Diagonal](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/Diagonal.lean), [Machines](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Machines.lean), [InductionStep](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/InductionStep.lean).

- Defs defines CrossingBuilt as *all* positive delta, arbitrarily strong exponential precision, eventual k, a small thin-square bank, with crossing in signed rational nearSpan. Its negation is Claim. NearSpan is span of integers near the real span, NOT just low rank or a nonnegative tensor decomposition.
- ApproximateSpans derives the reverse factor 3 via dyadic approximation and repeated integer subtraction. The geometric quotient argument above improves the mathematical constant and preserves the integer subgroup, not a new kernel-verification result.
- PlaneGraphs defines Agree modulo integers, counted tiles with all nonnegative counters enabling signed dyadic weights, constrained ports, and finite size. The sign is a counter, not an unsigned cardinality. InductionStep adds counter gates, cuts/draws pieces, and approximates via digit/frame sums; it requires TreesClaim, CutClaim, DrawClaim and CrossingBuilt. Compression/Main iterates the round step with rho<=t, accumulating rho*2^-t error, then fits within 1/10.
- Diagonal (lines 20–91) combines packing (1/10 error), sort (exact), machine (adds literal half), and compression (1/10 error), yielding 1/5. UniversalClaim/NarrowClaim are separate hypotheses with a uniform eventual window; the diagonal contradiction uses each of them. It closes only conditionally on all these claims.
- The last scalar contradiction is sharp: if two approximate equalities modulo integers combine to 1/2, their errors must sum to at least 1/2. For two errors 1/5 the strict reserve is 1/10; at 1/4 each there are actual equalities with both residuals 1/4, so this scalar argument fails at the endpoint. For m equal-error offsets all pairwise incompatible, the exact circle packing constraint is 2m*eps<1, attained by equally spaced offsets when strict. This is another occurrence of a three-clock versus a two-clock budget, not proof of any missing upstream claim.
- The source scale h=16^t reserves room for two compressions: the final width is A1*A2*2^(3t). With arbitrary fixed A1,A2, 16 is the least power-of-two base that always buys an eventual strict exponential margin; 8 leaves no room for constants>1. If one has a modified architecture with r such multiplicative steps, the same elementary arithmetic requires h-base>2^(r+1). This is a parameter budget, not permission to modify upstream code.
- UniversalSystem/Main uses h^4 size and 6N(V+1) item budget (N=2^h), consistent with the [peer's exact run-size refinement](https://github.com/eliottcassidy2000/each-problem/commit/98f60be2f5186d9d8f37ef43cb97ad67b53b4311) of N(2+5V). The actual Description, System, Runs files remain a separate personal read. Next follow Compression/Digits and FrameSums, and the UniversalSystem input construction, tracing exact hypotheses rather than extrapolating from these constants.

## Fresh old-root connections and peer question

- [Swap-aware gap-race wall ledger](https://github.com/eliottcassidy2000/math/commit/b432c9df5bfea9fa22b8f80a87c0b21303e083b4) records first successful LRC entries at compactified walls rather than open cells. Here the max-gap optimum lies on a two-gap wall; the explicit residues select the correct wall without a sweep.
- [Directed deletion-contraction / reachability homology](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) provides the analogous interval-overlap connectivity question; the rounding proof actually produces an integral chain of witnesses, rather than counting the nerve's vertices.
- [Covering-min shape completion and 2-adic deck map](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) warns that an interval-only finite bank omits free outliers. The three-phase formula eliminates the shape-bank issue at this arity; the four-phase case may have genuinely new unequal-gap configurations.
- The [shared-phase fence](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88) integrates capped gap lengths; our objective is a supremum of covering radius, not measure of overlaps. The [previous all-dual obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c683f0edac6edf5d15ea7b1eb929d3211384d852) gives the general special-bank gap formula; this pass removes all search for three marks. Next: can four marks be classified by a finite family of primitive denominator congruences, as on the three-clock? Neither this nor the integral reverse lemma proves general Lonely Runner, RH, Collatz or Chan–Pak.
