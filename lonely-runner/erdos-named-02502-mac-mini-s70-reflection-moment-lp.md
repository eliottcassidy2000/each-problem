# S70 transfer: exact folded moment LP and physical failure of the symmetric quartic outside the bounded bank

[Archived S70](https://github.com/eliottcassidy2000/math/commit/d7a9b3f53d112734c2dca2e5dc777a00faea47d0) correctly factors the symmetric integer-grid dual (t-1)(t-2)(t-4)(t-5) after t→t-3, but calls it a resolvent of a quintic and concludes that only a solvable biquadratic bound remains. There is no exhibited quintic or correspondence between its roots and the physical extremal problem. Rational dual coefficients come from integer-grid interpolation, not from Abel-Ruffini. Here is the actual reflection reduction, with a complete finite physical test and an all-height obstruction.

## 1. Exact folded LP, all probability laws on {0,...,6}

Let q_t be any seven-point probability law, u=t-3, m_j=E[u^j]. We seek U4=max q0 over all nonnegative laws matching m1,...,m4, and U4-even when only m2,m4 are kept. Write
 A=q0+q6, B=q1+q5, C=q2+q4, D=q3,
 d0=q6-q0, d1=q5-q1, d2=q4-q2.
Define beta=(m4-m2)/12, gamma=m2-4beta, delta=1-beta-gamma, kappa=(m3-m1)/6. Then even moments fix
 B=beta-6A, C=gamma+15A, D=delta-10A.
Odd moments give
 d1=kappa-4d0, d2=m1-2kappa+5d0.
The entire moment polytope is therefore two-dimensional in (A,d0), subject to A,B,C,D>=0 and
```
L(A)=max(-A,(kappa-B)/4,(-C-m1+2kappa)/5) <= d0
d0 <= U(A)=min(A,(kappa+B)/4,(C-m1+2kappa)/5).
```
Hence feasible A form one closed interval (intersect every pair of affine lower and upper inequalities). The exact optimum is max over that interval of
 min(A,(beta-kappa-2A)/8,(20A+gamma+m1-2kappa)/10).
This is a concave piecewise-linear optimization, with at most two endpoints and three breakpoints to check. It is not a biquadratic root-solving problem. The odd coordinates cannot be suppressed for arbitrary laws; this is the correct two-register reflection fold.

For even moments alone, the upper bound for q0 is the endpoint-pair mass A, which can all be allocated to q0. Thus
 U4-even = min(beta/6,delta/10)
         = min(A_phys + B_phys/6, A_phys + D_phys/10).
These are exactly the two symmetric polynomial majorants u²(u²-1)/72 and (u²-4)(u²-1)/40. The latter is the archive dual. The two formulas follow from nonnegative B,D; the lower bound from C cannot obstruct the maximum because the initial physical law is feasible. The reflection u→−u here swaps *count levels* t and 6−t, not spatial sectors. A symmetric polynomial bounds q0+q6, not q0 alone without a side constraint.

## 2. When the archive's gK8 dual is actually optimal: three exact inequalities

Let S={0,1,2,4,5}. The grid quartic g(t)/40 majorizes the indicator t=0, with equality precisely at S. Lagrange interpolation on S transports the two omitted masses q3,q6 to S while retaining every raw moment of order <=4. Their five signed weights (in order S) are
 at 3: (1/10,-1/2,1,1/2,-1/10)
 at 6: (1,-4,5,-5,4).
Consequently the symmetric quartic is a sharp, fully named-order-4 certificate iff all three inequalities hold:
```
q1 - q3/2 - 4q6 >= 0
q4 + q3/2 - 5q6 >= 0
q5 - q3/10 + 4q6 >= 0.
```
The other two transported masses are automatically nonnegative. If the conditions hold, the transported histogram is a feasible primal with mass q0+q6+q3/10, equal to the dual. Conversely exact optimality requires support in S, by complementary slackness; unique Vandermonde interpolation forces those same transported weights. Thus the three inequalities give an exact necessary and sufficient gate, not a numerical coincidence about quartic roots.

## 3. Complete bounded physical census and a wider physical counterexample
Across all 9,893 anchored sector laws for E contained in [0,14], sizes 8,...,13, the three inequalities hold strictly. The same symmetric quartic is exactly optimal for every row, even with all four moments rather than only even moments. No odd-moment read improves the maximum for this particular bank, but this is a verified physical property, not a consequence of reflection alone. The k8 AP gives 2633/7350, the known bound; its optimal reflected endpoint total is 4518228/5 integer histogram units over D=2522520. The exact minima of all three positivity margins by size and the folded-dual comparisons are below.

The geometric eight-site core E={0,1,2,4,8,16,32,64}, however, has exact histogram (31,122,161,99,31,3,1)/448. The third interpolation inequality is -29/4480, so the symmetric dual cannot attain the optimum. Indeed its value is 419/4480 while the nonsymmetric dual with roots 1,2,3,4 gives the sharp 39/448, certified by the elementary integer moment LP. This is an actual arithmetic sector configuration rather than a fabricated histogram.

Even more transparently E={0,1,7,49,343,2401,16807,117649}: the seven nonanchor base-seven digits are independent uniform exactly. Its histogram is (20160,191520,378000,204120,28980,762,1)/823543. The last interpolation margin has negative numerator -196460 over 10*823543. Thus genuine independent sector addition, even though it preserves the zero-free disk when present, need not preserve this particular quartic optimality gate. No all-height reduction to just an even quartic can be inferred.

## Exact replay
For each E use cuts j/(7e), and evaluate missing mask at exact midpoints as S66. In common denominator 2522520, check the three integer margins 10h1-5h3-40h6, 10h4+5h3-50h6 and 10h5-h3+40h6. The following independent code solves the full folded LP in exact rational arithmetic; compared with all six admissible adjacent-root degree-four duals from [S257](https://github.com/eliottcassidy2000/each-problem/commit/21163da617a80fa021c551dcee39dc605f863c98) on the same 9893 physical laws, no disagreements.
```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function F(a,b=1n){a=BigInt(a);b=BigInt(b);if(b===0n)throw Error("zero");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function add(a,b){return F(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return add(a,[-b[0],b[1]])}
function mul(a,b){return F(a[0]*b[0],a[1]*b[1])}
function div(a,b){return F(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0}
function line(s,b,den=1n){return [F(s,den),F(b,den)]}
function evalL(l,x){return add(mul(l[0],x),l[1])}
function solve(h){let [D,m1,m2,m3,m4]=Array.from({length:5},(_,r)=>h.reduce((s,w,j)=>s+BigInt(w)*BigInt(j-3)**BigInt(r),0n)),beta=(m4-m2)/12n,gamma=m2-4n*beta,delta=D-beta-gamma,k=(m3-m1)/6n;let lo=F(0n),hi=F(D);let L=[line(-1,0),line(6,k-beta,4),line(-15,-gamma-m1+2n*k,5)],U=[line(1,0),line(-6,k+beta,4),line(15,gamma-m1+2n*k,5)];
function addLE(l,u){let a=sub(l[0],u[0]),b=sub(u[1],l[1]);if(a[0]===0n){if(b[0]<0n)throw Error("infeasible");return}let t=div(b,a);if(a[0]>0n){if(cmp(t,hi)<0)hi=t}else if(cmp(t,lo)>0)lo=t}
for(let l of L)for(let u of U)addLE(l,u);addLE(line(6,0),line(0,beta));addLE(line(-15,0),line(0,gamma));addLE(line(10,0),line(0,delta));if(cmp(lo,hi)>0)throw Error("empty");
let Q=L.map(l=>[div(sub(F(1n),l[0]),F(2n)),div([-l[1][0],l[1][1]],F(2n))]),test=[lo,hi];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let a=sub(Q[i][0],Q[j][0]);if(a[0]){let x=div(sub(Q[j][1],Q[i][1]),a);if(cmp(x,lo)>=0&&cmp(x,hi)<=0)test.push(x)}}let best=null;for(let x of test){let z=Q.map(l=>evalL(l,x)).sort(cmp)[0];if(!best||cmp(z,best.val)>0)best={val:z,x}}return {...best,val:div(best.val,F(D)),lo,hi}}
console.log(solve([31,122,161,99,31,3,1]));
```
Saved bounded physical margin minima and counterexamples:
```json
{"margins":{"8-0":{"v":1615680,"E":[0,4,5,8,9,10,13,14],"h":[492635,531828,650914,534600,221463,65340,25740]},"8-1":{"v":566280,"E":[0,1,2,3,4,7,10,14],"h":[168168,794508,1184040,175032,97812,77220,25740]},"8-2":{"v":1062711,"E":[0,3,4,7,8,10,11,14],"h":[267033,705783,654732,645489,155883,67860,25740]},"9-0":{"v":2616900,"E":[0,1,2,3,4,5,6,7,8],"h":[1049763,560274,347490,236808,167310,115830,45045]},"9-1":{"v":382800,"E":[0,1,2,3,4,6,9,13,14],"h":[251680,1309440,631400,143880,95040,65340,25740]},"9-2":{"v":1178397,"E":[0,1,5,6,7,8,12,13,14],"h":[381975,770880,678942,504603,95040,65340,25740]},"10-0":{"v":2089230,"E":[0,1,2,3,4,5,6,7,8,9],"h":[1272557,472758,272415,207350,157300,100100,40040]},"10-1":{"v":313200,"E":[0,1,2,3,4,5,8,11,13,14],"h":[699042,1034205,473193,129960,95040,65340,25740]},"10-2":{"v":1376204,"E":[0,1,2,3,9,10,11,12,13,14],"h":[810828,702116,493780,306796,117920,65340,25740]},"11-0":{"v":1282710,"E":[0,1,2,3,4,5,6,7,8,9,10],"h":[1466751,366938,236522,189046,135135,92092,36036]},"11-1":{"v":313200,"E":[0,1,2,3,4,5,6,8,11,13,14],"h":[1011144,952221,243075,129960,95040,65340,25740]},"11-2":{"v":1490049,"E":[0,1,4,5,6,8,9,10,11,13,14],"h":[980080,761990,401379,192951,95040,65340,25740]},"12-0":{"v":879450,"E":[0,1,2,3,4,5,6,7,8,9,10,12],"h":[1627483,296582,194194,177034,117117,80080,30030]},"12-1":{"v":313200,"E":[0,1,2,3,4,5,6,7,8,11,13,14],"h":[1386315,632070,188055,129960,95040,65340,25740]},"12-2":{"v":1515204,"E":[0,1,3,4,5,6,8,9,10,11,13,14],"h":[1175511,693557,299536,167796,95040,65340,25740]},"13-0":{"v":497120,"E":[0,1,2,3,4,5,6,7,8,9,10,11,12],"h":[1705041,248274,192829,156884,113022,76440,30030]},"13-1":{"v":313200,"E":[0,1,2,3,4,5,6,7,8,9,11,13,14],"h":[1628654,393826,183960,129960,95040,65340,25740]},"13-2":{"v":1540170,"E":[0,2,3,5,6,7,8,9,10,11,12,13,14],"h":[1559378,439940,194252,142830,95040,65340,25740]}},"data":[{"k":8,"counts":{"sym2":50,"sym2minus6":33,"sym4":0,"sym4minus6":0},"max":{"sym2":{"num":11504064,"den":9,"E":[0,1,2,3,4,5,6,7],"h":[825396,616044,429000,267696,204204,128700,51480]},"sym2minus6":{"num":11040744,"den":9,"E":[0,1,2,3,4,5,6,7],"h":[825396,616044,429000,267696,204204,128700,51480]},"sym4":{"num":27109368,"den":30,"E":[0,1,2,3,4,5,6,7],"h":[825396,616044,429000,267696,204204,128700,51480]},"sym4minus6":{"num":25564968,"den":30,"E":[0,1,2,3,4,5,6,7],"h":[825396,616044,429000,267696,204204,128700,51480]}}},{"k":9,"counts":{"sym2":49,"sym2minus6":32,"sym4":0,"sym4minus6":0},"max":{"sym2":{"num":13072488,"den":9,"E":[0,1,2,3,4,5,6,7,8],"h":[1049763,560274,347490,236808,167310,115830,45045]},"sym2minus6":{"num":12667083,"den":9,"E":[0,1,2,3,4,5,6,7,8],"h":[1049763,560274,347490,236808,167310,115830,45045]},"sym4":{"num":33554664,"den":30,"E":[0,1,2,3,4,5,6,7,8],"h":[1049763,560274,347490,236808,167310,115830,45045]},"sym4minus6":{"num":32203314,"den":30,"E":[0,1,2,3,4,5,6,7,8],"h":[1049763,560274,347490,236808,167310,115830,45045]}}},{"k":10,"counts":{"sym2":19,"sym2minus6":8,"sym4":0,"sym4minus6":0},"max":{"sym2":{"num":14534520,"den":9,"E":[0,1,2,3,4,5,6,7,8,9],"h":[1272557,472758,272415,207350,157300,100100,40040]},"sym2minus6":{"num":14174160,"den":9,"E":[0,1,2,3,4,5,6,7,8,9],"h":[1272557,472758,272415,207350,157300,100100,40040]},"sym4":{"num":39999960,"den":30,"E":[0,1,2,3,4,5,6,7,8,9],"h":[1272557,472758,272415,207350,157300,100100,40040]},"sym4minus6":{"num":38798760,"den":30,"E":[0,1,2,3,4,5,6,7,8,9],"h":[1272557,472758,272415,207350,157300,100100,40040]}}},{"k":11,"counts":{"sym2":0,"sym2minus6":0,"sym4":0,"sym4minus6":0},"max":{"sym2":{"num":15732860,"den":9,"E":[0,1,2,3,4,5,6,7,8,9,10],"h":[1466751,366938,236522,189046,135135,92092,36036]},"sym2minus6":{"num":15500199,"den":9,"E":[0,2,3,4,5,6,7,8,10,12,14],"h":[1428570,501501,230373,161304,97812,77220,25740]},"sym4":{"num":45650748,"den":30,"E":[0,1,2,3,4,5,6,7,8,9,10],"h":[1466751,366938,236522,189046,135135,92092,36036]},"sym4minus6":{"num":44569668,"den":30,"E":[0,1,2,3,4,5,6,7,8,9,10],"h":[1466751,366938,236522,189046,135135,92092,36036]}}}],"fold":{"ct":9893,"improve":0,"ap":{"val":["2633","7350"],"x":["4518228","5"],"lo":["4173312","5"],"hi":["4518228","5"]}},"geometric":[{"D":448,"h":[31,122,161,99,31,3,1],"E":[0,1,2,4,8,16,32,64],"v":[685,755,-29]},{"D":5103,"h":[261,1578,2055,993,178,37,1],"E":[0,1,3,9,27,81,243,729],"v":[10775,6695,-583]},{"D":28672,"h":[1022,7617,12394,6353,1209,76,1],"E":[0,1,4,16,64,256,1024,4096],"v":[44365,43805,-5553]},{"D":109375,"h":[3303,27751,48733,25179,4200,208,1],"E":[0,1,5,25,125,625,3125,15625],"v":[151575,167845,-23059]}]}
```

The [previous named moment degree ladder](https://github.com/eliottcassidy2000/each-problem/commit/4285256b3f0128f177e50d8fe479a6c0470c3039) is a separate stronger reduction for finite k8: named cubics suffice. A rational grid dual does not imply global concentration; the actual open obligation is proving the necessary uniform physical moment bounds or a different certificate. The [arbitrary-order negative Newton example](https://github.com/eliottcassidy2000/each-problem/commit/0502ddeea2d38018d614a333c10db79ffc64ede2) is a parallel in the tournament pack setting: the relevant coefficient sign depends on literal support and cannot be deduced from formal root symmetry alone. No claim the entire LRC proof has one remaining node.
