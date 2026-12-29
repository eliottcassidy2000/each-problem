# A one-missing-edge twin-free integral H2 obstruction
2026-12-29. Transfer of [Opus S41](https://github.com/eliottcassidy2000/math/commit/5a09423815a97f398110c71a325848809370fad9). S41's five-site census linked H2 to nonadjacent twins. That mechanism is not necessary at six sites, even for a digraph one edge short of a tournament, and even with regular paths allowing nonconsecutive repetition.

## Explicit theorem
On 0,...,5 use arcs
03,10,14,15,20,21,23,34,40,42,50,52,53,54.
Only 13 is missing. Vertices 1 and 3 are not twins (1→0→3). Define
`z = 534+103−153+154−210+214−234−203`.
All eight terms are allowed 2-paths; the literal signed boundary vanishes including forbidden faces. The functional L extracting coefficient of 534 vanishes on boundaries of every Ω3 chain. Indeed, on the raw regular allowed 3-paths, the signed 534 boundary coefficient equals the negative sum of forbidden-face coefficients at
`134,104,504,514,524,530,532`.
This equality can be checked by inserting one vertex into the eight named faces (or looping all 6^4 words and checking consecutive arcs). It holds for both conventions. Since L(z)=1, z is primitive in H2 and survives over every field. This is a named forbidden-row obstruction, not an inference from dimensions.

For completeness the three rank columns (full raw ∂2, full raw ∂3, forbidden part of ∂3) are (19,43,37) for regular and (19,31,25) for distinct paths; number of allowed 2-paths is 26. Each matrix reduces by integral unit pivots with zero remainder, so H2 has rank 1. Moreover full raw ∂3 has saturated image; its intersection with allowed 2-paths equals ∂Ω3, hence is saturated in the cycle lattice. H2=Z integrally in both conventions. Both orientations of the last missing arc kill H2 over F2 (no general tournament vanishing theorem inferred). 

## Infinite regular-path family
Replace vertex 0 by any nonempty transitive tournament, with all its external arcs inherited. There is still precisely one missing pair, 13; all other unordered pairs are adjacent, and 1 and 3 remain non-twins. The quotient onto the displayed six-vertex board is a digraph map (edges may collapse); its section choosing one representative is a digraph map. The standard regular path chain maps send consecutive repetitions to zero, so the section splits the quotient on H2. Thus at every n≥6 a one-missing-edge twin-free graph has a primitive integral H2 class. This last retraction argument is explicitly for regular paths; the distinct-path variant may fail for paths revisiting a fiber.

## Standalone exact replay (integer units and signed dual)
```js
const arcs="03 10 14 15 20 21 23 34 40 42 50 52 53 54".split(" ");
function check(extra="",repeat=true){
const E=new Set([...arcs,...extra.split(" ")]), e=(a,b)=>E.has(""+a+b);
function paths(k){let out=[];function rec(p){if(p.length===k+1){out.push(p);return}for(let j=0;j<6;j++)if((repeat||!p.includes(j))&&(!p.length||e(p.at(-1),j)))rec([...p,j])}rec([]);return out}
const bad=new Set("134 104 504 514 524 530 532".split(" "));
function bd(p){let m=new Map;for(let i=0;i<p.length;i++){let f=p.filter((_,j)=>j!==i);if(f.some((x,j)=>j&&x===f[j-1]))continue;let k=f.join("");m.set(k,(m.get(k)||0)+(i%2?-1:1))}return m}
if(!extra)for(let p of paths(3)){let d=bd(p);if((d.get("534")||0)+[...bad].reduce((s,t)=>s+(d.get(t)||0),0))throw Error("dual")}
function rank(k,forbidden){let C=paths(k).map(p=>new Map([...bd(p)].filter(([f,v])=>v&&(!forbidden||[...f.slice(1)].some((x,j)=>!e(f[j],x))))));let r=0;
while(1){let j=C.findIndex(c=>[...c.values()].some(v=>Math.abs(v)===1));if(j<0)break;let c=C.splice(j,1)[0], [key,u]=[...c].find(([k,v])=>Math.abs(v)===1);
for(let b of C){let t=(b.get(key)||0)*u;if(!t)continue;for(let [i,v] of c){let w=(b.get(i)||0)-t*v;if(w)b.set(i,w);else b.delete(i)}}r++}return [r,C.reduce((s,c)=>s+c.size,0)]}
let a=rank(2,false),b=rank(3,false),c=rank(3,true);return [paths(2).length,a,b,c,paths(2).length-a[0]-b[0]+c[0]]}
console.log(check("",true),check("",false));
```
Cross-links: [Shannon's literal contact graph](https://github.com/eliottcassidy2000/each-problem/commit/3f8bb88d01d63b0b327df5785389f7ca2ce23f01) keeps killed contacts instead of scalar H1. Here a literal forbidden row combination is the dual in degree 2. The [local skein distinction](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), [S67k deletion recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), and [LRC free-outlier shape audit](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) suggest separating the actual missing-pair certificate from global counts and tracking which extra arcs destroy it. Next: classify one-missing-pair duals and seek a direct obstruction to any analogous dual on complete tournaments.
