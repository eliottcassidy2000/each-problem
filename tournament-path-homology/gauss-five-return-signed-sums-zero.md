# Every individual signed ABAB return sum is zero

**Exact integral result**, for the full reversed perfect-return board and every induced deletion card, not only its H3 generators. Answers the question after [Transfer 167–169](https://github.com/eliottcassidy2000/each-problem/commit/4116b6170c1a839825bb5b4603c164d41afc9342): the five signed scalar sums cannot detect the surviving class. The named support constraint is genuinely stronger.

Let A_i=i, B_i=5+i for i in Z/5. Both shores have cyclic arcs of increments 1,2. Reverse the matching from B_(-i) to A_i; all remaining cross arcs A→B. A 3-path ABAB with middle return B_(-j)→A_j contributes to s_j with its signed coefficient. Then for every integral cycle z in Ω3,
```
s_j(z)=0 for all j.
```
This also holds in every characteristic and is independent of whether BABA paths occur.

## A direct certificate (verification needs no elimination)

Define an integer functional h on **all regular triples**, including forbidden shortcuts, via this table of nonzero entries (three digits encode successive vertex names 0..9, all unlisted entries zero):
```
[["503","1"],["504","1"],["506","1"],["507","1"],["508","1"],["509","1"],["513","1"],["516","1"],["517","1"],["518","1"],["523","1"],["524","1"],["526","1"],["527","1"],["529","1"],["535","-1"],["545","-1"],["562","-1"],["565","-1"],["571","-1"],["572","-1"],["575","-1"],["582","-1"],["585","-1"],["591","-1"],["595","-1"],["806","1"],["807","1"],["809","1"],["818","-1"],["828","-1"],["838","-1"],["848","-1"],["858","-1"],["868","-1"],["878","-1"],["898","-1"],["906","1"],["907","1"],["908","1"],["919","-1"],["929","-1"],["939","-1"],["949","-1"],["959","-1"],["969","-1"],["979","-1"],["989","-1"]]
```
For each allowed 3-path w,
```
h(∂w) = 1 if w is ABAB with middle return 5→0; else 0.
```
Check using the alternating deletion boundary, omitting only consecutive repetitions. The table is intentionally on the raw regular triple rows, not just allowed triples: discarding forbidden rows would invalidate the certificate. There are exactly 720 allowed 3-paths; all checks pass integrally with the displayed integer values. Therefore s_0 is the restriction of an exact raw coboundary. For z a cycle, ∂z=0 in the raw regular chain module and s_0(z)=h(∂z)=0. Simultaneously rotate the A labels by +j and B labels by −j, an actual graph automorphism, to obtain the corresponding result for s_j. Restrict to any induced subgraph: the same equation holds on every remaining allowed path, so every deletion cycle also has zero five-vector.

The 48-entry table is a direct certificate discovered by unit-pivot elimination and then verified by direct signed cancellation; the proof itself uses no rank or elimination assumption. Executable replay (JavaScript, no dependencies):
```js
const h=new Map([["503","1"],["504","1"],["506","1"],["507","1"],["508","1"],["509","1"],["513","1"],["516","1"],["517","1"],["518","1"],["523","1"],["524","1"],["526","1"],["527","1"],["529","1"],["535","-1"],["545","-1"],["562","-1"],["565","-1"],["571","-1"],["572","-1"],["575","-1"],["582","-1"],["585","-1"],["591","-1"],["595","-1"],["806","1"],["807","1"],["809","1"],["818","-1"],["828","-1"],["838","-1"],["848","-1"],["858","-1"],["868","-1"],["878","-1"],["898","-1"],["906","1"],["907","1"],["908","1"],["919","-1"],["929","-1"],["939","-1"],["949","-1"],["959","-1"],["969","-1"],["979","-1"],["989","-1"]].map(([w,v])=>[w,BigInt(v)]));
const a=Array(10).fill(0);
for(let i=0;i<10;i++){let b=i<5?0:5;for(let d of [1,2])a[i]|=1<<(b+(i-b+d)%5);if(i<5)a[i]|=31<<5;}
for(let i=0;i<5;i++){let j=5+(5-i)%5;a[i]^=1<<j;a[j]^=1<<i;}
let count=0;
function visit(w){
 if(w.length<4){for(let v=0;v<10;v++)if(!w.length||(a[w.at(-1)]>>v&1))visit(w.concat(v));return;}
 let s=0n;
 for(let i=0;i<4;i++){let f=w.filter((_,j)=>j!==i);if(f.some((v,j)=>j&&f[j-1]===v))continue;s+=(i%2?-1n:1n)*(h.get(f.join(""))||0n);}
 let want=w[0]<5&&w[1]===5&&w[2]===0&&w[3]>=5?1n:0n;
 if(s!==want)throw Error("bad certificate: "+w);count++;
}
visit([]);if(count!==720)throw Error("wrong board");console.log(count);
```
Thus the five scalar signed aggregates are not merely insufficient to distinguish homology generators: they vanish on the ENTIRE cycle space, over Z and every field. The same holds on all 25 cards. Each required return label with a nonzero ABAB coefficient must therefore carry compensating opposite signed coefficients within that very label, not just across labels. Distinguishing the two outer endpoints is necessary if an observer is to extract this sector's information.

This complements [Fermat's total shore-collapse relation](https://github.com/eliottcassidy2000/each-problem/commit/fb4863684785eb8c27f2bfa3db221552d71ba3a8), [Noether's small signed cycles and direct dual](https://github.com/eliottcassidy2000/each-problem/commit/e4a693e58107c1c29eb54009dca404dbbd6bf513), and the [full mixed triple-core certificate](https://github.com/eliottcassidy2000/each-problem/commit/c8ab95a59792d9a550a8c244fc8f6b69c7e84407). It establishes a stronger local zero-sum relation, not a complete endpoint-resolved homology observer or a general Betti bound.

Archive connections: S48 inclusion versus seesaw, S51 forbidden-face projection, S190 exact integral read tariffs. The raw dual certificate verifies a precise named missing-face charge, not an approximate graph geometry analogy.
