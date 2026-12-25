# Width-one tournament Hamilton spectrum: exact all-order inverse through 9999

A restricted constructive Chan–Pak result following the [sparse reverse frontier compiler](https://github.com/eliottcassidy2000/each-problem/commit/3c41df07e4720be4135ec9d6ebad974146b3a47d). In an ordered tournament, define the backward-parent frontier at a cut as the past vertices receiving an arc from a future vertex. Here the width is at most one.

## Four letters and six literal states

Keep one active anchor (or a dummy anchor when the true frontier is empty). Begin with vertex 0 as anchor. When adding vertex j, all earlier vertices point to it except possibly the anchor:
* 0: no backward arc, keep anchor.
* 1: j points to old anchor, keep anchor.
* R: j points to old anchor, renew anchor to j.
* N: no backward arc, renew anchor to j.

This generates width-at-most-one boards. Conversely every order with at most one active past vertex at any cut can be encoded: a new real anchor cannot be born before the last backward child of the previous real anchor, or both would be live on a cut. When the new anchor is born use R or N according to its contact with the previous anchor; inactive gaps use 0 with a dummy anchor. Every backward edge's tail is the newly added vertex and its head the unique active anchor.

A partial Hamilton path forest has at most two components, since each expired head can never be supplied an incoming edge from future sites, and only one head may be permanently expired. Encode an active endpoint by 1 and an inactive endpoint by −1. The six possible states of the path forest are
`(-1,-1),(-1,1),(1,-1),(1,1); ((-1,-1),(1,-1)),((-1,-1),(1,1))`.
There are no other possibilities because an active head and active tail at the same vertex belong to its same component. Label their counts (a,b,c,d,e,f); the initial singleton vector is (0,0,0,1,0,0). The ordinary Hamilton count of the prefix is a+b+c+d. The four integer updates are

```
0: (a+b, 0, c+d, 0, c+2e+f, d+f)
1: (a+c+e, d+f, c, 0, c+2e, d+f)
R: (e+f, a+c, c+d, 0, e+f, a+b+c+d)
N: (0, a+b+c+d, 0, 0, 0, a+b+c+d)
```

Each is obtained by inserting j alone or joining one predecessor tail and one successor head. The predecessor cannot be the old anchor if the new arc is backward; the successor must be the old anchor if it exists at all. Reject a same-component cycle. Forget the old anchor only for a renewal and reject two permanently expired heads. Distinct choices from identical anonymous components contribute separately. This proves the exact transfer; independent endpoint-subset DP agreed on 2,000 random words including all four letters at orders ≤10, plus 1,000 random words on the three-letter sublanguage.

## Finite inverse with NO order cutoff

For an absolute target bound C, cap every component at C+1. Because the transition coefficients are nonnegative integers, coordinatewise clipping commutes with every clipped transition. Discard states whose single-path total exceeds C, because H cannot decrease on adding a vertex (odd-cycle packing expansion, or ordinary insertion). A breadth-first search now exhausts a finite directed state system, and decides *all possible orders* for H≤C even if arbitrarily long padding visits the same state.

```js
function step(s,o){let [a,b,c,d,e,f]=s;
if(o==="0")return [a+b,0,c+d,0,c+2*e+f,d+f];
if(o==="1")return [a+c+e,d+f,c,0,c+2*e,d+f];
if(o==="N")return [0,a+b+c+d,0,0,0,a+b+c+d];
return [e+f,a+c,c+d,0,e+f,a+b+c+d]}
const H=s=>s[0]+s[1]+s[2]+s[3];
for(let C of [13,41,101,199,499,999,9999]){
 let states=[[0,0,0,1,0,0]],seen=new Set([states[0].join(",")]),counts=new Set([1]);
 for(let i=0;i<states.length;i++)for(let o of ["0","1","R","N"]){
  let t=step(states[i],o).map(x=>Math.min(C+1,x));if(H(t)>C)continue;
  let key=t.join(",");if(!seen.has(key)){states.push(t);seen.add(key);counts.add(H(t))}
 }
 let miss=[];for(let x=1;x<=C;x+=2)if(!counts.has(x))miss.push(x);
 console.log({C,states:seen.size,counts:counts.size,miss});
}
```

At C=9999 there are 1,514,321 reachable clipped states and exactly 4,974 of the 5,000 positive odd counts; the **complete missing list for all orders within width-one** is

7,13,21,41,43,67,77,83,163,173,231,233,247,251,277,299,421,449,503,533,569,637,821,1339,1861,2647.

The smaller bound C=13 needs only 73 states and excludes precisely 7,13 (through that bound). Thus width one alone cannot solve Chan–Pak: 13 occurs in ordinary tournaments, yet no width-one ordered board ever reaches it. On the other hand all 4,974 realized counts are certified without an order limit by this finite graph. To go beyond, enlarge the physical frontier only at selected interfaces, instead of assuming a bounded-width family already covers everything.

No all-count assertion above 9999. The [feedback-set compiler](https://github.com/eliottcassidy2000/each-problem/commit/3191b596f6ea69e84090cfaa5d9aa16cf6d51560) is complementary: it retains a different structural width. Archive lenses: [ordered slot pairing](https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This is an exact family inverse, not universal Chan–Pak coverage.
