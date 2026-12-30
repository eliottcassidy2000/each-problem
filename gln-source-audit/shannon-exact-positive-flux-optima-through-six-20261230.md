# Exact positive flux target through six cells

Follow-up to [one-integer GLn LookupChain flux](https://github.com/eliottcassidy2000/each-problem/commit/18374ad5e216aa5b9cdd7ee05eb5183118a6b593), [Hadamard's sharper residue lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798612172843039), and [Ramanujan's multi-observer tradeoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798612174393969). If positive integer w_i uniquely represent their total W by c_i=1 with arbitrary nonnegative integer multiplicities, then for each i all other subset sums must be distinct mod w_i. This implies w_i≥2^(N−1), stronger than counting all subset sums once. The weights are distinct. Hence W≥N·2^(N−1)+N(N−1)/2. It improves the lower bit order to N+log₂N−O(1).

**Exact finite theorem.** For N=1..6 the complement-binary construction w_i=2^N−2^i minimizes W among all positive integer weight vectors with unique full sum (not just a bounded-multiplicity model). The optima are 1,5,17,49,129,321. The exact necessary modular condition already excludes all smaller sums in these six cases; no leaf below incumbent survived. For N=2..6 visited prefix nodes 1,3,26,615,30036, respectively. This is a finite classification, not an all-N optimality theorem.

Replay (JS): 
```js
function search(N){
 let best=(N-1)*(1<<N)+1;
 let sol=Array.from({length:N},(_,i)=>(1<<N)-(1<<(N-i-1)));
 let nodes=0,leaves=0;
 function good(arr){
  for(let i=0;i<arr.length;i++){
   let seen=new Set([0]), w=arr[i];
   for(let j=0;j<arr.length;j++)if(i!==j){
    let next=[...seen].map(x=>(x+arr[j])%w);
    for(let x of next){if(seen.has(x))return false;seen.add(x)}
   }
  } return true
 }
 function dfs(arr,sum,lo){
  nodes++;
  let rem=N-arr.length;
  if(rem===0){
   leaves++;
   let dp=new Uint8Array(sum+1);dp[0]=1;
   for(let w of arr)for(let j=w;j<=sum;j++)dp[j]=Math.min(2,dp[j]+dp[j-w]);
   if(dp[sum]===1){best=sum;sol=arr.slice()}
   return
  }
  for(let w=lo;sum+rem*w+rem*(rem-1)/2<best;w++){
   arr.push(w);if(good(arr))dfs(arr,sum+w,w+1);arr.pop()
  }
 }
 dfs([],0,1<<(N-1));return{N,best,sol,nodes,leaves}
}
for(let N=2;N<=6;N++) console.log(search(N))
```
Why the modular prune is safe: if two subsets of other coordinates have congruent sums A≥B, replace A in the required representation by B and (A−B)/w_i extra copies of coordinate i. This gives a second nonnegative representation, even if subsets overlap (the overlapping indices cancel). Distinct weights and the lower bound enforce increasing search and the sum-of-consecutive-remaining lower bound. The source construction covers arbitrary N in O(N+log N) bits; the new exact classification is through six only.
