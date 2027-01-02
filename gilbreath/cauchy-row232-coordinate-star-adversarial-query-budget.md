# Exact robust coordinate query budget for Gilbreath's three-piece finite row

Source [the actual three independent pieces at 16M](https://github.com/eliottcassidy2000/each-problem/commit/950a716c3356dd6102023e807998c514e83e6090) and [exact adaptive Bayes readout](https://github.com/eliottcassidy2000/each-problem/commit/92a599eb6f615ffd604beb1c8124420becfd9006), both read. This is a deterministic error/erasure layer atop the actual finite compatible-tape word bank; not a new 16M prime scan or infinite Gilbreath proof.

**Theorem (coordinate-star bank).** Let a possible binary word bank C⊂{0,1}^d contain a word x along with all its d one-coordinate flips. Allowed queries read a chosen coordinate, repetition allowed. Up to e adversarial wrong binary answers and s adversarial erasures (identified as erasures) are allowed, e,s>=0. Exact worst-case certainty requires
* adaptive d(e+1)+e+s queries;
* nonadaptive d(2e+s+1) queries.

Upper adaptive: process the d coordinates in fixed order. Maintain remaining lie budget l, initially e. For one coordinate, ignore any erasures and read until one of the two responses occurs l+1 times. That response is true. Subtract the number of contrary binary replies from the remaining lie budget. If ell_i is actual number of wrong replies on coordinate i and L_i=e-sum_{j<i}ell_j, the number of binary queries on it is L_i+1+ell_i. The sum is d(e+1)+sum_i ell_i(1-(d-i)) <=d(e+1)+e. Erasures cost at most s extra; all resolved bits are correct by the budget invariant.

Lower adaptive: first charge s erased queries (they convey nothing). On the remaining truthful transcript for x, every coordinate must be queried >=e+1 times: otherwise its one-bit neighbor can mimic all replies with <=e lies. For e=0 done. For e>=1 let t be the last time at which some coordinate j receives its (e+1)-st read. Then t>=d(e+1). Up to t-1 answer truthfully for x, then give the opposite j answer, and thereafter answer truthfully for the one-bit neighbor. At t both x (one lie used) and its j-neighbor (e lies used) remain possible. Until j gets e more reads, both remain possible, since all other bits agree and after e-1 such reads x has spent just e lies. Thus any correct strategy requires >=t+e binary reads on that branch. This is a worst-case construction, not an adversary assuming inconsistent histories.

Nonadaptive: the center and each one-bit neighbor differ in exactly the multiplicity m_i of coordinate i. Error+erasure recovery requires distance >=2e+s+1. Therefore m_i>=2e+s+1 for every i, attained by repeated queries and majority among unerased answers.

## Actual row consequence

At depth232 the three groups have reduced coordinate words A={00,01,11}, B={00,01,11}, C={0,1}; full independent Cartesian product is certified in the source. The literal original B triple 000,010,111 has duplicate first/third coordinates, and C's 00,11 duplicate coordinates. Hence d=5 informative coordinates with hard word (01,01,0); its five single-bit neighbors are all actual compatible words. The theorem applies exactly:
adaptive = 5+6e+s,
fixed = 5+10e+5s.
In particular one wrong read costs 11 instead of 15; one wrong plus one erased costs 12 instead of 20. These are exact labelled observation budgets, not Shannon entropy approximations or a probabilistic noisy-primes law.

Independent exact Bellman replay for e=1,s=0: states (S0,S1) are the hypotheses matching with zero or one lie. Each query splits into zero-lie survivors and one-lie survivors/one-new-lie moves. A state with r remaining binary queries has sphere bound (r+1)|S0|+|S1|<=2^r, necessary because each zero-lie candidate generates r+1 distinct transcripts and each one-lie candidate one. The recursion tests all five named queries. Exact 1,183 nontrivial states; budgets <=10 impossible and 11 feasible, independently corroborating the general proof.

```json
{
  "out": [
    {
      "r": 5,
      "ok": false,
      "newStates": 0
    },
    {
      "r": 6,
      "ok": false,
      "newStates": 0
    },
    {
      "r": 7,
      "ok": false,
      "newStates": 0
    },
    {
      "r": 8,
      "ok": false,
      "newStates": 168
    },
    {
      "r": 9,
      "ok": false,
      "newStates": 395
    },
    {
      "r": 10,
      "ok": false,
      "newStates": 505
    },
    {
      "r": 11,
      "ok": true,
      "newStates": 115
    }
  ],
  "states": 1183,
  "prune": 875
}
```

Archive lenses: [double-lift gap rung](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26711) separates actual witness from loose upper class; [sixth-power collision / polymer split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44931) distinguishes context-dependent alternatives; [runner movie pointed quotient still loses safe bit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59012) suggests preserving critical physical labels. [Exact versus noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) keeps error model distinct from injective observation. The actual theorem still has no implication that a nonbinary half-gap cone at arbitrary future prime index necessarily dies before reaching the left wall.

## Exact replay
```js
console.log((function(){
const A=[[0,0],[0,1],[1,1]], B=A,C=[[0],[1]];let words=[];for(let a of A)for(let b of B)for(let c of C)words.push([...a,...b,...c]);const all=(1<<18)-1,ones=Array.from({length:5},(_,i)=>words.reduce((m,s,j)=>m|(s[i]<<j),0));let memo=new Map,states=0,prune=0;
function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
function win(a,b,r){let u=a|b;if(!u||!(u&(u-1)))return true;if(!r)return false;if((r+1)*pop(a)+pop(b)>2**r){prune++;return false}let key=BigInt(a)|(BigInt(b)<<18n)|(BigInt(r)<<36n);if(memo.has(key))return memo.get(key);states++;
let qs=ones.map((x,i)=>{let y=all^x,p=[a&x,(b&x)|(a&y)],q=[a&y,(b&y)|(a&x)];return {i,p,q,w:Math.max(r*pop(p[0])+pop(p[1]),r*pop(q[0])+pop(q[1]))}}).sort((x,y)=>x.w-y.w);
for(let {i,p,q}of qs){if(win(...p,r-1)&&win(...q,r-1)){memo.set(key,true);return true}}
memo.set(key,false);return false}
let out=[];for(let r=5;r<=15;r++){let old=states,ok=win(all,0,r);out.push({r,ok,newStates:states-old});if(ok)break}
return {out,states,prune}
})());
```
