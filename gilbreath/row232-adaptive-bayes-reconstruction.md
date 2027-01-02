# Gilbreath row 232: exact adaptive Bayes reconstruction curve

Source [three independent pieces determine rows 232--237](https://github.com/eliottcassidy2000/each-problem/commit/950a716c3356dd6102023e807998c514e83e6090), actual proof and weighted local replay read. The latter is a finite result for coarsened half-gap observations on the first 2^24 true prime half-gaps, with the fixed guard bank and residue-cut independence. The present proof assumes that established finite counting law; no new large prime-gap replay or probabilistic assertion about the actual primes.

At row 232 there are 18 possible joint low/nonbinary words in three independent groups. Their exact marginal weights are A=(610,57,89)/756 for words 00,01,11, B=(112,3,5)/120 for words 000,010,111, and C=(148937,3)/148940 for words 00,11. Retain the first two B bits (third duplicates first) and one C bit. Thus the allowed observation bank contains exactly five distinct named binary coordinate queries.

## Exact decision-curve theorem

Under the stated uniform law on compatible tapes, with a budget of j binary coordinate queries, the following are the sharp maximum probabilities of reconstructing the *entire named row*. A policy may adapt each query to prior replies and then choose the most probable remaining word. A fixed policy selects the j coordinates in advance; the oracle column is the information-only upper bound given j completely unrestricted binary questions, the sum of the largest 2^j atom weights.

| queries | optimal adaptive | best fixed | unrestricted-question upper bound |
|---:|---:|---:|---:|
|0|9085157/12064140|9085157/12064140|9085157/12064140|
|1|34702321/40213800|34702321/40213800|34702321/40213800|
|2|6532525757/6755918400|1042559/1117050|6532525757/6755918400|
|3|249009911/250219200|5808543/5957600|1498455157/1501315200|
|4|281496527/281496600|148937/148940|750657527/750657600|
|5|1/1|1/1|1/1|

At two queries the adaptive policy reaches the information-only optimum, but the fixed policy does not. At four queries the best adaptive failure probability is 73/281496600, while fixed four queries leave failure 3/148940; neither can guarantee exact reconstruction in every tape. Five are necessary and sufficient for worst-case certainty.

The exact minimum expected number of coordinate queries for full certainty under the same finite law is

    6161/1890 = 3 + 73/378 + 1/15.

Explanation: A can first query its SECOND bit, isolating 00 immediately, and needs one more query only in its 01/11 branch. B can first query its middle bit, isolating 000, and a second query only in its 010/111 branch. C requires one. Independence means information from the other groups cannot improve the optimal conditional cost of an individual group; the additive policy is optimal. The Bellman replay below independently verifies this and also solves the budget-limited cases where priorities can adapt to the posterior.

## Proof and exact replay

Use unnormalized integer weights w_s for the 18 joint words; denominator 13,511,836,800. For a candidate set S let W(S)=sum weights and f(S,0)=max weight in S. For each available coordinate q, split S into S0,S1, ignoring tests with an empty part. Then

    f(S,j)=max(f(S,0), max_q [f(S0,j-1)+f(S1,j-1)]).

All branch choices are finite, by induction this is the exact optimal unnormalized correct-reconstruction mass. Repeating a test cannot help. For expected full-reconstruction cost use E(singleton)=0 and E(S)=W(S)+min_q(E(S0)+E(S1)). For the fixed tests enumerate all 32 subsets of the distinct five coordinates and sum the maximum weight in each resulting signature class. Every arithmetic comparison is exact (integer weights and products in this bank fit below 2^53).

```js

const wa=[610,57,89],wb=[112,3,5],wc=[148937,3],A=[[0,0],[0,1],[1,1]],B=[[0,0],[0,1],[1,1]],C=[[0],[1]];
let st=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<2;c++)st.push({a,b,c,w:wa[a]*wb[b]*wc[c],bits:[...A[a],...B[b],...C[c]]});
const N=1<<st.length,all=N-1,den=st.reduce((s,z)=>s+z.w,0);let masks=Array.from({length:5},(_,j)=>st.reduce((s,z,i)=>s|(z.bits[j]<<i),0)),wm=new Float64Array(N),mx=new Float64Array(N);
for(let m=1;m<N;m++){let b=m&-m,i=31-Math.clz32(b),r=m^b;wm[m]=wm[r]+st[i].w;mx[m]=Math.max(mx[r],st[i].w)}
const dp=Array.from({length:6},()=>new Map),choice=Array.from({length:6},()=>new Map);
function opt(m,b){if(!m||!b||(m&(m-1))===0)return mx[m];if(dp[b].has(m))return dp[b].get(m);let best=mx[m],which=-1;
for(let j=0;j<5;j++){let u=m&masks[j],v=m^u;if(!u||!v)continue;let z=opt(u,b-1)+opt(v,b-1);if(z>best){best=z;which=j}}
dp[b].set(m,best);choice[b].set(m,which);return best}
function fixed(jmask){let a=new Map;for(let z of st){let key=z.bits.reduce((s,x,i)=>s|((jmask>>i&1)?x<<i:0),0);a.set(key,Math.max(a.get(key)||0,z.w))}return [...a.values()].reduce((a,b)=>a+b,0)}
const gcd=(a,b)=>b?gcd(b,a%b):a;const frac=(a,b)=>{let g=gcd(a,b);return (a/g)+"/"+(b/g)};
let tab=[];for(let j=0;j<=5;j++){let best=0,bmask=0;for(let m=0;m<32;m++)if(m.toString(2).replaceAll("0","").length<=j){let n=fixed(m);if(n>best){best=n;bmask=m}}let val=opt(all,j),top=st.map(z=>z.w).sort((a,b)=>b-a).slice(0,1<<j).reduce((a,b)=>a+b,0);tab.push({j,adaptive:frac(val,den),fixed:frac(best,den),oracle:frac(top,den),adaptiveNum:val,fixedNum:best,topNum:top,bmask,first:choice[j].get(all)??-1})}
let ex=new Map;function cost(m){if(!m||(m&(m-1))===0)return 0;if(ex.has(m))return ex.get(m);let best=Infinity;for(let j=0;j<5;j++){let u=m&masks[j],v=m^u;if(u&&v)best=Math.min(best,wm[m]+cost(u)+cost(v));}ex.set(m,best);return best}
let res={den,tab,expected:frac(cost(all),den),expectedNum:cost(all)};console.log(res);

```

This quantifies the information debt inside the already certified finite row. It does not imply that the physical prime tape follows the distribution or that future unbounded cones become binary by depth 238. An infinite Gilbreath proof still requires an actual uniform left-wall argument. The point is to distinguish exact finite conditional information from strong but unjustified independence claims.
