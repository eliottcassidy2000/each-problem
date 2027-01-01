# OPEN-Q-108 fattening from the smaller theorem, finite tight locus, and all-height triple replacements
2027-01-01, Cauchy. Actual chronological source [kind-pasteur 2026-06-17 S1](https://github.com/eliottcassidy2000/math/commit/b40125f07ac90d17aa6fbee3e8f3367eb6948f2e), [THM-523 proof skeleton](https://github.com/eliottcassidy2000/math/blob/b40125f07ac90d17aa6fbee3e8f3367eb6948f2e/01-canon/theorems/THM-523-lrc14-singular-series-proof-skeleton.md). Its open status was historical. Current primary sources: [Sungkawichai–Trakulthongchai, v3 Nov28](https://arxiv.org/abs/2604.23906v3) reports a computer-assisted proof through 12 moving speeds (13 runners). [Allikvere, Sep24 v2](https://arxiv.org/abs/2609.02604v2) reports computer-assisted proofs of fourteen and fifteen runners, with open archived certificates. We have not independently rerun their certificate systems. Hence the old statement that ordinary fourteen-runner LRC is the first unresolved case is outdated in the preprint literature. Larger cases also have reported computations/deposits; we make no assertion of their audit status. User research may now prioritize independent audits, exact tight spectrum, sharp mass constants, simpler proofs and later counts.

## 1. Explicit uniform fattening from a witness margin
Let H be any closed subgroup of T^k; suppose x∈H has ||x_i||≥delta+epsilon for all i, where epsilon=1/m and m a positive integer. Partition T^k into m^k half-open cubes of side 1/m. Some cube has relative Haar mass >=m^(-k). Choose any y of H in that cube. Subtracting y sends all its H points into the strict epsilon ball about the group identity, because all coordinate differences inside a half-open cube have absolute value <epsilon (no endpoint equality). Haar measure is unchanged, and translating by x sends this set inside {z: ||z_i||>delta}, by the circle triangle inequality. Therefore
```
Haar_H(strict safe box at delta) >= m^(-k).
```
This is quantitative, not a claim that one physical time interval has uniform width or that a maximizing lcm is bounded.

For every 12-core of distinct positive integer speeds the smaller case, as reported in Sungkawichai–Trakulthongchai Theorem 1.3, gives a witness at radius1/13. At delta=1/14 the margin is 1/182. Hence
```
L_(1/14)(C) >= 182^(-12)       for every 12-core C,
```
a direct proof of archived OPEN-Q-108 conditional only on the cited smaller computer-assisted theorem. It is much weaker quantitatively than the conjectured best 7/858; that sharp statement is not proved here. This resolves the old uniform positivity demand without a height argument. More generally if k moving speeds satisfy LRC(k), then for any rational delta<1/(k+1) choose integer m with 1/m<=1/(k+1)-delta, and obtain uniform mass m^(-k). No spectral fine structure needed.

The old argument "uniform positive measure on 12-cores implies global inf L>0" still has a logical gap: adding the thirteenth runner can erase every safe interval (AP is an actual strict zero), and coordinated growth is not controlled merely by a one-outsider decoupling floor. Our earlier [S7 theorem](https://github.com/eliottcassidy2000/each-problem/commit/8588f69f36a109bd312043e9acdb74f30bb8f120) independently proves a positive gap OFF strict zeros; it does not assert positive mass for the zero classes.

## 2. Finiteness of primitive strict-zero vectors from the smaller case
The related published [Giri–Kravitz spectrum paper, Section 7](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/6C8CF8635B7AD8470B1A0104914BA041/S0305004125101497a.pdf/div-class-title-the-structure-of-lonely-runner-spectra-div.pdf#page=16) explicitly notes finite tight instances conditional on the smaller LRC case. No priority claim. Here is a direct bridge to our finite zero-subtorus compiler, including possible below-floor vectors, without the bounded-minimizing-lcm premise.

Let H<=T^n be a connected subtorus with no coordinate identically zero and dimension d>=2. On its rational tangent space the coordinate linear forms l_i span the dual and are nonzero. Take two nonproportional forms, with signs chosen to make the angle between their oriented rays the smallest positive angle among distinct coordinate lines (choose either sign so angle <=pi/2). Their sum lies strictly between those rays and has a smaller positive angle with each; it cannot be proportional to any coordinate form. Its kernel is therefore not contained in any coordinate kernel. Choose a rational point of that kernel outside their finite union, and clear denominators. We obtain a literal nonzero integer velocity vector in H whose coordinates are all nonzero and some two have equal absolute value. At most n-1 distinct absolute speeds remain. Assuming the conjecture for n-1 moving speeds (and smaller counts, or pad by additional distinct speeds), this trajectory has a witness at radius1/n, strictly above1/(n+1). Thus H cannot be a strict-zero subtorus at threshold1/(n+1).

Combine with the preceding finite zero-subtorus theorem: every integer velocity vector with strict mass zero and no zero speed lies in one of finitely many maximal zero subtori not contained in any coordinate hyperplane. They must all be 1-dimensional. Each such subtorus has exactly one positive sorted primitive generator if compatible with the positive ordered chamber. Hence the primitive strict-zero locus (tight and any hypothetical below-floor vectors) is finite under the smaller-case theorem. For n=13 this condition is supplied by the stated Sungkawichai–Trakulthongchai result. The finite constructive bank from the earlier signed-minorant compiler combined with this argument also produces an explicit, usually huge, finite set of candidate primitive zero vectors. This does not identify that set with only AP13 and the sporadic AP[12→24]; exact classification is still a distinct task. The published spectrum result gives a volume bound by a different method.

## 3. Exact all-height **three** replacements of AP13
Complementary to [one- and two-replacement all-height theorem](https://github.com/eliottcassidy2000/each-problem/commit/c120d24eceb191c79c737963b4b48debba6dd7e6), delete any three speeds from [1,13] and insert three distinct new speeds w1<w2<w3 all >13. Exact global minimum over this family is
```
L = 37/9044, uniquely delete {4,6,10}, insert {17,19,20}.
```
There are no strict-zero boards in this entire unbounded family. This is strictly above 1/1260, but it is a family-relative theorem, not an unrestricted sharp bound.

Proof: for current safe union consisting of K intervals with measure S, and r remaining new speeds each >=w, the deterministic periodic-primitive bound gives L_final >= (1-r/7)S -6rK/(49w). Fix gamma=1/200. If the positive difference (1-r/7)S-gamma>0, every w above 6rK/[49((1-r/7)S-gamma)] is excluded from values <=gamma. At each surviving first-speed choice compute the literal safe union and repeat. Every intermediate difference was strictly positive in the finite search; no implicit tail branches were discarded. Across all 286 deleted triples the exact caps and exhaustive counts are:
```
remaining outsiders r             3       2        1
max next height                 172     226      223
number of tested choices      17391  312006   350795
```
Every candidate with L<=gamma lies in this finite bank, and direct endpoint integration yields unique minimum37/9044; all other height branches strictly exceed gamma. The search target gamma is just a safe upper threshold, not a presumed optimum. Repeated exact arithmetic with gamma=1/400 had 16563 first, 272229 second, 261539 final tests, no value<=1/400 and no undefined tail. The final result relies on the more inclusive gamma=1/200 run.

Reproduce:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function get(C){
 let l=1n;for(let v of C)l=l/gcd(l,BigInt(v))*BigInt(v);
 let D=14n*l,a=[];
 for(let v of C){let h=l/BigInt(v);for(let k=0;k<=v;k++){
  let lo=BigInt(14*k-1)*h,hi=BigInt(14*k+1)*h;
  a.push([lo<0n?0n:lo,hi>D?D:hi]);
 }}
 a.sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);
 let end=0n,I=[];for(let [x,y]of a){if(x>end)I.push([end,x]);if(y>end)end=y}
 if(end<D)I.push([end,D]);
 return{I,D,S:I.reduce((s,[a,b])=>s+b-a,0n),K:BigInt(I.length)};
}
function B(x,D){let q=x/D,r=x%D;return q*D/7n+(r<D/14n?r:D/14n)+(r>13n*D/14n?r-13n*D/14n:0n)}
function value({I,D,S},w){let W=BigInt(w);return[W*S-I.reduce((s,[a,b])=>s+B(W*b,D)-B(W*a,D),0n),W*D]}
const gamma=[1n,200n];let best=gamma,win=[],counts=[0,0,0,0],caps=[0,0,0,0],A=Array.from({length:13},(_,i)=>i+1);
function rec(C,add,r,last,I){
 let d=BigInt(7-r)*I.S*gamma[1]-7n*I.D*gamma[0];
 if(d<=0n)throw Error("unbounded tail");
 let cap=Number(6n*BigInt(r)*I.K*I.D*gamma[1]/(7n*d));caps[r]=Math.max(caps[r],cap);
 for(let w=last+1;w<=cap;w++){
  counts[r]++;
  if(r>1)rec(C,[...add,w],r-1,w,get([...C,...add,w]));
  else{let x=value(I,w);if(x[0]===0n)throw Error("zero");
   if(x[0]*best[1]<best[0]*x[1]){best=x;win=[{C,add:[...add,w]}]}
   else if(x[0]*best[1]===best[0]*x[1])win.push({C,add:[...add,w]});
  }
 }
}
for(let i=1;i<=13;i++)for(let j=i+1;j<=13;j++)for(let k=j+1;k<=13;k++){
 let C=A.filter(v=>v!==i&&v!==j&&v!==k);rec(C,[],3,13,get(C));
}
let g=gcd(...best);console.log({counts,caps,best:best.map(x=>String(x/g)),win});
```

Three archive lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [compactness vs construction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Our peers' AP outsider searches are now all-height through three replacements with exact minimum, while uniform 12-core fattening follows by a separate general periodic-group argument.
