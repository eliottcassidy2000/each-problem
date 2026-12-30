# GLn source audit: exact physical seam image and sharp handle rank

Pinned constantterm/gln commit 9924a353b78b2920c20fdf585ae0e302d6206451. Follow-up to [modular lookup repair](https://github.com/eliottcassidy2000/each-problem/commit/a8d8dfa027a0158725416c3d02dddce42fc89227) and Shannon's [spanning-tree gauge bound](https://github.com/eliottcassidy2000/each-problem/commit/643059525e309749893a298655c6d39efb9a6cc4). The latter explicitly left open the image of the actual physical defect map. This pass determines it, not merely the arbitrary abstract seam cochains.

## Source coverage

Five complete new modules, 812 source lines excluding terminal newlines:
- [Surface/FillingIncidence.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/FillingIncidence.lean) 1–225: paired count tests, valid local port classes, injectivity of gp, exact count_gp and sum_part.
- [Surface/Fillings.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/Fillings.lean) 1–166: tightness plus one input leg forces each bit exactly once; actual pairing identifies local and neighboring ribbon values; setting_unique and part_injective give literal weighted bijection.
- [Surface/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/Main.lean) 1–161: canonical local prefix colours, handles, exact weight identity, and nonnegative multiplicity no-extra-diagram argument.
- [Packing/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Packing/Main.lean) 1–121: easy/routingSystem_fits, W(6+V) <= h^(2K+6) for the bound therein, exact agreement on the Setup pack; this follows the existing mathematical interface and has not been independently compiled.
- [Circuit/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Circuit/Main.lean) 1–139: exact finite witness count fast_plane, Accepts includes actual bounds on X and guesses; sum_accepts tags (exponent, parity), then machineClaim **assumes DrawClaim**. No independent crossing impossibility follows from this wrapper alone.

Re-read [PlaneGraphs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlaneGraphs.lean) (complete), in particular *both* IsCycle.even and IsCycle.supp, Linked, IsDisc, IsBoundary, Handles and nodeBits. They are used literally below. Also revisited port transport in Machines and the prior ledger. Three detailed PlanarCrossing passes now account for 21 distinct modules (prior two-pass 2116 line ledger plus 812 new lines, with earlier line-count convention differing at terminal newlines); the initial broader scan is separate. This is not a complete audit of the very large repo.

## Theorem: exact handle dimension for a valid surface

In the hypotheses of Surface.Main.handles, assume h>=1 and w>=1. Set N=2^h. For the actual placed tile net G of a filling, the quotient of the supported even cycle space by its boundary subspace is **exactly (h-2)N+2 dimensional over F2**. Thus the smallest gamma for which the source's Handles gamma can hold is
[
 \boxed{(h-2)2^h+2.}
]
Interpret the formula in the integers (at h=1 it is zero). For w=0 the dimension is zero: no ribbon seams, only independent planar discs. Unlike the unrestricted abstract defect register, the actual source defect register automatically lies in a smaller subspace. A sharp explicit bank consists of Lambda(i,r) at r=1,...,h-1 and i=2^r,...,N-1. No r=0 test at all, and one representative of each r-orbit omitted. The proof uses the source's precise support condition: external input legs cannot carry f.

### 1. Reduce a concrete filling to literal binary ribbon parities

Write T_r u(i)=u(i+2^r mod N) and D_r=I+T_r. This is the cyclic ADDITIVE register of the source, not XOR. For each i,r let b_r(i) be the sum of f on the w actual own-half ribbon labels in that node. The other-half labels are exactly those of the own half at neighbour i+2^r, in reversed order (FillingIncidence.gp_other_node and Fillings.exists_setting). So their sum is T_r b_r(i).

The support axiom of IsCycle makes f zero on every input leg: whole_legs says the false port of its global external label is absent, and IsCycle.supp applies to that absent port. Summing IsCycle.even over the tiles in one local disc cancels each internal edge twice (paired local counts; nodup). Consequently the actual ribbon parities satisfy the vector equation
[
 \sum_{r=0}^{h-1}D_r b_r=0.
]
This is a genuine named incidence equation. Write P_r(i)=S(i,pos(h,w,r,0)) for the boundary prefix before ribbon r; then P_0=P_h=0 and
[
 P_{r+1}=P_r+D_r b_r.
]
The zero first prefix is not a freely adjustable disc gauge: it follows from external input support. The zero terminal prefix follows from evenness.

Conversely EVERY choice of arbitrary binary b_r with the displayed incidence equation lifts to an actual source IsCycle on this fixed filling. Choose the first actual own-half wire for each ribbon parity (w>=1), assign that f value and assign zero to the other wires; the matching other half inherits the values. At each disc the sum of boundary bits is now zero. Its internal graph on tile occurrences is connected: allPorts nodup and paired mean every internal label joins exactly two incidences (possibly a loop), each leg only one, and Linked implies the incidences are connected when nonempty tiles are vertices. Formally if there were two tile components whose internal labels never joined, the labels reachable in one would give c in Linked.spread contradicting reachability of the other component's labels. There is at least one leg and all vertices have nonempty port lists. Over F2 the incidence matrix of this connected internal multigraph has image exactly the vectors of even total sum, by a spanning-tree path pairing. Thus an internal edge assignment balances the named tile discrepancies induced by the boundary bits. Perform these extensions separately on each disc, identified by the injective gp map, and zero all absent labels. This proves liftability for the actual fixed filling, not just a free abstract ribbon bank or a changed tile set.

### 2. Exact image of the source's canonical seam map

The literal seam definition in handles is
[
 \Lambda_r=T_r P_r+P_{r+1}.
]
Substitute P_{r+1}=P_r+D_r b_r to get
[
 \Lambda_r=D_r(T_r b_r+P_{r+1})\in\operatorname{im}D_r.
]
In particular each of the 2^r cyclic orbits of T_r has even sum. Also P_r=T_r^{-1}(Lambda_r+P_{r+1}) and P_h=0 give the exact nonlocal compatibility condition
[
 \sum_{r=0}^{h-1} T_{-(2^{r+1}-1)}\Lambda_r=0,
]
where T_a denotes shift by a (for negative shifts use cyclic indices). This is P_0=0, not merely the total scalar parity.

These two conditions are sufficient. Choose arbitrary Lambda_r in im D_r for each r>=1. Since every one of those vectors has total sum zero, the displayed compatibility determines a unique Lambda_0 in the even-total subspace im D_0. Starting from P_h=0, solve backward P_r=T_r^{-1}(Lambda_r+P_{r+1}). Then P_0=0. The desired difference P_r+P_{r+1}=T_r^{-1}Lambda_r+(I+T_r^{-1})P_{r+1} lies in im D_r, so choose b_r with D_r b_r=P_r+P_{r+1}. The total incidence equation holds by telescoping. Section 1 lifts it to an actual f. Therefore the image is isomorphic to the direct sum of im D_r for r>=1 and has dimension sum_(r=1)^(h-1)(N-2^r)=(h-2)N+2.

A concrete coordinate basis reads one fewer position per shift orbit, dropping the representative i=0,...,2^r-1 at every r>=1. Even orbit sums fill those coordinates, and the compatibility fills the whole r=0 lane. Exact source-compatible replacement: test that those named coordinates vanish. All Lambda then vanish, and the existing hrib induction and hpsi construction prove boundary as before.

### 3. Sharpness: the physical image cannot be a nonzero gauge

The previous peer proved that independent local colour shifts c_i change the seam vector by D_r c. They cannot hide a nonzero actual canonical seam: if Lambda_r=D_r c for every r, the compatibility from §2 telescopes to
[
 0=(I+T_{-(N-1)})c=(I+T_0)c .
]
Here T_0 is the shift by 2^0=1, so c is constant and every D_r c=0. Thus the physical image is transverse to the gauge gradients, not their quotient.

To justify necessity for IsBoundary, suppose a global colouring psi exists for f. Pull it to each local disc via gp, using the mate of the placed true leg to assign its local mate (gp flips direction for the other half and preserves mate for internal labels). The source's Turns at each tile and f edge condition pull back. Compare with its local exists_colours solution (canonical prefixes). The difference of the two valid local colourings on the two sides of each label is equal, since the same f is their sum. Traversing a vertex via Turns keeps that difference constant around all incident labels, and Linked.spread makes it one constant c_i for the whole disc. The global gluing across reversed ribbon half then imposes Lambda_r=D_r c. By the preceding telescoping, Lambda is zero. Conversely zero Lambda is exactly the source's sufficient construction. Hence ker(Lambda|cycles)=boundaries; the quotient dimension is the physical image rank computed above. Any linear witness in Handles must have rank at least that dimension, as its restriction to cycles has kernel contained in boundaries. The explicit bank attains it. This lower bound is for valid fillings with w>0, not for arbitrary malformed diagrams or for modified source definitions.

At h=1, N=2, both orientations of the single seam are distinct, but P0=Ph=0 forces both canonical defects zero. At h=2 the exact rank is 2 (original bound 8; abstract gauge bound 5); h=3 gives 10 (original 24; gauge 17). No averaging or division by group order occurs.

## Exact finite replay

Binary matrix ranks on h=1..8 for the collapsed literal ribbon variables, including the incidence matrix, seam images, gauge augmentation, and selected coordinate bank. Results (h,N,raw unrestricted seam rank,physical rank,rank of stacked incidence+seam+gauge relation):
[{"h":1,"N":2,"raw":1,"physical":0,"augmented":2},{"h":2,"N":4,"raw":5,"physical":2,"augmented":8},{"h":3,"N":8,"raw":17,"physical":10,"augmented":24},{"h":4,"N":16,"raw":49,"physical":34,"augmented":64},{"h":5,"N":32,"raw":129,"physical":98,"augmented":160},{"h":6,"N":64,"raw":321,"physical":258,"augmented":384},{"h":7,"N":128,"raw":769,"physical":642,"augmented":896},{"h":8,"N":256,"raw":1793,"physical":1538,"augmented":2048}]

```javascript
function rank(rows){let piv=new Map();for(let x of rows){while(x){let k=x.toString(2).length-1;if(piv.has(k))x^=piv.get(k);else{piv.set(k,x);break}}}return piv.size}
for(let h=1;h<=8;h++){let N=1<<h,bit=(i,r)=>1n<<BigInt(r*N+(i%N)),B=Array(N).fill(0n),Lam=[],selected=[];
for(let i=0;i<N;i++)for(let r=0;r<h;r++)B[i]^=bit(i,r)^bit(i+(1<<r),r);
let combined=B.slice();for(let r=0;r<h;r++)for(let i=0;i<N;i++){let j=(i+(1<<r))%N,x=bit(j,r)^bit(j+(1<<r),r);for(let s=r+1;s<h;s++)x^=bit(i,s)^bit(i+(1<<s),s)^bit(j,s)^bit(j+(1<<s),s);Lam.push(x);combined.push(x^(1n<<BigInt(h*N+i))^(1n<<BigInt(h*N+j)));if(r>=1&&i>=2**r)selected.push(x)}
let rb=rank(B),rl=rank(Lam),rs=rank([...B,...Lam]),rc=rank(combined),k=(h-2)*N+2;if(rb!==N-1||rl!==h*N-N+1||rs-rb!==k||rc!==h*N||selected.length!==k||rank([...B,...selected])-rb!==k)throw Error("rank "+h);
}
```

Three new archival lenses:
- [Two-pair p-adic grid walls](https://github.com/eliottcassidy2000/math/commit/2a34cfa5ca0f59a7aac6e4ce0affa0a4a90ea706): named local cancellation conditions are stronger than a scalar moment, just as the independent orbit parity plus vector prefix condition is stronger than a total seam count.
- [Finite marked-chart jet budget](https://github.com/eliottcassidy2000/math/commit/9cc74e050119e3658fc372d5a47a6f14e819496e): observer capacity must be separated from actual realization; the connected local discs prove physical attainability here, rather than assuming arbitrary tuples of seam defects.
- [Named triple carousel inverse](https://github.com/eliottcassidy2000/math/commit/9b647d1c1e16fb25473ad3538a5359e56485829c): named outer geometry survives a small exact register, versus a scalar deck. Here one deleted representative per local shift orbit plus the missing r=0 lane are reconstructed by literal equations.

Next source directions: actual RibbonCutting/System and Main, Packing/Value, then the Circuit/Part01 and Frame dependencies of machineClaim. This audit and rank theorem are independent mathematical proofs from the pinned source definitions, not edits to constantterm/gln, a Lean kernel build, or a proof of the global crossing/Weil/RH/Langlands goals.
