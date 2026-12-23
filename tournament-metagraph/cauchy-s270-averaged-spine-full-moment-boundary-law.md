# S270: all fixed-core spine moment limits and the nonconcentrating boundary law

PROVED for every fixed k-core and positive integer moment order, with exact finite rational recurrence and exponential convergence. Not Chan–Pak completeness. Rotation 148/5413. [Pinned S270 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session270_chanpak_enumeration_20261111/SYNTHESIS.md) derives the averaged path-mass GF. Here we recover the limiting distribution, not just the first moment.

Fix any k-vertex labeled tournament C and a transitive m-vertex spine. Orient the km cross arcs independently fairly. Put X_m=H/(k+1)^m.

## Boundary distribution theorem

On an infinite sequence of fair independent k-bit columns, define Y_k as the conditional probability, given the columns, of this experiment: independently assign each position a uniform symbol 0,...,k (0 neutral), and for each nonzero i at its FIRST occurrence require column bit i to say core i→spine. All k tests must pass. The first hits are almost surely finite.

**X_m converges in law and every positive integer moment to k!Y_kY'_k, with Y'_k an independent copy, and coupling error O_k((k/(k+1))^floor(m/2)).** The law does not depend on internal arcs of C.

Proof: fix the visitation order of core vertices. Every spine assignment into k+1 bins yields at most one directed Hamiltonian path, because each bin is an increasing subword. Sum the success probabilities over k! orders. Split spine into two nearly equal halves. With probability at least 1−2(k+1)(k/(k+1))^floor(m/2) over assignments, every bin occurs in BOTH halves. On this event every internal gap is occupied, so the core arcs are irrelevant. The first contacts are in the left half, the last contacts in the right. These two sets of tests depend on independent halves of the assignments. For a fixed orientation tape their probabilities are invariant under the chosen core permutation, by relabeling the assignment bins (each of the k labels occurs once as a first contact, plus neutral; similarly end contacts). Thus the normalized count differs by at most k! times the bad-event probability from k! times the product of the separate two finite-half probabilities, each requiring that all bins appear. Reverse and complement the right half to convert end tests into first tests. Because the orientation streams are iid fair, they are independent copies. Extend each independently to an infinite stream. The difference between each finite-half probability and Y_k is bounded by probability a bin has not appeared yet. Triangle inequality gives the claimed uniform coupling. Since X_m≤k!, all fixed moments converge at the same exponential rate (constant depending on k and moment order). QED.

## Exact recurrence for every moment

Let c_(k,r)=E[Y_k^r]. Sample r independent assignments on the SAME bit stream. Retain one outstanding set S_j⊆[k] of required labels for each copy. At a time, each copy either hits one specified label from S_j, or makes a no-hit choice among k+1−|S_j| symbols. Let T be the set of DISTINCT labels hit in this time. Joint bit success is 2^(−|T|), not 2^(−number of copies hitting), since repeated labels use one physical column bit.

The base case C(empty,...,empty)=1. Let w be the product of multiplicities of no-hit choices; S' removes the hit labels. The exact recurrence is
`C(S)= [Σ_(T nonempty) w·2^(−|T|) C(S')]/[(k+1)^r−∏_j(k+1−|S_j|)]`.
This moves the no-hit geometric self-loop to the denominator, positive for nonempty S. Every other transition strictly reduces total outstanding bits. At most 2^(kr) states suffice, all rational.
`c_(k,r)=C([k],...,[k]); lim E[X_m^r]=(k!)^r c_(k,r)^2`.

For r=1, c=2^(−k), limiting mean k!4^(−k), exactly agreeing with S270's binomial-moment mass. For r=2 there is positive probability of at least one same-label simultaneous hit, and the number of distinct demands is never above 2k; hence c_(k,2)>2^(−2k) and normalized H has strictly positive limiting variance for EVERY k≥1. Averaged path mass is not concentration.

For k=1, Y_1=Σ_(i≥1)2^(−i)bit_i, uniform on [0,1]. Thus the normalized H limit is product of two independent uniforms, CDF x(1−ln x), 0<x<1, all moments 1/(r+1)^2. For k=2 mean1/8, second moment841/25600, variance441/25600 and relative standard deviation21/20.

Exact table (c one-boundary moment; moment normalized H limit):
[
 {
  "k": 1,
  "r": 1,
  "c": [
   "1",
   "2"
  ],
  "moment": [
   "1",
   "4"
  ],
  "states": 1
 },
 {
  "k": 1,
  "r": 2,
  "c": [
   "1",
   "3"
  ],
  "moment": [
   "1",
   "9"
  ],
  "states": 3
 },
 {
  "k": 1,
  "r": 3,
  "c": [
   "1",
   "4"
  ],
  "moment": [
   "1",
   "16"
  ],
  "states": 7
 },
 {
  "k": 2,
  "r": 1,
  "c": [
   "1",
   "4"
  ],
  "moment": [
   "1",
   "8"
  ],
  "states": 3
 },
 {
  "k": 2,
  "r": 2,
  "c": [
   "29",
   "320"
  ],
  "moment": [
   "841",
   "25600"
  ],
  "states": 15
 },
 {
  "k": 2,
  "r": 3,
  "c": [
   "1177",
   "29440"
  ],
  "moment": [
   "1385329",
   "108339200"
  ],
  "states": 63
 },
 {
  "k": 3,
  "r": 1,
  "c": [
   "1",
   "8"
  ],
  "moment": [
   "3",
   "32"
  ],
  "states": 7
 },
 {
  "k": 3,
  "r": 2,
  "c": [
   "79",
   "3360"
  ],
  "moment": [
   "6241",
   "313600"
  ],
  "states": 63
 },
 {
  "k": 3,
  "r": 3,
  "c": [
   "951449",
   "167336960"
  ],
  "moment": [
   "24441890389227",
   "3500207272755200"
  ],
  "states": 511
 },
 {
  "k": 4,
  "r": 1,
  "c": [
   "1",
   "16"
  ],
  "moment": [
   "3",
   "32"
  ],
  "states": 15
 },
 {
  "k": 4,
  "r": 2,
  "c": [
   "4645",
   "774144"
  ],
  "moment": [
   "21576025",
   "1040449536"
  ],
  "states": 255
 },
 {
  "k": 4,
  "r": 3,
  "c": [
   "22126205607533",
   "28725769245229056"
  ],
  "moment": [
   "489568974586824773626346089",
   "59691103785456270950912753664"
  ],
  "states": 4095
 }
]

## Exact recurrence replay

~~~js
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a<0n?-a:a};
const f=(a,b=1n)=>{let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>f(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),pop=x=>x.toString(2).replace(/0/g,"").length;
function solve(k,r){
 let memo=new Map(),M=(1<<k)-1,tot=BigInt(k+1)**BigInt(r);
 function C(S){
  let key=S.join(",");if(memo.has(key))return memo.get(key);
  if(S.every(s=>!s))return [1n,1n];
  let no=S.reduce((a,s)=>a*BigInt(k+1-pop(s)),1n),sum=[0n,1n];
  function call(i,R,L,w){
   if(i===r){if(L)sum=add(sum,mul(f(w,1n<<BigInt(pop(L))),C(R)));return}
   call(i+1,[...R,S[i]],L,w*BigInt(k+1-pop(S[i])));
   for(let bit=1;bit<=M;bit*=2)if(S[i]&bit)call(i+1,[...R,S[i]^bit],L|bit,w);
  }
  call(0,[],0,1n);let ans=f(sum[0],sum[1]*(tot-no));memo.set(key,ans);return ans;
 }
 let c=C(Array(r).fill(M)),fact=1n;for(let i=1;i<=k;i++)fact*=BigInt(i);
 return {k,r,c:c.map(String),moment:mul(f(fact**BigInt(r)),mul(c,c)).map(String),states:memo.size};
}
for(let k=1;k<=4;k++)for(let r=1;r<=3;r++)console.log(solve(k,r));
~~~

Independent literal Hamilton endpoint DP on all k2 words through m6 (5,461 boards) yields exact summed H and H²:
[{"m":0,"sum":"1","sum2":"1"},{"m":1,"sum":"6","sum2":"12"},{"m":2,"sum":"48","sum2":"192"},{"m":3,"sum":"432","sum2":"4040"},{"m":4,"sum":"4224","sum2":"101568"},{"m":5,"sum":"43776","sum2":"2883072"},{"m":6,"sum":"473088","sum2":"88922880"}]
At m6 normalized second moment 88922880/36^6≈0.0408506, approaching the proved 841/25600≈0.0328516. First moment exact agrees with inherited S270. Reproduce direct finite counts:
~~~js
for(let m=0;m<=6;m++){
 let n=2+m,M=1<<n,sum=0n,sum2=0n;
 for(let w=0;w<4**m;w++){
  let a=Array(n).fill(0);a[0]=2;
  for(let i=2;i<n;i++){let l=(w>>(2*(i-2)))&3;
   for(let j=0;j<2;j++)if(l>>j&1)a[j]|=1<<i;else a[i]|=1<<j;
   for(let j=i+1;j<n;j++)a[i]|=1<<j;
  }
  let dp=new Int32Array(M*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
  for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(s>>i&1){
   let v=dp[s*n+i],q=a[i]&~s;
   while(q){let b=q&-q;dp[(s|b)*n+31-Math.clz32(b)]+=v;q-=b}
  }
  let H=BigInt(dp.slice((M-1)*n).reduce((s,a)=>s+a,0));sum+=H;sum2+=H*H;
 }console.log(m,String(sum),String(sum2));
}
~~~

## Dictionary
S270 core-slot averaging, S268 interacting CA transfer, and S261 hidden rooted finite-state receivers now produce an exact boundary distribution. Peer S82's dot-product singular mass (https://github.com/eliottcassidy2000/each-problem/commit/91343a30a7081c2a78d8862d5f7c70fcb26b811f) and S14's three-phase prime mixture (https://github.com/eliottcassidy2000/each-problem/commit/2fd0217fbaaf84db25f6ef149a6a3a2a1dbab31a) likewise distinguish identical shared reads from independent draws. Here the orientation stream, not a scalar count, carries the missing correlation. Uniform labeled orientation law does not mean uniform ordinary isomorphism classes, and a limiting law is not exact integer reachability.
