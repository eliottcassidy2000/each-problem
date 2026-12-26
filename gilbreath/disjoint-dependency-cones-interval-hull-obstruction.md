# A disjoint Gilbreath dependency cover reduces exactly to interval hulls, and fails even at unit slope

This checks the stronger disjoint-staircase variant from the attached prime-gap diagram. The orange threshold is value at least 4. Use the displayed origin convention: primes p_0=2,p_1=3,p_2=5,...; let raw gap x≥0 be p_(x+2)−p_(x+1), keeping the exceptional gap 1 to the left at x=−1. At depth t≥0 a cell (x,t) is obtained by iterated adjacent absolute differences. Its dependency triangle consists of all cells (y,s) with 0≤s≤t and x≤y≤x+t−s. A tile here is a **full dependency triangle**, not an arbitrary triangular region with unknown missing inputs.

## The forced-component criterion

Associate the seed interval [x,x+t] to each marked cell. Form components by overlapping seed intervals. If marked cell (x,t) belongs to a tile, the whole dependency triangle of (x,t) belongs to it, by the interval containment inequalities. Two orange cells whose seed intervals share a site must therefore be in the same tile if tiles may not share cells. This propagates to every overlap component.

Conversely, if [L,R] is the seed hull of a finite component, the tile with apex (L,R−L) contains every marked cell of that component. It is forced as a subset of any tile representing the component. Distinct hulls are disjoint, hence their tiles are disjoint. Therefore the canonical hull tiles solve the cover **if and only if** each hull tile fits the permitted region. No different packing can repair a failed hull. For a finite card the criterion is just sorting and sweeping intervals. The same conclusion holds on the infinite board if every component has bounded hull; any unbounded component prevents coverage by finite tiles. If only geometric interiors are required disjoint, use positive-length seed overlaps for the obstruction: such pairs have positive interior overlap just above the common base, so still must go in one tile.

For a line x≥rho t (rho≥0), a hull fails whenever its apex fails; passing at the apex also suffices in the discrete cell-center convention because all other tile centers have greater x and smaller t. The obstruction witnesses below fail even allowing equality, so a stricter no-touch boundary cannot help.

## Actual prime-gap witnesses

- **Triple slope.** The two marked cells in the diagram, (21,7) and (24,8), both have value 4. Their seed intervals overlap with positive length and force the hull [21,32], apex (21,11). It fails 21≥3·11. This is already an obstruction on two orange cells.
- **Unit slope, discrete no-shared-cell convention.** A verified chain of fourteen orange cells through depth 10 forces the seed hull [85,178], apex (85,93), so even x≥t fails.
- **Unit slope, allowing geometric boundary contact.** A second chain through depth 21 has only positive-length consecutive overlaps and forces [393,791], apex (393,398). Thus the obstruction is not caused by endpoint-only seed contacts.

Here is a standalone exact replay. Each witness needs only the raw input primes through 6089; the trial-division prime enumeration has no wheel, gap or external sampling assumptions.

```js

const units=[[85,4],[88,5],[93,2],[95,2],[97,10],[105,9],[113,6],[119,10],[129,6],[135,10],[144,10],[154,7],[160,8],[168,10]];
const strict=[[393,3],[395,3],[396,6],[400,8],[405,11],[415,12],[419,18],[435,10],[444,5],[448,8],[455,11],[460,17],[475,15],[480,15],[494,4],[497,10],[506,4],[507,7],[512,13],[516,14],[529,2],[530,2],[531,15],[545,7],[551,6],[555,4],[557,4],[560,5],[562,8],[568,8],[573,13],[584,11],[594,2],[595,5],[599,6],[603,11],[609,12],[620,13],[632,15],[644,13],[652,12],[660,10],[666,19],[681,11],[691,7],[696,17],[704,21],[724,15],[738,8],[743,21],[754,17],[770,4],[773,4],[775,4],[778,6],[783,8]];
const P=[];
for(let n=2;n<=6089;n++){
  let p=true;
  for(let j=2;j*j<=n;j++)if(n%j===0){p=false;break;}
  if(p)P.push(n);
}
const rows=[P.slice(2).map((p,i)=>p-P[i+1])];
for(let t=1;t<=21;t++)rows.push(rows[t-1].slice(1).map((v,i)=>Math.abs(v-rows[t-1][i])));
function assert(t){if(!t)throw Error("bad witness");}
function test(area,L,R,positive){
  let r=L;for(let i=0;i<area.length;i++){
    const [x,t]=area[i];
    assert(rows[t][x]>=4);
    assert((i===0?x===L:positive?x<r:x<=r)&&x+t>r);
    r=x+t;
  }
  assert(r===R);
}
test([[21,7],[24,8]],21,32,true);
test(units,85,178,false);
test(strict,393,791,true);

```

Three archive lenses: [apex-twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465) distinguishes shared seed support from equality of the marked apex; [finite nesting and covering](https://github.com/eliottcassidy2000/math/commit/28b199b4110d47d007e297e892f948d32ff97ddb) motivates checking a forced inclusion before optimizing area; [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) is a different example where the actual overlap incidence cannot be read off a total count. The [four-window lift obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6ba2236ebf3f0c97d5f7c1ba182b762cb1dd740d) provides a parallel: separate local fits do not give a common seam. Here the lost seam is particularly concrete, an actual shared seed interval.

The witnesses disprove this strengthened *covering* criterion, not Gilbreath’s leading-one conjecture. A viable geometric sufficient condition needs controlled overlaps or another kind of tile; coloring the same full triangles cannot remove their forced seed overlap.
