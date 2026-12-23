# A 3-free physical third-cover ×7 repair (S6028)

[Archive source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/third_cover_binary_tilings_20261117/README.md) provides a third-cover match but both lower H and P(2) are divisible by 3. Here we remove that particular hereditary obstruction with explicit **3-free** physical arms. We do not yet remove every common prime, so these are not prime-generating witnesses.

## Result

There exist ordinal arms L,U of exactly 1917 vertices each, with
P_U(j)=7P_L(j), j=1,2,3, but not j=4, and 3∤H(L)P_L(2).
A second pair, orders 3362,3366, confines the common prime support of H(L),P_L(2) to exactly {5,7,11,13,17}. The first pair's common support is {5,7,11,13,17,19,23,29,31,37,41}. This improves the archived 3-obstruction without claiming full primitiveness.

For both pairs, use TT₂ as the common arm for each of two successive C₃ wraps with a singleton. The archived color-consumption law guarantees exact factor 7 after two wraps. Furthermore each lower new H=3P(2)−H is nonzero modulo 3 whenever its predecessor is. Thus the factor-three obstruction is absent throughout this particular physical chain. The other common factors still force divisibility at the first wrap, so a prime lower output is not established. The third wrap fails at H as in the archive, because the q=4 scaling fails (first pair's signed 7-valuation difference at q=4 is −1; second −20).

## Compressed literal witnesses

Each row contains signed integer multiplicity z, outgoing bit masks A of a physical factor, and its exact P(1),P(2),P(3),P(4). Put −z copies in L for negative z and z copies in U for positive z; use ordinal sums. The search sampled 25000 boards of orders 6–10, plus small types, filtered H not divisible by 3 and smooth cover factors, retaining 161 distinct profile triples. Integer valuation elimination found a relation; randomized pivot selection gave the following exact modest integer certificate. The search is not needed to trust the result.

First pair:
```json
[{"z":-1,"A":[0],"p":[1,2,3,4]},{"z":-5,"A":[8,1,3,6],"p":[5,32,117,320]},{"z":13,"A":[24,1,3,6,14],"p":[11,100,465,1544]},{"z":-6,"A":[30,36,48,38,42,1],"p":[37,352,1917,7552]},{"z":7,"A":[20,21,40,35,12,19],"p":[41,416,2241,8576]},{"z":1,"A":[58,24,43,48,36,2],"p":[23,272,1647,6848]},{"z":-1,"A":[54,16,34,7,44,10],"p":[31,328,1863,7456]},{"z":17,"A":[52,29,48,53,32,2],"p":[17,224,1449,6272]},{"z":18,"A":[30,52,8,34,12,21],"p":[25,304,1809,7360]},{"z":-25,"A":[30,32,18,6,42,13],"p":[29,320,1845,7424]},{"z":-7,"A":[22,72,74,33,14,87,25],"p":[121,1496,9699,43984]},{"z":-12,"A":[66,64,59,35,75,19,44],"p":[65,1036,7659,37400]},{"z":-7,"A":[42,8,11,48,71,22,47],"p":[67,1040,7665,37408]},{"z":-14,"A":[60,65,50,54,34,2,61],"p":[47,868,6837,34568]},{"z":6,"A":[32,61,113,101,9,80,19],"p":[71,1012,7293,35624]},{"z":-1,"A":[64,181,65,167,13,85,26,117],"p":[187,3808,34443,199552]},{"z":-22,"A":[112,85,1,103,76,86,132,63],"p":[289,4480,36225,200704]},{"z":7,"A":[194,132,193,119,39,199,146,24],"p":[323,5096,40851,222368]},{"z":-6,"A":[42,96,43,242,71,144,165,23],"p":[497,7040,52065,267392]},{"z":9,"A":[72,117,241,166,169,1,56,99],"p":[265,4600,38745,216160]},{"z":16,"A":[170,84,161,230,109,2,37,114],"p":[341,5408,43173,233216]},{"z":22,"A":[128,69,217,99,235,199,1,74],"p":[115,2560,25155,156160]},{"z":-8,"A":[16,97,35,7,174,9,189,47],"p":[253,4000,33165,187648]},{"z":-7,"A":[32,177,59,131,201,152,175,5],"p":[245,4160,34965,197120]},{"z":11,"A":[94,76,72,64,238,143,160,15],"p":[119,2720,26775,164864]},{"z":-14,"A":[46,120,202,112,69,20,33,123],"p":[301,5152,42237,230656]},{"z":6,"A":[238,32,74,242,199,212,130,6],"p":[169,3160,28665,170464]},{"z":-14,"A":[116,213,104,195,140,218,16,69],"p":[335,5408,43263,233600]},{"z":-3,"A":[144,37,233,195,14,89,147,50],"p":[517,7360,54405,278272]},{"z":-7,"A":[84,85,48,55,64,19,172,63],"p":[169,3496,32121,188704]},{"z":-15,"A":[244,93,184,97,232,194,4,74],"p":[391,5824,44919,238336]},{"z":21,"A":[138,140,193,228,47,199,147,16],"p":[403,5920,45315,239488]},{"z":-6,"A":[216,165,41,18,166,73,30,108],"p":[605,8216,58941,295520]},{"z":1,"A":[172,189,16,4,201,156,175,12],"p":[53,1640,19125,130208]},{"z":-10,"A":[122,236,25,208,130,220,20,69],"p":[371,5624,44019,235616]},{"z":-7,"A":[24,149,217,146,32,15,187,49],"p":[205,3808,33453,192640]},{"z":5,"A":[178,120,179,181,32,128,61,82],"p":[143,3080,29295,176288]},{"z":17,"A":[252,1,66,86,38,142,50,94],"p":[329,4784,37449,204224]},{"z":8,"A":[252,201,242,84,2,218,16,88],"p":[119,2552,25047,155744]},{"z":6,"A":[192,157,113,245,65,19,162,52],"p":[259,4624,38979,217024]},{"z":4,"A":[222,132,64,6,110,207,10,92],"p":[77,1904,20349,133952]},{"z":14,"A":[62,204,224,244,230,66,129,33],"p":[301,4960,40365,221056]},{"z":1,"A":[248,17,123,242,96,130,162,22],"p":[247,4144,34839,196672]},{"z":-36,"A":[214,136,250,113,130,211,18,72],"p":[155,3200,29835,177920]},{"z":-1,"A":[74,136,163,68,143,219,150,9],"p":[245,4256,36261,204800]},{"z":-13,"A":[190,212,48,118,32,2,53,124],"p":[91,2176,22491,144256]},{"z":-8,"A":[212,49,146,55,32,69,30,122],"p":[323,5336,43011,232928]},{"z":25,"A":[70,120,178,181,193,145,172,3],"p":[493,7168,53613,275968]},{"z":21,"A":[156,213,32,86,164,75,149,44],"p":[335,5600,45135,243200]}]
```

Second pair (restricted common-prime support):
```json
[{"z":-51,"A":[48,89,243,245,128,18,177,35],"p":[97,2368,24273,153472]},{"z":48,"A":[118,36,80,119,34,4,50],"p":[11,400,4185,24704]},{"z":-225,"A":[0],"p":[1,2,3,4]},{"z":14,"A":[98,96,91,227,107,196,0,87],"p":[65,2072,22977,149600]},{"z":14,"A":[194,132,193,119,39,199,146,24],"p":[323,5096,40851,222368]},{"z":-4,"A":[216,165,41,18,166,73,30,108],"p":[605,8216,58941,295520]},{"z":46,"A":[228,137,162,197,79,218,6,80],"p":[455,6512,48807,253760]},{"z":-9,"A":[162,40,243,21,67,24,171,58],"p":[289,4840,39825,219424]},{"z":-10,"A":[64,181,65,167,13,85,26,117],"p":[187,3808,34443,199552]},{"z":28,"A":[30,32,18,6,42,13],"p":[29,320,1845,7424]},{"z":-29,"A":[102,44,120,129,107,200,10,87],"p":[425,6272,47817,250880]},{"z":13,"A":[24,149,217,146,32,15,187,49],"p":[205,3808,33453,192640]},{"z":29,"A":[32,61,113,101,9,80,19],"p":[71,1012,7293,35624]},{"z":13,"A":[150,376,266,273,228,461,397,270,17],"p":[1763,30940,272025,1616792]},{"z":-10,"A":[170,84,161,230,109,2,37,114],"p":[341,5408,43173,233216]},{"z":-16,"A":[70,120,178,181,193,145,172,3],"p":[493,7168,53613,275968]},{"z":-5,"A":[46,120,202,112,69,20,33,123],"p":[301,5152,42237,230656]},{"z":16,"A":[32,177,59,131,201,152,175,5],"p":[245,4160,34965,197120]},{"z":-48,"A":[214,136,250,113,130,211,18,72],"p":[155,3200,29835,177920]},{"z":17,"A":[0,1,51,39,11,19],"p":[5,128,1053,5120]},{"z":-8,"A":[238,32,74,242,199,212,130,6],"p":[169,3160,28665,170464]},{"z":-35,"A":[230,376,18,117,97,324,260,382,29],"p":[1015,20240,195525,1246720]},{"z":25,"A":[2,368,195,391,141,221,409,259,53],"p":[1261,24752,232023,1436224]},{"z":-18,"A":[110,488,234,256,399,344,408,41,133],"p":[1247,23920,223245,1384928]},{"z":10,"A":[138,140,193,228,47,199,147,16],"p":[403,5920,45315,239488]},{"z":-26,"A":[20,21,40,35,12,19],"p":[41,416,2241,8576]},{"z":4,"A":[94,76,72,64,238,143,160,15],"p":[119,2720,26775,164864]},{"z":10,"A":[38,8,250,193,11,218,147,19],"p":[215,4136,35991,204320]},{"z":-45,"A":[190,212,48,118,32,2,53,124],"p":[91,2176,22491,144256]},{"z":19,"A":[62,44,32,164,46,0,63,119],"p":[17,896,13041,100352]},{"z":-19,"A":[248,17,123,242,96,130,162,22],"p":[247,4144,34839,196672]},{"z":-20,"A":[178,120,179,181,32,128,61,82],"p":[143,3080,29295,176288]},{"z":12,"A":[112,85,1,103,76,86,132,63],"p":[289,4480,36225,200704]},{"z":12,"A":[234,28,361,0,365,394,42,94,203],"p":[493,13904,154791,1063552]},{"z":26,"A":[48,117,9,35,76,20,45],"p":[97,1280,8715,40768]},{"z":-29,"A":[42,96,43,242,71,144,165,23],"p":[497,7040,52065,267392]},{"z":-10,"A":[222,8,194,4,206,95,10,106],"p":[49,1504,17649,121984]},{"z":29,"A":[176,245,209,167,232,4,169,32],"p":[145,2944,27729,167680]},{"z":5,"A":[498,156,329,49,484,454,10,332,74],"p":[1729,30800,271875,1617376]},{"z":48,"A":[192,129,3,71,47,207,150,28],"p":[217,4096,35721,203392]}]
```

## Independent verification

All 89 listed factor occurrences were checked both by Hamilton subset DP / optional cover convolution and independently by the odd-cycle packing formula. The latter exact replay is below (copy either JSON array as rows). It verifies the entire physical witness without expanding either composite graph or trusting the optimizer. Optional covers multiply in every color on ordinal joins, hence exact signed valuations prove the ratios.

```js
function pack(A){
 let n=A.length,L=1<<n,C=new Float64Array(L);
 for(let i=0;i<n;i++){
  function visit(u,m,len){
   if(len>=3&&len%2&&(A[u]>>i&1))C[m]++;
   for(let v=i+1;v<n;v++)if(!(m>>v&1)&&(A[u]>>v&1))visit(v,m|(1<<v),len+1)
  }
  visit(i,1<<i,1);
 }
 let out=[];
 for(let q=1;q<=4;q++){
  let D=new Float64Array(L);D[0]=1;
  for(let m=1;m<L;m++){
   let bit=m&-m,d=q*D[m^bit];
   for(let s=m;s;s=(s-1)&m)if(s&bit&&C[s])d+=2*q*C[s]*D[m^s];
   if(!Number.isSafeInteger(d))throw Error("integer range");
   D[m]=d;
  }
  out.push(D[L-1]);
 }
 return out;
}
function factors(x){let r=new Map();for(let p=2;p*p<=x;p++)while(x%p===0){r.set(p,(r.get(p)||0)+1);x/=p}if(x>1)r.set(x,(r.get(x)||0)+1);return r}
function verify(rows){
 let val=Array.from({length:4},()=>new Map()),lower=Array.from({length:4},()=>new Map()),ord=[0,0];
 for(let {z,A,p} of rows){
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)
   if(((A[i]>>j&1)+(A[j]>>i&1))!==1)throw Error("not tournament");
  if(A.some((r,i)=>r>>i&1))throw Error("diagonal");
  let pp=pack(A);if(pp.some((v,i)=>p[i]!==v))throw Error("bad profile");
  ord[+(z>0)]+=Math.abs(z)*A.length;
  if(pp[0]%3===0||pp[1]%3===0)throw Error("3");
  for(let j=0;j<4;j++)for(let [l,e] of factors(pp[j])){
   val[j].set(l,(val[j].get(l)||0)+z*e);
   if(z<0)lower[j].set(l,(lower[j].get(l)||0)-z*e);
  }
 }
 for(let j=0;j<3;j++){
  if(val[j].get(7)!==1||[...val[j]].some(([l,v])=>l!==7&&v!==0))throw Error("ratio");
 }
 console.log({ord,common:[...lower[0].keys()].filter(p=>lower[1].has(p)).sort((a,b)=>a-b),fourth7:val[3].get(7)});
}
```

Three archival roots: the p²qr 3–4–3/4–2–4 fold THM-4733, the Berggren parent circuit THM-3357, and the two-Fano-sheet disjoint-triangle matching (weight seven, not H=7). The peer [Shannon S154 mixed-prefix tangent repair](https://github.com/eliottcassidy2000/each-problem/commit/1f4816b73ca1049df66abf93297fff69f971f44a) likewise removes an apparent local failure by retaining a joint finite bank; [Cauchy S247](https://github.com/eliottcassidy2000/each-problem/commit/6290666dd0babce115331f8271721819155bdc1b) distinguishes exact charge-free code span from missed residue values. Here avoiding factor3 is genuine, but the next goal is a pair with no lower common prime at all. The randomized constrained-bank search did not establish nonexistence of such a pair.
