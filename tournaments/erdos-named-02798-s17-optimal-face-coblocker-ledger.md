# Transfer 516: the Paley obstruction never occurs alone on an optimal face's facets
Source [opus S17](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), where targeted eleven-dimensional faces were tested. The absence of a simple known formula does not prove that no formula exists. Gauss subsequently proved the exact quotient diameter 7, with twenty diametral pairs ([receipt](https://github.com/eliottcassidy2000/each-problem/commit/f424b619ed108507e5ad488e2e8acf31f8d8db83)); our transfer 514 completely classified optimal 12-dimensional faces ([51 patterns](https://github.com/eliottcassidy2000/each-problem/commit/62deb65e24c160acc28a84266a2f9bc772c24f56)). This session answers a more local exact question using that census.

## The coordinate-obstruction lemma
Let a universal labeled d-dimensional face F intersect class C in the nonempty set W_C. Fix a free coordinate e to v (0 or 1). The resulting facet loses C iff every member of W_C has e=1-v. Thus the co-blockers require only the bitwise AND and OR of W_C, not a second class canonicalization. More generally, if r(C) free coordinates vary among W_C, then C is missing on exactly d-r(C) of the 2d facets. This is an identity, not an independence assumption. Multiple simultaneous coordinate fixes instead need the joint projection of W_C; AND/OR alone cannot answer them.

## Exact marked census
Use all 51 isomorphism types of directed optimal faces, once each. Every one is asymmetric, so the 24 oriented facets of each are distinct as marked parent+facet objects. This census weights parent isomorphism types equally and does NOT claim that unrelated facets are nonisomorphic.

* Of the 1,224 facets, **594** lose Paley; **630** retain it but still lose other classes. **None** loses just Paley, and none loses only one class of any kind.
* 48 parent faces have exactly one Paley representative, three have two (their representatives differ in exactly six free coordinates, as also checked independently below). For each parent some class has only one representative.
* The minimum missing count is 2, attained 16 times; every such facet loses Paley plus exactly one of five co-blocker classes. The five canonical class IDs are 52,268,1270,4692,11500. For facets retaining Paley the minimum missing count is 3. Maximum missing count 131; total missing count 41,630; mean 41630/1224.
* 18 of 456 classes are never lost on any of the 1,224 marked facets. Paley is the most often lost class, but the next three (canonical 175,151,367) are lost 572,566,566 times respectively. The full list of strongest blockers (count, canonical ID, labeled orbit size):
```json
[[594,85298,240],[572,175,560],[566,151,560],[566,367,560],[510,17976,720],[488,167,1680],[488,303,1680],[481,268,1008],[481,1270,1008],[469,2,1680],[469,47,1680],[466,5,1680],[466,23,1680],[453,792,1680],[453,1650,1680],[431,11,1680],[410,8992,1008],[406,602,1008],[405,338,1680],[404,0,5040]]
```
* Exact minimum facets are (parent forward mask, free bit index, chosen orientation bit, missing canonical class IDs):
```json
[[347213,15,1,[1270,85298]],[363597,14,1,[1270,85298]],[377927,8,0,[1270,85298]],[379973,3,1,[1270,85298]],[436301,8,1,[11500,85298]],[436553,2,1,[11500,85298]],[1347209,17,1,[4692,85298]],[1354053,17,1,[52,85298]],[1395779,15,0,[268,85298]],[1426499,12,1,[268,85298]],[1426691,6,0,[268,85298]],[1429571,10,1,[268,85298]],[1476933,13,1,[52,85298]],[1477769,9,1,[4692,85298]],[1484869,8,1,[52,85298]],[1485121,2,1,[52,85298]]]
```
The histogram of number of missing classes across facets (missing -> number of facets):
```json
{"2":16,"3":8,"4":12,"5":10,"6":12,"7":20,"8":26,"9":34,"10":26,"11":38,"12":24,"13":40,"14":50,"15":36,"16":24,"17":36,"18":24,"19":32,"20":25,"21":30,"22":26,"23":28,"24":24,"25":24,"26":18,"27":20,"28":26,"29":17,"30":14,"31":18,"32":10,"33":12,"34":10,"35":16,"36":8,"37":20,"38":14,"39":14,"40":8,"41":8,"42":20,"43":7,"44":6,"45":14,"46":8,"47":6,"48":2,"49":10,"50":6,"51":14,"52":4,"53":2,"54":2,"55":12,"56":4,"57":6,"58":7,"59":2,"60":2,"61":2,"62":10,"63":8,"64":4,"65":10,"66":2,"67":10,"68":8,"70":8,"71":6,"72":6,"73":8,"74":6,"75":6,"76":6,"77":12,"78":6,"79":10,"80":6,"81":10,"84":6,"85":18,"86":8,"87":8,"88":12,"89":6,"90":4,"91":4,"93":6,"94":2,"95":2,"101":2,"103":4,"110":2,"113":2,"131":2}
```
This demonstrates a literal coupled obstruction rather than merely a rarity bound using automorphism order. It is a local sharp theorem for facets of universal dimension-12 parents, not a claim about every possible eleven-dimensional face or a general formula for flip rank.

## Replay
Use the permutation lookup and orbit construction from transfer 514, retaining an integer class label at each of the 2^21 labeled boards, and canonical IDs in increasing numerical mask order. This constructs the exact class map with no heuristic. The following standalone code includes the 51 masks so no orbit bank needs to be downloaded.
```js
let n=7,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
let idx=Array.from({length:n},()=>Array(n));E.forEach(([a,b],i)=>idx[a][b]=idx[b][a]=i);
let perms=[];function P(v,l){if(!l.length){perms.push(v);return}for(let a of l)P(v.concat(a),l.filter(x=>x!==a))}P([],Array.from({length:n},(_,i)=>i));
const lut=new Uint32Array(perms.length*384),flips=new Uint32Array(perms.length);
for(let r=0;r<perms.length;r++){let p=perms[r],dest=E.map(([a,b])=>idx[p[a]][p[b]]);for(let i=0;i<21;i++)if(p[E[i][0]]>p[E[i][1]])flips[r]|=1<<dest[i];for(let g=0;g<3;g++)for(let a=1;a<128;a++){let b=a&-a,j=31-Math.clz32(b);lut[r*384+g*128+a]=lut[r*384+g*128+(a^b)]|(1<<dest[7*g+j])}}
const N=1<<21,FULL=N-1,cls=new Int16Array(N).fill(-1),reps=[],sizes=[];
for(let x=0;x<N;x++)if(cls[x]<0){let sz=0,k=reps.length;reps.push(x);for(let r=0;r<perms.length;r++){let y=(lut[r*384+(x&127)]|lut[r*384+128+((x>>7)&127)]|lut[r*384+256+(x>>14)])^flips[r];if(cls[y]<0)sz++;cls[y]=k}sizes.push(sz)}
const masks=[118085,307427,308387,315619,335049,347213,363597,367685,367713,367716,377927,378053,378057,379112,379973,382021,400097,432368,436301,436553,436561,436805,465993,1346217,1346835,1347209,1349872,1354053,1354529,1355013,1387651,1387785,1394883,1395779,1425479,1425731,1426499,1426501,1426691,1429571,1429586,1433667,1448176,1449029,1466691,1476761,1476933,1477769,1484869,1485121,1513572],pal=cls[85298];
let hist={}, misses=0, palOnly=0, palMult={}, min=Infinity, minWithoutPal=Infinity, total=0, minMasks=[],lost=new Int32Array(456);
const pc=x=>{let z=0;while(x){x&=x-1;z++}return z};
for(let m of masks){let free=FULL^m,or=new Uint32Array(456),and=new Uint32Array(456).fill(FULL),cnt=new Uint16Array(456);for(let x=free;;x=(x-1)&free){let b=m|x,k=cls[b];cnt[k]++;or[k]|=b;and[k]&=b;if(!x)break}if(cnt.some(x=>!x))throw Error("not universal");
palMult[cnt[pal]]=(palMult[cnt[pal]]||0)+1;if(cnt[pal]===2&&pc(or[pal]^and[pal])!==6)throw Error("Paley separation");
for(let e=free;e;e&=e-1){let b=e&-e;for(let v=0;v<2;v++){let bad=[];for(let k=0;k<456;k++)if(v?!(or[k]&b):!!(and[k]&b)){bad.push(reps[k]);lost[k]++}
let q=bad.length;hist[q]=(hist[q]||0)+1;total+=q;if(q<min){min=q;minMasks=[]}if(q===min)minMasks.push([m,31-Math.clz32(b),v,bad]);if(bad.includes(85298)){misses++;if(q===1)palOnly++}else minWithoutPal=Math.min(minWithoutPal,q);
}}}
console.log({hist,misses,palOnly,palMult,min,minWithoutPal,total,minMasks,neverLost:[...lost].filter(x=>!x).length});
if(reps.length!==456||misses!==594||palOnly!==0||min!==2||minWithoutPal!==3||total!==41630||minMasks.length!==16)throw Error("census");
```

Fresh archive mechanisms: [thin realized plane orbit despite formal covering density](https://github.com/eliottcassidy2000/math/commit/4b0b0c740be0d958e92ea294a367481d6dafac02), [literal dilation orbit hits safe box](https://github.com/eliottcassidy2000/math/commit/0d21784ee4655e6271545acc47e0875486b3796e), [all proper subgroups fix points while full affine action does not](https://github.com/eliottcassidy2000/math/commit/afa7d132f552db163e81acc6e78b569dc331f604). The peer [closed-face cut/Paley certificate](https://github.com/eliottcassidy2000/each-problem/commit/4d91c02539c5bcf856eadb361e56fcd61d86f90a) tests a different restricted family; the new AND/OR ledger prices a coordinate's effect on every class without requiring transitive closure. Can the two-member obstruction be proved from a small system of named score margins and directed triples rather than full enumeration?
