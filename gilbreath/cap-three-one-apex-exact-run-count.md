# A cap-three apex can have full Boolean degree and low counting cost

[Fixed-parity high-bit formula](https://github.com/eliottcassidy2000/math/commit/d87fd1464ce47a8967babd0feb47b5ca6b5ea1e9) · [Cap-two global pin elimination](https://github.com/eliottcassidy2000/each-problem/blob/8b120796ae8445e89db7f5a5f2224889a3741239/gilbreath/cap-two-fixed-parity-global-pascal-screen.md).

For one supplied cap-three cone, fix the seed parity and allow arbitrary **unary** masks on the seed heights. Determine whether either apex height matching the parity is possible, and count all assignments giving each height. No intermediate height masks are being enforced. The exact count for this problem takes **linear many integer additions/subtractions** after supplying the last nonzero parity depth and its Pascal start stencil. This holds even when the apex has full Boolean degree.

## Convert all the nonlinear terms to weighted runs

If the seed parity is all zero, divide by two and count the one XOR condition directly. Otherwise set b_i=1 iff the actual seed height is 0 or 3. This simply relabels the two choices in each seed unary mask using its fixed parity. Let L be the last nonzero Rule 90 depth plus one. By the linked formula the apex high bit is XOR of selected length-L all-ones intervals in b, with weights c_s∈{0,1} at their starting positions s. The selected start indices are the relevant Pascal submasks; the following algorithm works for *any* c.

Use 1-based positions and let P(j)=XOR_(s≤j)c_s, with P(0)=0. A run of ones between zero at j and the next zero at i contributes nothing if i−j−1<L. Otherwise it contributes precisely P(i−L) XOR P(j), since it fully contains the starts j+1,…,i−L. Use virtual zeros at 0 and n+1.

Let Z_j be the two-vector of counts for prefixes ending with a zero at j, indexed by their parity of selected intervals. To form Z_i, sum over possible last zeros j<i after rejecting any candidate run containing a forced zero. This imposes the single lower bound j≥last preceding position at which 1 was forbidden. If the seed unary mask forbids zero at i, set Z_i=0. For the short runs j>i−1−L, sum Z_j unchanged using an ordinary prefix-sum array. For the long runs j≤i−1−L, sum Z_j swapped by P(j) from a second prefix-sum array, then swap the result by P(i−L). Thus each update takes constant integer work. Z_(n+1) gives both answers. Bit lengths are O(n), so this bound is linear in the number of additions, not a claim about linear bit complexity on the longest integers.

For an odd apex, the formula specializes to an AND over the whole hull: **under a separately proved cap three**, any one known seed height of 1 or 2 already forces the apex to be 1. This is a direct sufficient subgoal toward the base claim, not an argument that the required cap or witness height exists all the way along the prime wall. The linear counting routine handles even apexes as well, does not solve simultaneous intermediate height pins, and assumes fixed parity. In the [actual matched 89/211 prime windows](https://github.com/eliottcassidy2000/math/blob/173c1d7f90a22be5ee440dcdc83f595c7091ee53/research/gilbreath_actual_prime_cap_three_parity_matched_distinct_apexes_20261215.md), the one unpinned top-safe selector makes exactly the difference between one of each apex type and a fixed output.

## Replay

10,000 deterministic short unary masks, interval lengths and start weight lists were compared with direct enumeration of every allowed binary tape.

```js
function fast(allow,starts,L){
 const n=allow.length,P=Array(n+1).fill(0),A=Array.from({length:n+2},()=>[0n,0n]),B=Array.from({length:n+2},()=>[0n,0n]);
 for(let i=1;i<=n;i++)P[i]=P[i-1]^(starts[i-1]||0);
 A[1][0]=1n; B[1][0]=1n;
 let lo=0;function sum(T,a,b,k){return a>b?0n:T[b+1][k]-T[a][k];}
 for(let i=1;i<=n+1;i++){
  let end=i-1,cut=end-L,a=[0n,0n];
  if(i===n+1||(allow[i-1]&1))for(let k=0;k<2;k++)
    a[k]=sum(A,Math.max(lo,cut+1),end,k)+sum(B,lo,cut,k^P[Math.max(0,end-L+1)]);
  if(i===n+1)return a;
  A[i+1]=A[i].map((v,k)=>v+a[k]); B[i+1]=B[i].map((v,k)=>v+a[k^P[i]]);
  if(!(allow[i-1]&2))lo=i;
 }
}
let state=7941;const rand=n=>(state=(Math.imul(state,1664525)+1013904223)>>>0,(state>>>9)%n);
for(let t=0;t<10000;t++){let n=1+rand(12),L=1+rand(n),A=Array.from({length:n},()=>1+rand(3)),S=A.map((_,i)=>i<=n-L?rand(2):0),ans=[0n,0n];for(let b=0;b<1<<n;b++){if(A.some((a,i)=>!(a&(1<<((b>>i)&1)))))continue;let k=0;for(let j=0;j+L<=n;j++)if(S[j]&&((b>>j)&((1<<L)-1))===((1<<L)-1))k^=1;ans[k]++;}if(String(ans)!==String(fast(A,S,L)))throw Error(JSON.stringify({n,L,A,S,ans:ans.map(String),got:fast(A,S,L).map(String)}));}
console.log(10000);
```
