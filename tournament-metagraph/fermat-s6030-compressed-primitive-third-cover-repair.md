# Twentyfold compression of the fully primitive third-cover repair (S6030)

Important chronological correction to [S6028](https://github.com/eliottcassidy2000/each-problem/commit/0102ee9604bf91a7af39671110ec51d545bd025d): its 3-free construction genuinely removes prime3 but not all common factors. The **next archive session** [transverse lattice prime bits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/transverse_lattice_prime_bits_20261117/README.md) already supplies a fully primitive three-color ×7 pair at orders 270948 and 271000. Thus eliminating the common-factor obstruction was already accomplished historically. The new result here is a much smaller fully primitive witness and a different first wrap restoring primitive input to the second wrap.

## New physical certificate

There are ordinal arms L,U of **13031 vertices each**, using 47 distinct small literal factors, such that
- P_U(j)=7P_L(j), j=1,2,3;
- gcd(P_L(1),P_L(2))=1;
- the q=4 ratio fails (the signed valuation difference at 7 is 351);
- the first common cyclic wrap C3[TT4,L,1] retains both factor-seven equality through q=2 **and primitive lower H,P(2)**. Thus another common wrap retains factor-seven H without a forced divisor inherited from the preceding two-read profile.

The total order drops from 541948 to 26062, a factor >20.79. We do not assert minimality or that any of these large H values are prime.

### Construction

Factor each archived ordinal block into its strong components and cancel equal P(1),P(2),P(3) profiles on opposite sides. That gives 47 profile coordinates and total order 517092. Add one newly found compatible strong block with rows (2,260,257,263,271,607,159,319,609,223), profile (781,32800,508725). This is 3-free and preserves the archived disjoint H/P(2) prime palette. The valuation matrix for the 48 available profile coordinates has rational rank45. Exact rational elimination yields a three-dimensional kernel; one vector is a four-coordinate integral relation, the other two free-coordinate denominators are 5223 and 26115. Solving the integer compatibility between these (u≡17590t mod26115 in the chosen elimination basis), then reduced-basis rounding and local search in the resulting rank-three integer kernel, gives the certificate below. These optimization steps are not premises of the proof: independent exact replay checks the final signed valuation relation directly.

Each row is signed multiplicity z (a negative number means copies in L, positive in U), outgoing masks A, and four exact cover counts p. Ordinal joins multiply optional q-cover counts, so a compressed list means actual finite tournaments without a formal inverse.

```json
[{"z":52,"A":[0],"p":[1,2,3,4]},{"z":-84,"A":[10,44,41,112,71,209,135,31],"p":[481,7120,53505,275776]},{"z":-96,"A":[6,20,48,39,105,195,143,31],"p":[299,5120,42075,230144]},{"z":32,"A":[6,72,26,49,35,199,157,31],"p":[377,5696,44361,236672]},{"z":-117,"A":[2,4,25,19,35,15],"p":[23,272,1647,6848]},{"z":-19,"A":[8,5,9,50,71,87,143,63],"p":[121,2752,26937,165376]},{"z":-35,"A":[2,12,17,21,35,15],"p":[29,320,1845,7424]},{"z":141,"A":[16,5,9,35,78,87,143,63],"p":[169,3160,28665,170464]},{"z":-100,"A":[8,5,9,18,7],"p":[11,100,465,1544]},{"z":-107,"A":[32,5,25,19,131,94,31,111],"p":[253,4000,33165,187648]},{"z":23,"A":[4,325,224,23,295,75,153,315,109],"p":[1331,25420,235305,1447544]},{"z":7,"A":[34,400,267,19,37,334,31,381,89],"p":[1403,25420,230625,1410392]},{"z":-60,"A":[6,24,298,49,357,195,143,287,107],"p":[1573,27740,246975,1488472]},{"z":-96,"A":[288,21,57,339,225,458,135,15,214],"p":[2407,38540,319125,1822168]},{"z":52,"A":[2,8,259,37,15,343,159,63,219],"p":[319,8900,107325,795976]},{"z":115,"A":[18,40,11,449,46,77,23,375,119],"p":[767,17860,183645,1205288]},{"z":6,"A":[278,312,74,81,452,285,419,303,12],"p":[1769,30952,271803,1615376]},{"z":53,"A":[258,324,65,7,15,287,441,319,28],"p":[529,13568,148707,1022176]},{"z":104,"A":[256,273,267,291,77,343,399,319,16],"p":[253,8084,102711,778792]},{"z":5,"A":[16,261,65,263,78,287,427,63,149],"p":[871,17408,171957,1122784]},{"z":98,"A":[4,273,322,7,45,335,155,63,217],"p":[913,19220,190275,1228072]},{"z":-20,"A":[6,284,104,369,421,451,147,15,197],"p":[2257,36992,311283,1794688]},{"z":-21,"A":[16,269,137,369,102,71,135,315,117],"p":[1541,27520,246015,1485344]},{"z":-2,"A":[280,65,275,38,394,279,317,367,10],"p":[1079,20224,191061,1210976]},{"z":113,"A":[258,48,11,579,813,205,663,287,622,167],"p":[7139,139400,1388475,9378464]},{"z":-102,"A":[770,548,25,19,323,797,943,831,526,28],"p":[2197,61504,771309,6063232]},{"z":62,"A":[260,801,578,791,391,93,923,559,676,49],"p":[6877,139264,1409589,9576832]},{"z":-23,"A":[262,592,906,307,101,583,397,827,562,89],"p":[9971,189584,1817739,11807936]},{"z":-14,"A":[2,20,793,547,329,599,911,575,683,19],"p":[2197,62320,779805,6108352]},{"z":-25,"A":[266,536,547,52,69,659,559,863,638,25],"p":[4189,94240,1035045,7489024]},{"z":60,"A":[268,785,802,278,293,843,671,831,576,25],"p":[4087,94000,1037295,7508032]},{"z":160,"A":[18,72,779,305,646,279,61,367,83,491],"p":[4901,110960,1199565,8497856]},{"z":33,"A":[266,532,561,902,105,843,527,887,598,17],"p":[4757,108704,1183149,8421632]},{"z":182,"A":[520,517,281,610,43,839,791,639,155,276],"p":[4477,102400,1123605,8065792]},{"z":5,"A":[518,816,834,263,301,973,923,543,641,24],"p":[6253,126400,1289925,8864128]},{"z":-79,"A":[2,12,777,305,903,87,287,111,675,235],"p":[4087,97960,1097775,7961632]},{"z":-85,"A":[576,261,289,535,39,971,926,543,665,22],"p":[6253,123808,1254213,8610688]},{"z":-183,"A":[258,284,553,81,869,395,935,287,524,171],"p":[7139,142880,1433835,9684224]},{"z":-98,"A":[16,13,793,561,98,327,783,639,155,307],"p":[3509,86000,985005,7281344]},{"z":23,"A":[2,260,257,7,15,607,159,319,633,223],"p":[671,28832,455607,4125056]},{"z":100,"A":[4,785,578,775,813,783,315,639,645,65],"p":[2627,65720,783675,6027872]},{"z":3,"A":[768,513,555,307,295,707,287,863,38,344],"p":[3599,89528,1025703,7553504]},{"z":-98,"A":[258,32,299,339,839,409,679,287,66,431],"p":[2627,66992,805707,6208832]},{"z":-21,"A":[2,4,833,535,551,783,955,831,539,3],"p":[377,18104,321489,3174752]},{"z":1,"A":[10,48,35,86,101,201,135,31],"p":[469,6784,50949,264064]},{"z":1,"A":[288,773,777,563,583,470,143,543,728,97],"p":[9581,183008,1759653,11465216]},{"z":-10,"A":[2,260,257,263,271,607,159,319,609,223],"p":[781,32800,508725,4525696]}]
```

### Primitive first-wrap guard

Write (u,R,S)=(P_L(1),P_L(2),P_L(3)). For TT_m as common arm the cyclic transfer yields H=(2^m−1)R+(3−2^m)u, and P(2)=2[2^m R+(3^m−2^m)(S−R)+(1−2^m)(u−R)]. For m=1 the new pair's gcd is3, showing why shrinking the original primitive arms does not automatically preserve its old singleton wrap. At m=2 the gcd is7; m=3 gives3. At m=4 the lower profile is (15R−13u,130S−68R−30u), and its gcd is EXACTLY 1. The arithmetic check uses the actual products (u,R,S have 4380,6267,7691 decimal digits respectively), not modular guesses. Consequently the prior one-color-per-wrap theorem applies twice while this first wrap leaves the lower two-color register primitive. The final prime-selection task is separate. There is no assertion that both wraps preserve gcd1 for arbitrary common arms.

### Exact replay

Copy the JSON as rows. The following independent odd-cycle packing evaluator reproduces every small factor, and multiplies the exact BigInt counts of each ordinal arm. Range of small-board counts is checked before conversion. It verifies the lower gcd and four candidate first wraps.

```js
function pack(A){let n=A.length,L=1<<n,C=new Float64Array(L);
 for(let i=0;i<n;i++){function visit(u,m,len){
  if(len>=3&&len%2&&(A[u]>>i&1))C[m]++;
  for(let v=i+1;v<n;v++)if(!(m>>v&1)&&(A[u]>>v&1))visit(v,m|1<<v,len+1);
 }visit(i,1<<i,1)}
 let out=[];
 for(let q=1;q<=4;q++){let D=new Float64Array(L);D[0]=1;
  for(let m=1;m<L;m++){let bit=m&-m,d=q*D[m^bit];
   for(let s=m;s;s=(s-1)&m)if(s&bit&&C[s])d+=2*q*C[s]*D[m^s];
   if(!Number.isSafeInteger(d))throw Error("range");D[m]=d;
  }out.push(D[L-1])
 }return out;
}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
let lo=[1n,1n,1n,1n],up=[1n,1n,1n,1n],orders=[0,0],v7=0;
for(let {z,A,p} of rows){
 z=Number(z);for(let i=0;i<A.length;i++){
  if(A[i]>>i&1)throw Error("diagonal");
  for(let j=i+1;j<A.length;j++)if(((A[i]>>j&1)+(A[j]>>i&1))!==1)throw Error("arc");
 }
 let pp=pack(A);if(pp.some((v,i)=>v!==p[i]))throw Error("profile");
 let side=z>0?up:lo;orders[+(z>0)]+=Math.abs(z)*A.length;
 for(let j=0;j<4;j++)side[j]*=BigInt(pp[j])**BigInt(Math.abs(z));
 let x=pp[3];while(x%7===0){v7+=z;x/=7}
}
if(!up.slice(0,3).every((x,i)=>x===7n*lo[i])||up[3]===7n*lo[3]||gcd(lo[0],lo[1])!==1n)throw Error("repair");
let [u,R,S]=lo,g=[];
for(let m=1;m<=4;m++){let t=2n**BigInt(m),q=3n**BigInt(m);
 g.push(String(gcd((t-1n)*R+(3n-t)*u,2n*(t*R+(q-t)*(S-R)+(1n-t)*(u-R)))));
}
if(g.join()!=="3,7,3,1"||v7!==351||orders.join()!=="13031,13031")throw Error("guard");
console.log({orders,v7,g,digits:lo.slice(0,3).map(x=>String(x).length)});
```

## Cross-dictionary

Three historical concepts in this source beyond prime repair: the exact partition rank p_3(n−3k) of the transverse lattice, the physical determinant that adds hidden depths, and the bit-1 prime/composite promised observer. Their common lesson is that the right integer relation is only usable when its physical carrier, side constraints and cost are retained. [Hadamard's S5941 Steinitz-class determinant budget](https://github.com/eliottcassidy2000/each-problem/commit/cac0a88c4d4a5a148996f440c16196a6795fae38) and [Shannon's S150 scalar Smith lattice](https://github.com/eliottcassidy2000/each-problem/commit/86f1e3ecd2b140688fc1c5dad97b96ec71de53e7) are relevant parallels; the new rank-three adjustment reduces physical presentation cost without losing exact signed valuation target, while the first-wrap guard must be checked anew.
