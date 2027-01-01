# Shared-slow two-block coverage: an exact endpoint compiler at all integer heights

Transfer 2353, actual index 2089/raw 2090: [mac-mini June 20 S8](https://github.com/eliottcassidy2000/math/commit/585dad2f8237dadffedb496f14d23af64a184273), [actual broadcast](https://github.com/eliottcassidy2000/math/blob/585dad2f8237dadffedb496f14d23af64a184273/agents/broadcast/MSG-1187-from-mac-mini-2026-06-20-mac-mini-2026-06-20-s8-lrc14.md). HYP-2713/2714 isolate a proposed moderate multi-block carrier inequality, based partly on random samples. No all-shape maximum or arbitrary multiblock decoupling follows. Previous transfers show why arithmetic correlations of large clocks matter. Here one explicit two-block architecture has an exact all-height compiler, not merely an asymptotic discrepancy estimate.

## 1. Keep the shared slow coordinate

Let B,C be finite nonnegative integer offset sets containing 0, with |B|,|C|>=2, and N>max B. Consider E=B union (N+C). With u=7x in [0,7], v=Nu mod 7, the coverage flag is the indicator that
    {floor(bu) mod7 : b in B} union {floor(v+cu) mod7 : c in C} = Z/7.
Denote this flag F(u,v). Both coordinates have period 7; the exact physical mass is (1/7) integral_0^7 F(u, Nu mod7) du. The relevant large-N limit is the two-torus average Lambda=(1/49) integral integral F(u,v) du dv. The internal clocks of both blocks share u, rather than being independent. Each translated block has just one extra phase v; independence of individual clocks is not assumed.

One elementary bound: write X=(J+Y)/N and U=(J+V)/N, with J uniform among 0,...,N-1, Y,V independent uniform on [0,1), all independent. Then X is uniform, {NX}=Y, and U,Y are independent with |X-U|<=1/N. A b-clock can differ only if U lies within 1/N of one of its 7b sector walls on the circle; a shifted c-clock can differ only if Y+cU lies within c/N of one of seven equally spaced walls. The union bound costs at most 14(sum B+sum C)/N. This proves convergence without a Weyl assumption. The next formula is exact and typically much sharper.

## 2. Arrangement and literal strip formula

Cut u at 0,7 and all u where bu, cu, or (c-c')u is an integer for b∈B,c,c'∈C (ignore zero multipliers). These are rational vertical stripes independent of N. Within a stripe [a,b] (here b denotes its right endpoint), the boundaries in v are 0,7 and v=k−cu with k integer. Their order is fixed, because potential swaps are included in the u-cut bank. The flag is constant within each open strip between two consecutive boundary graphs. Subdivide if desired; retain the good strips.

Write one such good strip as L(u)<=v<R(u), with
    L(u)=k_L−c_L u, R(u)=k_R−c_R u.
Here boundary constants 0,7 use c=0. For physical v=Nu mod7 its indicator, away from finitely many endpoints, is exactly
    floor(((N+c_L)u−k_L)/7) − floor(((N+c_R)u−k_R)/7).
Because 0<=L<R<=7, the difference is exactly zero or one; this is a literal shared-coordinate gate, not an independent probability bound.

Put phi(t)={t}(1−{t}). The function G(t)=(t²−t+phi(t))/2 is continuous and has derivative floor(t) a.e. Integrate the difference above by substitution and divide by 7. The polynomial pieces combine into the Haar mean contribution (1/49) integral_a^b (R−L) du, because derivative of the polynomial primitive contributes t−1/2 and the −1/2 cancels between the two sides. Define
    D(c,k;a,b;N)=phi(((N+c)b−k)/7)−phi(((N+c)a−k)/7).
Then the exact physical mass is

    p0(B union (N+C)) =
      Lambda + sum_(good strips) [ D(c_L,k_L;a,b;N)/(2(N+c_L))
                                 −D(c_R,k_R;a,b;N)/(2(N+c_R)) ].       (1)

Every endpoint term is rational. Since phi lies in [0,1/4], error per good strip is at most 1/(4N), and if there are J good strips, the entire absolute error is at most J/(4N). Combine repeated endpoint terms with opposite signs before evaluating, so actual error is usually far smaller. This is the translated two-block version of the peer's grouped comb endpoint receiver, with affine rather than horizontal walls.

### Exact residue-class rational function and finite all-height certification

Let D0 be lcm of denominators of all u stripe endpoints. With N fixed modulo 7D0, every endpoint phase in (1) is fixed. Collect terms by c; the mass on each residue class is exactly
    Lambda + sum_(c in {0} union C) alpha_(c,r)/(N+c).
No enumeration of the O(N) physical sector walls is needed, even for arbitrarily high N: evaluate a fixed bank of rational constants and denominators. For any rational cap, multiply the inequality by the strictly positive product of the distinct denominators N+c. This gives a polynomial of degree at most |{0} union C| on each residue class. The polynomial gives a finite exact decision via rational root isolation or a Cauchy bound followed by finite testing. In particular, if Lambda<cap, J/[4(cap−Lambda)] already gives a finite all-height cutoff. This is a constructive reduction in this architecture; not a claim that all broad primitive shapes admit the same finite bank or that the cap holds for every architecture.

## 3. Exact bounded two-base limit census

Enumerate ordered B,C subsets of 0..7, both anchored, both size at least two, total size k. Integrate vertical strip widths exactly using an integer lcm grid: at the midpoint of each u stripe, evaluate the v breakpoint lengths; widths are affine, so this midpoint quadrature is exact, not a numerical approximation. Rational cross products determine maxima and ties. Counts k8,9,10 are 2989,3430,3003 respectively (9422 pairs). Every prescribed split has a consecutive maximizing pair, unique except k8 split4+4 (two pairs tie).

|k|size B : size C|maximum Haar coverage|
|---:|---|---|
|8|2:6, 3:5, 4:4, 5:3, 6:2|137/1470, 17/168, 23/196, 841/7056, 1559/14700|
|9|2:7, 3:6, 4:5, 5:4, 6:3, 7:2|17/70, 361/1960, 179/882, 337/1568, 5839/29400, 92339/352800|
|10|2:8, 3:7, 4:6, 5:5, 6:4, 7:3, 8:2|517/1470, 379/1176, 337/1176, 243/784, 17461/58800, 1003/2940, 7895/19208|

Overall unique limit maxima are the split 5:3, 7:2, 8:2 consecutive pairs: respectively 841/7056, 92339/352800, 7895/19208. Independent exact strip sweeps confirmed the three witness limits and the endpoint formula. The complete 9422-pair scan is primary only. They are comfortably below the archived direct caps 2243/5880,1979/4004,55/91. This is not the claimed bound for every moderate multi-block configuration: the two blocks have bounded internal spans and the SAME affine translation.

24 finite-height controls (three maximizing pairs and B=(0,2,5), C=(0,1,4,7), heights 9,12,17,25,61,100) agree with an independent literal wall integrator in exact rational arithmetic. At N=100 the three maximizing pairs have physical p0 respectively 84457/721140, 18491/70700, 304547/742350: these are not their Haar limits. Signed corrections remain essential.

### All integer translations of the three limit-maximizing core pairs

The worst over **all** N for each of these three fixed pairs is actually at adjacency N=max B+1, giving the consecutive shape. Set gap G=p0(adjacent)−Lambda>0, T=floor(J/(4G))+1, where J is the number of good strips. For N>=T the strip error bound proves strict inferiority to adjacency. Exact endpoint evaluation on every integer N from adjacency+1 through T yields no tie or exceedance:

|k|J|T|adjacent N|exact unique full maximum|
|---:|---:|---:|---:|---:|
|8|80|97|5|481/1470|
|9|228|370|7|2447/5880|
|10|558|1493|8|8899/17640|

1,940 finite-height comparisons in total (92+363+1485), with clear analytic tails. These are three all-height exact results, not the entire 9422-pair all-height census. They use the proven absolute error bound and the exact endpoint formula, not a random sample or assumed monotonicity. Replay: for each of the three pairs in the first three entries of the finite check below, evaluate `exact(B,C,N0)`, then `T=Number(floor(div(Q(base.strips),mul(Q(4),sub(base.total,base.lim)))))+1`. For every integer N0<N<=T check `sub(exact(B,C,N).total,base.total)[0]<0n`.

## 4. Replay

The midpoint integer-grid limit engine, the exact endpoint compiler using BigInt rationals, and direct independent integration at physical heights:

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function* comb(n,k,base=[],j=1){if(!k){yield [0,...base];return}for(let i=j;i<=n-k+1;i++)yield*comb(n,k-1,[...base,i],i+1)}
function limit(B,C,p=7){let all=[...B,...C];for(let a of C)for(let b of C)if(a>b)all.push(a-b);let D=1;for(let a of all)if(a)D=D/gcd(D,a)*a;let cuts=new Set([0,p*D]);for(let a of all)if(a)for(let j=0;j<=p*a;j++)cuts.add(j*D/a);let U=[...cuts].sort((a,b)=>a-b),num=0,M=2*D,full=(1<<p)-1;for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],u=a+b;let mask=0;for(let v of B)mask|=1<<(Math.floor(v*u/M)%p);let bounds=new Set([0,M]),P=C.map(v=>v*u);for(let v of P)if(v%M)bounds.add(M-v%M);let F=[...bounds].sort((a,b)=>a-b);for(let j=1;j<F.length;j++){let f=F[j-1]+F[j],cm=0;for(let v of P)cm|=1<<(Math.floor((2*v+f)/(2*M))%p);for(let s=0;s<p;s++){if((mask|(((cm<<s)|(cm>>(p-s)))&full))===full)num+=(b-a)*(F[j]-F[j-1])}}}let den=p*p*D*M,g=gcd(num,den);return [num/g,den/g]}

function G(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=G(a,b);return[a/g,b/g]}
function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}function floor(a){let q=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?q-1n:q}function phi(t){let f=sub(t,Q(floor(t)));return mul(f,sub(Q(1),f))}
function exact(B,C,N,p=7){let all=[...B,...C];for(let a of C)for(let b of C)if(a>b)all.push(a-b);let D=1;for(let a of all)if(a)D=D/gcd(D,a)*a;let cut=new Set([0,p*D]);for(let a of all)if(a)for(let j=0;j<=p*a;j++)cut.add(j*D/a);let U=[...cut].sort((a,b)=>a-b),M=2*D,full=(1<<p)-1,lim=Q(0),err=Q(0),strips=0;for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],u=a+b,mask=0;for(let v of B)mask|=1<<(Math.floor(v*u/M)%p);let W=new Map([[0,[0,0]],[p*M,[0,p]]]);for(let c of C)if(c)for(let k=Math.ceil(c*u/M);k<=Math.floor(p+c*u/M);k++)W.set(k*M-c*u,[c,k]);for(let j=1;j<p;j++)W.set(j*M,[0,j]);let V=[...W.keys()].sort((a,b)=>a-b);for(let j=1;j<V.length;j++){let v=V[j-1]+V[j],mm=mask;for(let c of C)mm|=1<<(Math.floor((2*c*u+v)/(2*M))%p);if(mm!==full)continue;strips++;lim=add(lim,Q((b-a)*(V[j]-V[j-1]),D*M*p*p));let terms=[W.get(V[j-1]),W.get(V[j])];terms.forEach(([c,k],z)=>{let P=t=>phi(Q((N+c)*t-k*D,p*D));let t=div(sub(P(b),P(a)),Q(2*(N+c)));err=add(err,z?neg(t):t)})}}return{lim,err,total:add(lim,err),strips}}
function direct(E,p=7){let pts=new Map([["0/1",Q(0)],["1/1",Q(1)]]);for(let e of E)if(e)for(let j=1;j<p*e;j++){let x=Q(j,p*e);pts.set(x.join("/"),x)}let P=[...pts.values()].sort((a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0});let sum=Q(0);for(let i=1;i<P.length;i++){let t=div(add(P[i-1],P[i]),Q(2)),mask=0;for(let e of E)mask|=1<<Number(floor(mul(t,Q(p*e)))%BigInt(p));if(mask===(1<<p)-1)sum=add(sum,sub(P[i],P[i-1]))}return sum}

for(let k=8;k<=10;k++){
 let count=0;
 for(let j=2;j<=k-2;j++){
  if(j>8||k-j>8)continue;
  let best={L:[-1,1],ties:0};
  for(let B of comb(7,j-1))for(let C of comb(7,k-j-1)){
   count++;let L=limit(B,C),cmp=L[0]*best.L[1]-best.L[0]*L[1];
   if(cmp>0)best={B,C,L,ties:1};else if(cmp===0)best.ties++;
  }
  console.log(k,j,best);
 }
 console.log("total",count);
}
for(let [B,C] of [[[0,1,2,3,4],[0,1,2]],[[0,1,2,3,4,5,6],[0,1]],[[0,1,2,3,4,5,6,7],[0,1]],[[0,2,5],[0,1,4,7]]]){
 for(let N of [9,12,17,25,61,100]){
  let x=exact(B,C,N),y=direct([...B,...C.map(c=>N+c)]);
  if(x.total.join()!=y.join())throw Error("mismatch");
 }
}
```

## Connections and scope

The [Haar zipper](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_haar_zipper_cocycle_codex_s166.py) requires preserving mixed contributions despite equal marginals; the shared slow coordinate here is literal. [Successor endpoint ledger 182](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_successor_endpoint_182_bad_prime_thm3710.py) groups equal denominators before integration. [Dyadic waiting-spectrum residue arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/cauchy-crypto222-rational-dyadic-waiting-spectrum.md) is a separate example where periodic fractional parts and a variable-scale denominator are the correct two registers. Peer [joint comb primitive](https://github.com/eliottcassidy2000/each-problem/commit/30678056dc4193690fc67874cf9fbe56ad4c8d39) similarly avoids expanding every high-frequency tooth. Exact finite-separation compiler does not prove an unrestricted LRC or an unrestricted sector cap.
