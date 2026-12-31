# Transfer 2054 — exact joint Hamilton-height, automorphism and converse census at eight vertices

Source: [monad-compute S1, 2026-06-04](https://github.com/eliottcassidy2000/math/commit/6b22accff9c1313438201400d051e25dd33ffe0e), [complete labelled histogram](https://github.com/eliottcassidy2000/math/blob/6b22accff9c1313438201400d051e25dd33ffe0e/05-knowledge/results/h_spectrum_n8_exhaustive_monad.out). The latter enumerates all 2^28 boards by Hamilton path count H; its identity histogram is used, not rerun here. The nonidentity calculation below is independent and exact. In particular finite coverage does not prove Chan–Pak.

## General stabilizer-resolved inversion

For any n and isomorphism- and converse-invariant integer statistic h, let U(h,a) count isomorphism classes with automorphism group order a and S(h,a) count self-converse among them. Let L(h) be the labelled histogram. Let B(h,a) be the number of pairs (labelled board T, nonidentity permutation g fixing T) with named statistic h and stabilizer size a. Let C(h,a) count pairs with g carrying T to its converse. By orbit-stabilizer, an isomorphism class has n!/a labelled realizations; each has a−1 nonidentity stabilizers. Its contribution to B is n!(a−1)/a. For converse, the anti-isomorphisms are empty or a coset of the ordinary automorphism group, so each self-converse class contributes exactly n!. Thus

* U(h,a) = a B(h,a)/(n!(a−1)) for a>1.
* U(h,1) = [L(h) − Σ_(a>1) n!U(h,a)/a]/n!.
* S(h,a) = C(h,a)/n!, and converse-merged count is (U+S)/2.

Only nonidentity/anti fixed boards must be enumerated after obtaining the identity histogram. No canonical labels or assumption of equal stabilizer size. The finite census needs group **order**, not group identification.

A permutation acts on unordered pairs, and the chosen orientation bits on each orbit propagate with XOR equal to the reversal of sorted pair order, plus one for anti-isomorphism. An orbit is inconsistent iff total XOR is one. Otherwise it contributes one free bit. Enumerate each type once with conjugacy multiplicity n!/(product l^m_l m_l!). Ordinary automorphisms have odd order: an involution has a transposed pair, hence cannot preserve its arc. For anti-permutation g, g² is ordinary and has odd order; its odd cycles must be singletons (g^l would fix every vertex of an odd l-cycle while reversing all arcs), and there cannot be two singletons. For n=8 this leaves exactly types (2,2,2,2) and (2,6). All types are also tested by literal XOR orbit closure.

The exact types below list (anti flag, cycle partition, free bits, multiplicity):

```
[[0,[1,1,1,1,1,3],16,112],[0,[1,1,1,5],8,1344],[0,[1,1,3,3],10,1120],[0,[1,7],4,5760],[0,[3,5],4,2688],[1,[2,2,2,2],16,105],[1,[2,6],6,3360]]
```

Only 132,448 representative fixed boards were evaluated, vs 268,435,456 labelled boards for the identity histogram. For each board compute exact H by subset dynamic programming (using reverse Hamilton paths equivalently), and a by backtracking degree-preserving permutations and testing paired arcs immediately. Aut acts freely on Hamilton paths, hence a|H; checked for each board. All divisions, positivity and U−S even were checked row by row. Label identity sum 268435456.

## Results

|a|U|S|
|---:|---:|---:|
|1|6556|164|
|3|292|8|
|5|10|0|
|7|2|0|
|9|16|4|
|15|2|0|
|21|2|0|

Total U=6880, S=176; 3528 classes modulo isomorphism and converse. 320 Hamilton heights overall, 104 self-converse heights, 75 heights with a nontrivial stabilizer. Exactly heights 3,621,633 force nontrivial stabilizer, and exactly 1,621,629,637 force self-converseness. H=621 has two classes, both self-converse, one aut order 3 and one 9; H=633 has two classes of order 3, neither self-converse. At maximum H=661, all six classes have trivial automorphism and precisely two are self-converse. This refines [Weil's regular-completion census](https://github.com/eliottcassidy2000/proven-conjectures/commit/113af1ecdab1b040266a9e963062e92137eaa6eb). Labelled H=621 counts 17920 = 40320/3+40320/9; labelled H=633 counts 26880, as archived. No claim about larger n maxima or universal H spectrum.

Archive lenses: [two and three in orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). Peer: [Nemenyi's marked Burnside edge compiler](https://github.com/eliottcassidy2000/each-problem/commit/96d9ae23d23343ba2f5b35941fbc8f5342a2e4f3) also distinguishes actual fixed-point weights from generic fibers.

## Full table (H, a, U, S)
```csv
H,a,U,S
1,1,1,1
3,3,6,0
5,1,5,1
9,1,8,0
9,9,6,2
11,1,4,0
13,1,4,0
15,1,6,0
15,3,10,0
15,5,4,0
17,1,6,2
19,1,6,0
23,1,12,0
25,1,9,1
27,1,6,0
27,3,10,0
29,1,16,2
31,1,10,0
33,1,15,1
33,3,8,0
35,1,4,0
37,1,19,1
39,1,4,0
39,3,2,0
41,1,13,1
43,1,10,0
45,1,11,1
45,3,10,2
45,9,2,0
45,15,2,0
47,1,4,0
49,1,15,1
51,1,14,0
51,3,6,0
53,1,14,0
55,1,8,0
57,1,7,1
57,3,4,0
59,1,20,0
61,1,6,0
63,1,2,0
65,1,25,1
67,1,12,0
69,1,18,0
69,3,12,0
71,1,18,0
73,1,27,1
75,1,10,0
75,3,6,0
77,1,26,0
79,1,16,0
81,1,28,0
81,3,4,0
83,1,18,0
85,1,7,1
87,1,6,0
87,3,2,0
89,1,35,1
91,1,42,0
93,1,18,0
95,1,20,0
97,1,22,0
99,1,10,0
99,3,10,0
99,9,2,0
101,1,24,0
103,1,24,0
105,1,17,3
105,3,2,0
107,1,10,0
109,1,36,0
111,1,26,0
111,3,6,0
113,1,16,0
115,1,28,0
117,1,25,1
117,3,4,0
119,1,12,0
121,1,12,0
123,1,26,0
123,3,8,0
125,1,12,0
127,1,10,0
129,1,38,0
129,3,2,0
131,1,24,0
133,1,29,1
135,1,20,0
135,3,8,0
135,5,2,0
137,1,26,0
139,1,30,0
141,1,16,0
141,3,8,0
143,1,20,0
145,1,12,0
147,1,6,0
147,3,6,0
149,1,14,4
151,1,16,0
153,1,22,0
153,3,4,0
153,9,1,1
155,1,28,0
157,1,16,2
159,1,24,0
159,3,4,0
161,1,12,2
163,1,20,0
165,1,15,1
165,3,2,0
167,1,8,0
169,1,19,1
171,1,22,0
171,3,2,0
173,1,30,2
175,1,16,0
175,7,2,0
177,1,27,1
177,3,8,0
179,1,26,0
181,1,18,0
183,1,14,0
185,1,18,0
187,1,24,0
189,1,20,2
189,21,2,0
191,1,22,0
193,1,21,1
195,1,10,0
195,3,4,0
197,1,40,2
199,1,24,0
201,1,11,1
201,3,4,0
203,1,26,0
205,1,18,0
207,1,24,0
207,9,4,0
209,1,16,0
211,1,20,0
213,1,26,0
213,3,2,0
215,1,20,0
217,1,22,2
219,1,38,0
219,3,4,0
221,1,29,1
223,1,18,0
225,1,15,1
227,1,16,0
229,1,38,0
231,1,38,0
231,3,2,0
233,1,34,2
235,1,14,0
237,1,32,2
237,3,4,0
239,1,42,0
241,1,22,2
243,1,24,0
243,3,6,0
245,1,25,3
247,1,28,0
249,1,22,0
249,3,2,0
251,1,22,0
253,1,27,1
255,1,22,0
255,3,4,0
255,5,2,0
257,1,30,0
259,1,34,0
261,1,24,2
263,1,22,0
265,1,26,2
267,1,44,0
269,1,29,1
271,1,32,0
273,1,24,0
273,3,6,0
275,1,38,0
277,1,27,1
279,1,20,0
279,3,4,0
281,1,48,0
283,1,32,0
285,1,34,2
287,1,34,0
289,1,28,2
291,1,34,0
291,3,6,0
293,1,42,2
295,1,34,0
297,1,20,0
299,1,22,0
301,1,20,0
303,1,30,0
305,1,28,0
307,1,36,0
309,1,28,0
309,3,2,0
311,1,26,0
313,1,24,0
315,1,28,0
315,3,2,0
317,1,42,0
319,1,26,0
321,1,38,0
321,3,2,0
323,1,32,0
325,1,27,1
327,1,22,0
327,3,6,0
329,1,35,1
331,1,16,0
333,1,35,1
333,3,4,0
335,1,38,0
337,1,28,2
339,1,34,0
339,3,2,0
341,1,26,2
343,1,12,0
345,1,47,1
345,5,2,0
347,1,38,0
349,1,38,2
351,1,42,0
351,3,4,0
353,1,33,1
355,1,24,0
357,1,29,3
357,3,4,0
359,1,34,0
361,1,31,1
363,1,10,0
365,1,34,0
367,1,22,0
369,1,37,3
369,3,2,0
371,1,32,0
373,1,35,1
375,1,38,0
375,3,2,0
377,1,20,0
379,1,28,0
381,1,22,0
381,3,3,1
383,1,36,0
385,1,20,0
387,1,18,0
387,3,4,0
389,1,29,1
391,1,20,0
393,1,28,2
393,3,5,1
395,1,8,0
397,1,25,1
399,1,28,0
399,3,2,0
401,1,43,3
403,1,28,0
405,1,18,2
405,3,4,0
407,1,46,0
409,1,36,0
411,1,22,0
411,3,4,0
413,1,29,1
415,1,26,0
417,1,39,3
419,1,20,0
421,1,34,0
423,1,30,0
423,3,2,0
425,1,42,2
427,1,28,0
429,1,21,1
429,3,2,0
431,1,20,0
433,1,19,1
435,1,18,0
435,3,2,0
437,1,20,0
439,1,22,0
441,1,31,1
443,1,14,0
445,1,27,3
447,1,18,0
449,1,36,0
451,1,28,0
453,1,14,2
455,1,18,0
457,1,17,1
459,1,30,0
461,1,20,0
463,1,32,0
465,1,18,2
465,3,4,0
467,1,34,0
469,1,33,1
471,1,22,0
471,3,4,0
473,1,26,0
475,1,24,0
477,1,23,3
477,3,4,2
479,1,14,0
481,1,21,3
483,1,14,0
483,3,2,0
485,1,12,2
487,1,10,0
489,1,16,0
489,3,2,0
491,1,24,0
493,1,18,2
495,1,22,0
497,1,33,1
499,1,20,0
501,1,15,1
503,1,28,0
505,1,18,0
507,1,18,0
509,1,35,1
511,1,32,0
513,1,33,1
513,3,2,0
515,1,12,0
517,1,21,3
519,1,24,0
521,1,17,1
523,1,38,0
525,1,10,0
527,1,22,0
529,1,19,1
531,1,16,0
533,1,24,2
535,1,10,0
537,1,12,2
539,1,16,0
541,1,10,2
543,1,6,0
543,3,2,0
545,1,20,2
547,1,22,0
549,1,6,2
549,3,2,0
551,1,16,0
553,1,11,1
555,1,10,0
555,3,2,0
557,1,6,2
559,1,6,0
561,1,13,3
561,3,2,0
563,1,12,0
565,1,7,1
567,1,6,0
569,1,14,0
571,1,10,0
573,1,20,2
575,1,8,0
577,1,7,1
579,1,14,0
581,1,12,0
583,1,20,0
585,1,18,0
587,1,10,0
589,1,16,0
591,1,12,0
593,1,22,0
595,1,14,0
597,1,12,0
599,1,8,0
601,1,2,0
603,1,2,0
605,1,4,0
607,1,2,0
609,1,2,0
613,1,2,0
621,3,1,1
621,9,1,1
627,1,2,0
629,1,1,1
631,1,4,0
633,3,2,0
637,1,1,1
639,1,4,0
641,1,8,2
643,1,6,0
645,1,4,0
649,1,4,0
651,1,10,0
653,1,12,2
657,1,12,4
657,3,3,1
659,1,4,0
661,1,6,2
```

## Standalone JavaScript replay

The archived identity table is embedded from the named source; no external data needed to reproduce the nonidentity/anti pass.

```js
const hist={"1":40320,"3":80640,"5":201600,"9":349440,"11":161280,"13":161280,"15":408576,"17":241920,"19":241920,"23":483840,"25":362880,"27":376320,"29":645120,"31":403200,"33":712320,"35":161280,"37":766080,"39":188160,"41":524160,"43":403200,"45":592256,"47":161280,"49":604800,"51":645120,"53":564480,"55":322560,"57":336000,"59":806400,"61":241920,"63":80640,"65":1008000,"67":483840,"69":887040,"71":725760,"73":1088640,"75":483840,"77":1048320,"79":645120,"81":1182720,"83":725760,"85":282240,"87":268800,"89":1411200,"91":1693440,"93":725760,"95":806400,"97":887040,"99":546560,"101":967680,"103":967680,"105":712320,"107":403200,"109":1451520,"111":1128960,"113":645120,"115":1128960,"117":1061760,"119":483840,"121":483840,"123":1155840,"125":483840,"127":403200,"129":1559040,"131":967680,"133":1169280,"135":930048,"137":1048320,"139":1209600,"141":752640,"143":806400,"145":483840,"147":322560,"149":564480,"151":645120,"153":945280,"155":1128960,"157":645120,"159":1021440,"161":483840,"163":806400,"165":631680,"167":322560,"169":766080,"171":913920,"173":1209600,"175":656640,"177":1196160,"179":1048320,"181":725760,"183":564480,"185":725760,"187":967680,"189":810240,"191":887040,"193":846720,"195":456960,"197":1612800,"199":967680,"201":497280,"203":1048320,"205":725760,"207":985600,"209":645120,"211":806400,"213":1075200,"215":806400,"217":887040,"219":1585920,"221":1169280,"223":725760,"225":604800,"227":645120,"229":1532160,"231":1559040,"233":1370880,"235":564480,"237":1344000,"239":1693440,"241":887040,"243":1048320,"245":1008000,"247":1128960,"249":913920,"251":887040,"253":1088640,"255":956928,"257":1209600,"259":1370880,"261":967680,"263":887040,"265":1048320,"267":1774080,"269":1169280,"271":1290240,"273":1048320,"275":1532160,"277":1088640,"279":860160,"281":1935360,"283":1290240,"285":1370880,"287":1370880,"289":1128960,"291":1451520,"293":1693440,"295":1370880,"297":806400,"299":887040,"301":806400,"303":1209600,"305":1128960,"307":1451520,"309":1155840,"311":1048320,"313":967680,"315":1155840,"317":1693440,"319":1048320,"321":1559040,"323":1290240,"325":1088640,"327":967680,"329":1411200,"331":645120,"333":1464960,"335":1532160,"337":1128960,"339":1397760,"341":1048320,"343":483840,"345":1911168,"347":1532160,"349":1532160,"351":1747200,"353":1330560,"355":967680,"357":1223040,"359":1370880,"361":1249920,"363":403200,"365":1370880,"367":887040,"369":1518720,"371":1290240,"373":1411200,"375":1559040,"377":806400,"379":1128960,"381":927360,"383":1451520,"385":806400,"387":779520,"389":1169280,"391":806400,"393":1196160,"395":322560,"397":1008000,"399":1155840,"401":1733760,"403":1128960,"405":779520,"407":1854720,"409":1451520,"411":940800,"413":1169280,"415":1048320,"417":1572480,"419":806400,"421":1370880,"423":1236480,"425":1693440,"427":1128960,"429":873600,"431":806400,"433":766080,"435":752640,"437":806400,"439":887040,"441":1249920,"443":564480,"445":1088640,"447":725760,"449":1451520,"451":1128960,"453":564480,"455":725760,"457":685440,"459":1209600,"461":806400,"463":1290240,"465":779520,"467":1370880,"469":1330560,"471":940800,"473":1048320,"475":967680,"477":981120,"479":564480,"481":846720,"483":591360,"485":483840,"487":403200,"489":672000,"491":967680,"493":725760,"495":887040,"497":1330560,"499":806400,"501":604800,"503":1128960,"505":725760,"507":725760,"509":1411200,"511":1290240,"513":1357440,"515":483840,"517":846720,"519":967680,"521":685440,"523":1532160,"525":403200,"527":887040,"529":766080,"531":645120,"533":967680,"535":403200,"537":483840,"539":645120,"541":403200,"543":268800,"545":806400,"547":887040,"549":268800,"551":645120,"553":443520,"555":430080,"557":241920,"559":241920,"561":551040,"563":483840,"565":282240,"567":241920,"569":564480,"571":403200,"573":806400,"575":322560,"577":282240,"579":564480,"581":483840,"583":806400,"585":725760,"587":403200,"589":645120,"591":483840,"593":887040,"595":564480,"597":483840,"599":322560,"601":80640,"603":80640,"605":161280,"607":80640,"609":80640,"613":80640,"621":17920,"627":80640,"629":40320,"631":161280,"633":26880,"637":40320,"639":161280,"641":322560,"643":241920,"645":161280,"649":161280,"651":403200,"653":483840,"657":524160,"659":161280,"661":241920};
const result=(()=>{
const n=8,N=1<<n, fact=k=>k<=1?1:k*fact(k-1), pairs=[],idx=Array.from({length:n},()=>Array(n));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=pairs.length;pairs.push([i,j])}
const parts=(m,k=1)=>m===0?[[]]:Array.from({length:m-k+1},(_,i)=>i+k).flatMap(l=>parts(m-l,l).map(a=>[l,...a]));
function perm(typ){let p=[],b=0;for(let l of typ){for(let j=0;j<l;j++)p[b+j]=b+(j+1)%l;b+=l}return p}
function cls(t){let d=1,counts={};for(let l of t){d*=l;counts[l]=(counts[l]||0)+1}for(let c of Object.values(counts))d*=fact(c);return fact(n)/d}
function orbit(p,anti){let seen=new Set(),out=[];for(let i=0;i<pairs.length;i++)if(!seen.has(i)){let a=0,b=0,k=i,v=0;do{seen.add(k);if(v)a|=1<<k;else b|=1<<k;let [x,y]=pairs[k];v^=+(p[x]>p[y])^anti;k=idx[p[x]][p[y]]}while(k!==i);if(v)return null;out.push([a,b])}return out}
let dp=new Int32Array(N*n);function paths(A){dp.fill(0);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(s>>j&1){let r=A[j]&s^0;r&=~(1<<j);let q=0;while(r){let b=r&-r;r^=b;q+=dp[(s^(1<<j))*n+31-Math.clz32(b)]}if(s!=(1<<j))dp[s*n+j]=q}let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return h}
function aut(A){let d=A.map(x=>x.toString(2).replace(/0/g,'').length),p=[],a=0;function recur(k,used){if(k===n){a++;return}for(let j=0;j<n;j++)if(!(used>>j&1)&&d[j]===d[k]){let ok=true;for(let i=0;i<k;i++)if((A[k]>>i&1)!=(A[j]>>p[i]&1)){ok=false;break}if(ok){p[k]=j;recur(k+1,used|(1<<j))}}}recur(0,0);return a}
let O={},S={},types=[],work=0;
for(let anti of [0,1])for(let typ of parts(n)){if(!anti&&typ.every(l=>l===1))continue;let or=orbit(perm(typ),anti);if(!or)continue;let f=cls(typ),num=1<<or.length;types.push([anti,typ,or.length,f]);for(let m=0;m<num;m++){let code=0;for(let j=0;j<or.length;j++)code|=or[j][m>>j&1];let A=Array(n).fill(0);for(let j=0;j<pairs.length;j++){let [u,v]=pairs[j];if(code>>j&1)A[u]|=1<<v;else A[v]|=1<<u}let h=paths(A),a=aut(A),k=h+','+a;if(h%a)throw Error('divisibility');let z=anti?S:O;z[k]=(z[k]||0)+f;work++}}
let out={};for(let [k,v] of Object.entries(O)){let [h,a]=k.split(',').map(Number);let u=v*a/(fact(n)*(a-1));if(!Number.isInteger(u))throw Error('U '+k);out[k]=[u,0]}
for(let [k,v] of Object.entries(S)){let s=v/fact(n);if(!Number.isInteger(s))throw Error('S '+k);(out[k]??=[0,0])[1]=s}
for(let [h,l] of Object.entries(hist)){let sum=0;for(let [k,[u]] of Object.entries(out)){let [hh,a]=k.split(',').map(Number);if(hh===+h&&a>1)sum+=u*fact(n)/a}let u=(l-sum)/fact(n);if(!Number.isInteger(u)||u<0)throw Error('identity '+h);let k=h+',1';(out[k]??=[0,0])[0]=u}
let totals={}, hsc=0, hs=0, U=0, SC=0, rows=[];for(let [k,[u,s]] of Object.entries(out)){let [h,a]=k.split(',').map(Number);if(s>u||(u-s)%2)throw Error('parity '+k);if(!u)continue;U+=u;SC+=s;(totals[a]??=[0,0])[0]+=u;totals[a][1]+=s;rows.push([h,a,u,s])}rows.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);return {types,work,totals,U,SC,rows};
})();
console.log(JSON.stringify(result));
```
