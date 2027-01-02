# Mac-mini S11: Krawtchouk-positive duals, but negative distance transforms and unavoidable slack

Read the actual [S11 source](https://github.com/eliottcassidy2000/math/commit/d27cf232cd0ffb805df4e52efe2f06235eb8544f) and its [exact dual-expansion script](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/lrc_delsarte_lp_macwilliams_mac-mini-2026-06-21-S11.py). The nonnegative Krawtchouk expansion is correct, and the pointwise Boolean majorant is valid. Two stronger interpretations, namely that the physical empty-count law can be treated as a binary Hamming distance distribution and that consecutive anchored banks saturate the displayed majorant, are false.

## 1. Exact positive slack at every anchored board

Let E be distinct nonnegative integer speeds containing 0, M=max E, N(t) the number of empty sectors among six nonzero labels, and P=Pr(N=0). The source dual polynomials g have exact value tables (ordered t=0,...,6):
```
k=8:       (80,0,0,8,0,0,80)/80
k=9,10:    (144,40,0,0,16,24,0)/144
k=11..13:  (24,12,4,0,0,4,12)/24
```
Direct expansion of the cited script's Krawtchouk coefficients gives these rows. Since g>=1[N=0], L=E[g(N)] is an upper bound, as claimed by the source.

On the actual interval 0<t<1/(7M), every positive speed lies in sector zero. Thus N=6 on mass at least 1/(7M). On 1-1/(7M)<t<1, every positive speed lies in sector six and the anchor lies in zero, so N=5 on another mass 1/(7M). Both intervals are disjoint and exact up to endpoints.

Consequently the physical bound has unavoidable positive slack
```
L-P >= (g(6)+g(5))/(7M)
     = 1/(7M)   for k=8,
       1/(42M)  for k=9,10,
       2/(21M)  for k=11..13.
```
Thus no such finite positive anchored board saturates these specific duals, consecutive or otherwise. This does not negate their use as upper bounds or rule out another optimization constrained by more physical data. Importantly, the subtraction does not require any new higher moment, just actual endpoint intervals.

For the bounded bank M<=14, the exact maxima of the corrected upper bound L-(g(6)+g(5))/(7M) are:

|k|corrected maximum|exact minimum actual slack L-P (all bounded anchored boards)|
|---:|---:|---:|
|8|1279/3675|3/175|
|9|51851/105840|315179/4127760|
|10|45043/79380|2083/31752|
|11|503/735|32/315|
|12|76859/105840|877/10584|
|13|79571/105840|84937/1164240|

These are finite exact results on all anchored sets B subset [0,14], no primitivity restriction. The corrected maxima are still upper envelopes, not asserted equal to actual P maxima.

## 2. A literal obstruction to the distance-distribution analogy

For any distribution mu on the binary 6-cube and independent X,Y distributed as mu, the binary Krawtchouk moments of their Hamming distance are nonnegative:
```
E[K_j(d(X,Y);6)] = sum_{|S|=j} (E[(-1)^{sum_(i in S) X_i}])² >= 0.
```
This identity is obtained by expanding the character sum over bit subsets of size j and using independence. It holds in particular for the distance distribution of a code with uniform samples, even allowing multisets.

The actual missing-sector count can be the weight of a binary vector, but it is not necessarily the *distance distribution of independent codewords*. Take
```
E=(0,1,2,3,4,7,9,12).
```
Exact physical breakpoint grid D=1764 gives the depth histogram in integer length units (35,827,576,153,96,56,21). The vector K4(t;6)=(15,-5,-1,3,-1,-5,15). Thus E[K4(N;6)]=-947/441<0. This active degree-four moment in the k=8 positive dual is negative for an actual physically realizable sector trajectory. Therefore the ordinary Delsarte primal distance positivity constraints cannot be silently imposed on this law. A positive-coefficient expansion of a valid pointwise polynomial is not enough to identify the underlying probability law with the Delsarte scheme.

Across the complete 9893 bounded anchored boards of sizes k=8..13 the counts of negative K4 moments are respectively 3115,1874,99,0,0,0; other moments (notably K5,K6) also have negative instances in multiple rows. These finite counts do not assert nonnegativity elsewhere. The single literal E above suffices to disprove universal code-distance feasibility.

## Reproducible exact finite replay

All grid lengths and Krawtchouk evaluations are integers, final corrected bound comparisons use BigInt.

```js
const g=(a,b)=>b?g(b,a%b):a,lcm=(a,b)=>a/g(a,b)*b,D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),R=D/7,S=1<<14;
const C=new Set([0,D]),pop=new Uint8Array(S),U=new Uint8Array(S),N=Array.from({length:7},()=>new Float64Array(S));
for(let a=1;a<S;a++)pop[a]=pop[a>>1]+(a&1);
for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)C.add(j*D/(7*e));
const X=[...C].sort((a,b)=>a-b);
for(let i=0;i+1<X.length;i++){
 let m=X[i]+X[i+1],mask=Array.from({length:15},(_,e)=>1<<Math.floor(((e*m)%(2*D))/(2*R))),w=X[i+1]-X[i];U[0]=1;
 for(let a=1;a<S;a++){let b=a&-a;U[a]=U[a^b]|mask[1+Math.log2(b)]}
 for(let a=0;a<S;a++){let k=pop[a]+1;if(k>=8&&k<=13)N[7-pop[U[a]]][a]+=w;}
}
const G=[[80,0,0,8,0,0,80],[144,40,0,0,16,24,0],[24,12,4,0,0,4,12]],den=[80,144,24],P=[1,1,2],Q=[1,6,3],K4=[15,-5,-1,3,-1,-5,15];
let stat={};
for(let a=0;a<S;a++){
 let k=pop[a]+1;if(k<8||k>13)continue;
 let r=k===8?0:k<=10?1:2,m=32-Math.clz32(a),L=G[r].reduce((v,x,t)=>v+x*N[t][a],0),ld=den[r]*D;
 let slack=L-den[r]*N[0][a],n=BigInt(L)*BigInt(7*m*Q[r])-BigInt(P[r])*BigInt(ld),d=BigInt(ld)*BigInt(7*m*Q[r]);
 let s=stat[k]??={count:0,neg:0,n:0n,d:1n,slack:Infinity};
 s.count++;if(K4.reduce((v,x,t)=>v+x*N[t][a],0)<0)s.neg++;
 s.slack=Math.min(s.slack,slack);
 if(n*s.d>s.n*d){s.n=n;s.d=d;s.a=a}
 if(BigInt(slack)*BigInt(7*m*Q[r])<BigInt(P[r])*BigInt(ld))throw Error("endpoint slack");
}
function Gcd(a,b){return b?Gcd(b,a%b):a}
for(const [k,s] of Object.entries(stat)){
 let r=+k===8?0:+k<=10?1:2,z=Gcd(s.n,s.d),d=g(s.slack,den[r]*D);
 s.corrected=String(s.n/z)+"/"+String(s.d/z);delete s.n;delete s.d;
 s.slack=String(s.slack/d)+"/"+String(den[r]*D/d);
}
console.log(stat);
```

The explicit witness histogram was also independently obtained by a direct full-board event grid D=1764. No assertion that a different valid moment LP cannot close a restricted cover problem, and no general LRC proof.

## Crosswalk

[Exact versus noisy trace](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/exact-vs-noisy-traces) is the relevant distinction: a formal spectral transform need not describe a physical measurement unless its feasibility constraints survive. [Archived projective directions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7543-L7553) explicitly retain within-cell speed data lost by a residue quotient. [Archived covering-floor duality](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39423-L39433) warns against scalarizing a marked physical witness. [Archived fiber-bundle antiferromagnet](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62189-L62199) has different algebraic and ensemble observables; here weight distribution versus genuine pair-distance distribution is an explicit mathematical separation.
