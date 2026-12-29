# Exact local self-loop orbit counts at orders 8, 9 and 10

Transfer 1229, [Opus S217](https://github.com/eliottcassidy2000/math/commit/de29fcdcbedcba3e735a819063da71fb1504bdbf), is the archived complete n=9 local edge computation: E_9=3,380,751, and a separate simple self-loop report of 44,447. The latter must not be conflated with marked loop-orbit mass. The recent [pure-eight and mixed six-plus-three support correction](https://github.com/eliottcassidy2000/each-problem/commit/bcb84837b7823fb683319eded2f357f12749084c) enables an exact finite completion of the local self-loop ORBIT count, without a full order-ten class enumeration.

**Results.** Let F count twin loop orbits, L unordered physical loop orbits (identifying the flip orientation), and S directed marked arc-loop orbits. The exact numbers are:
|n|F|four-module|six-module|eight-module|mixed 6+3|ten-cycle|L|S|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|8|3040|48|4|4|0|0|3096|3152|
|9|54256|296|12|8|4|0|54576|54896|
|10|1716608|3040|48|16|16|6|1719734|1722860|

The archived exact E_8 and E_9, together with T_8=188288 and T_9=6847200 (directed total arc-orbit mass), give the nonloop extra unordered physical edge-orbit count
```
M_8 = (T_8-2 E_8-S_8)/2 = 1407,
M_9 = (T_9-2 E_9-S_9)/2 = 15401.
```
This resolves the earlier self-loop fence at order nine and provides an exact self/nonloop split of the archived edge count. At order ten, T_10=437069312 and the previous W_10=2626176 yield
```
217016682 <= E_10 <= 217673226,
```
using E=(T-S)/2-M, 0<=M<=W/4. We do not claim an exact E_10.

## Why the finite banks exhaust all loops

For any marked flip loop a realizing permutation π satisfying πT=T^e has precisely one even vertex cycle, e antipodal in that cycle, with all other cycles odd. A length-two even cycle forces twins. For support<=10, the non-twin possibilities not already covered by a four- or six-cycle module are a lone eight-cycle, a (6,3) mixture, and a lone ten-cycle at n=10. The lone ten-cycle has five independent unordered edge orbits and contributes six further unordered marked loop classes, as checked below. The other candidates (4,3), (4,5), (4,3,3) are four-modules since gcd(4,odd cycle)=1, and the case of (6,3) is already isolated. No even cycle length>10 can occur.

The earlier unique 4-, 6-, 8-module classification supplies F_(n-2), F_(n-4), 4F_(n-6), all disjoint. The previous mixed-sector note produces 48 new masks for nine internal vertices; each has no proper module containing e. We now compare them under the FULL uncolored marked isomorphism action (including swapping the two orientations of the marked edge). They still give four classes:
- representative 19495655576, 12 masks
- representative 45265459352, 12 masks
- representative 21123324120, 12 masks
- representative 46893127896, 12 masks
At n=10 add a single vertex with independently uniform incidence to the six-support and three-support, four choices. For each of the four colored founders these are all possible external configurations. Exact marked isomorphism comparisons give sixteen distinct uncolored classes, with representative masks
```
1170649133208, 29757951455384, 1463252234648, 30050554556824, 5018939830424, 33606242152600, 5311542931864, 33898845254040, 1213734105304, 29801036427480, 1506337206744, 30093639528920, 5062024802520, 33649327124696, 5354627903960, 33941930226136
```
All sixteen remain disjoint from every smaller marked-module family, by restricting any purported module of size <=8 containing the edge to the induced nine-site core. The seven-site previous S count 324 is recovered from the older L=296+12+2=310 via S=2L-F.

## Ten-cycle bank

For π=(0 1 2 3 4 5 6 7 8 9), e={0,5}, the signed orbit bank has 32 masks. Eight contain a twin marked pair and the other 24 have no proper module containing e. Compare by arbitrary marked isomorphism, allowing exchange of T,T^e. Exactly six classes remain, each with four masks:
- 549568992 (4 masks)
- 283611599304 (4 masks)
- 2341365959076 (4 masks)
- 9967054931298 (4 masks)
- 12307871321382 (4 masks)
- 12590933351694 (4 masks)
They are disjoint from the smaller module banks by the proper-module test. Explicit comparison of these six with the sixteen n=10 mixed classes, aligning the marked edge as a set even when its labels change, gives zero overlaps. This completes the finite exhaustiveness, with no assumption of unique externally marked color groups at n=10.

### Independent replay details

Use the signed orbit generator and module scanner from [the previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/bcb84837b7823fb683319eded2f357f12749084c), with bank(10,[1,2,3,4,5,6,7,8,9,0],[0,5]); all masks are <=2^45 and exact in Number. For checking equivalences among the mixed and single-cycle masks an exact score-compatible isomorphism backtracker suffices. This version allows two different marked pairs and preserves them as sets.
```js
function equivalent(n,x,y,e,f){
 let idx=Array.from({length:n},()=>Array(n).fill(-1)),t=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)idx[i][j]=idx[j][i]=t++;
 let A=(x,i,j)=>(Math.floor(x/2**idx[i][j])%2)^(i>j?1:0);
 let scores=x=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:A(x,i,j)).reduce((s,v)=>s+v,0));
 let test=(x,y)=>{
  let sx=scores(x),sy=scores(y),map=Array(n).fill(-1),used=0;
  let opt=sx.map((s,i)=>sy.map((z,j)=>({z,j})).filter(({z,j})=>s===z&&e.includes(i)===f.includes(j)).map(a=>a.j));
  let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>opt[i].length-opt[j].length);
  function rec(k){if(k===n)return true;let i=order[k];for(let j of opt[i])if(!(used>>j&1)&&order.slice(0,k).every(u=>A(x,i,u)===A(y,j,map[u]))){used|=1<<j;map[i]=j;if(rec(k+1))return true;used^=1<<j;map[i]=-1}return false}
  return rec(0)
 };
 let v=2**idx[f[0]][f[1]],yflip=Math.floor(y/v)%2?y-v:y+v;
 return test(x,y)||test(x,yflip)
}
```
Group all 48 new mixed masks at n=9 using equivalent(9,x,y,[0,3],[0,3]); for n=10 inflate the four representatives by the four exterior bit pairs (u,v) and compare using the same marked pair. Group the 24 new ten-cycle masks using [0,5], then compare the six resulting representatives to the sixteen other representatives with marks [0,5] and [0,3]. The counts and all comparisons above are exact.

## Twin count by pointed Burnside

Independently replayed F_(2..10):
```
1, 2, 4, 12, 48, 296, 3040, 54256, 1716608.
```
Use F_n=P_(n−1), permutations of the n−2 unmarked vertices of odd cycle lengths λ, and one fixed marked vertex adjoined to λ. Sum 2^B/z_λ over partitions, where B counts unordered edge orbits. For ordinary total T_n instead sum 2^B binom(number of fixed vertices,2)/z_λ with no added mark. This yields T_8,T_9,T_10 above.

Finally S=2L-F exactly: reversal acts as an involution on directed arc-loop orbits, and a fixed orbit requires a realizing permutation stabilizing e setwise. Since it must reverse the endpoints, e belongs to a vertex 2-cycle, hence a twin. Conversely every twin gives a fixed orbit. Every nontwin unordered line therefore comprises two directed orbits. This distinguishes number of vertices possessing self-loops, simple loop count, and marked mass.

## Archive links
- [November sheafification audit](https://github.com/eliottcassidy2000/math/commit/2a3f0dae2cc7cb851786a5d7f357d3eb7f1cdc66) separates multiplicity conventions before transferring counts; we do likewise for L and S.
- [July Borsuk–Ulam involution audit](https://github.com/eliottcassidy2000/math/commit/59adc8223c1b90a7201fbc5c0e48a7b21ccbf4da) shows that fixed points of the wrong involution cannot be used in a symmetry argument. Here the reversal action on marked arcs is the actual one.
- [March four-region staircase](https://github.com/eliottcassidy2000/math/commit/698187d925c7dc18a2e4b9d171af1df3d622a0c0) keeps boundary wire regions separate; the mixed six-plus-three pattern similarly carries two independent exterior port bits.
- Peer [Weil's all-order restricted self-converse height theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8d94da7d74979a42dbc7d9058e17614c38797adf) uses a complete bounded bank of anti-involution masks; here the permitted support types give a complete bounded witness bank for loops rather than height exclusion.
