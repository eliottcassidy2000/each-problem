# Closing the exact-one star into a 45-tile integer Mondrian square

The [local exact-one star](https://github.com/eliottcassidy2000/math/blob/c79f6a055a47dadee6a3d44a7aa8433673e0417b/research/mondrian-star-affine-exact-one-rational-gate.md) has a stepped boundary. Closing it with a single equal-area tile duplicates a shape. A different rational point on the same star hits the area budget of the [42-piece certified prototype](https://github.com/skyho0526/perfect-mondrian-partition/blob/17e4caa35884f07043b6e4f767c47334f754e091/PerfectMondrian/Final.lean) instead. This yields an actual integer square with a named exact-one port.

Use a square of side N, bottom strip of height b, and two rectangles above it of heights u−b and N−b. The shorter left rectangle defines the bottom of a rectangular hole. With area A on each of the first three rectangles, width conservation requires 1/b = 1/(u−b)+1/(N−b). The hole consists of m tile-areas precisely when (N−u)/(u−b)=m. Solving both equations gives b=N/(m+3), u=b+(N−b)/(m+1). The one-tile case duplicates the short arm; the m=42 case below does not.

Set N=1935, A=83205, and present u=86+s for the Boolean sum s=a+b+c. The smaller solution b=(N+u−√D)/3 has D=N²−Nu+u². At s=0,1,2,3 the discriminants are 3585211, 3583449, 3581689, 3579931. Only 3583449=1893² is square: the others lie strictly between adjacent squares. In the positive strip range b<u, the balance equation is strictly monotone after moving all terms to its left; this is its sole solution. Consequently no rational square with those same three named rectangles can realize s=0,2,3, even if the hole is filled differently. At s=1, b=43, u=87, and the three rectangles have widths N, 43N/44, N/44 and heights 43,44,1892. The hole is [0,43N/44] × [87,N], height 1848 and area 42A.

Map the 42-piece prototype affinely into the hole. Below is an exact replay, using the Lean list of coordinates in the pinned source above. It checks all 45 areas and all 990 distinct pairs for interior disjointness and congruence, including comparisons across the old and new pieces. All coordinates are integral on the stated scale; the bounding area then proves coverage. The representation is intentionally not reduced.

```js
// Paste the complete pinned Lean file as source.
const N=1935n,b=43n,u=87n,Z=1366041600n,Q=44n*Z,A=b*N;
const rows=[...source.matchAll(/⟨(\d+), (\d+), (\d+), (\d+)⟩/g)]
  .slice(0,42).map(m=>m.slice(1).map(BigInt));
const W=N*b;
const tiles=[[0n,0n,N*Q,b*Q],[0n,b*Q,W*Z,u*Q],
  [W*Z,b*Q,N*Q,N*Q],...rows.map(([l,d,r,t])=>
    [W*l,1848n*44n*d+u*Q,W*r,1848n*44n*t+u*Q])];
const check=x=>{if(!x)throw Error("certificate failure");};
check(tiles.length===45);
let total=0n;
for(let i=0;i<tiles.length;i++){
  const [l,d,r,t]=tiles[i], w=r-l,h=t-d;
  check(0n<=l && 0n<=d && l<r && d<t && r<=N*Q && t<=N*Q);
  check(w*h===A*Q*Q); total+=w*h;
  for(let j=0;j<i;j++){
    const [a,c,e,f]=tiles[j], v=e-a,k=f-c;
    check(r<=a || e<=l || t<=c || f<=d);
    check(!(w===v && h===k) && !(w===k && h===v));
  }
}
check(total===(N*Q)**2n);
```

The accepted geometry closes completely, with square side 116304781824000 in this representation. The port is a *named internal seam*, not an exposed additive wire. There is still no construction transporting independent Boolean choices into that seam, no exclusion of layouts that drop the marked three rectangles, and no complexity reduction for unmarked Mondrian.
