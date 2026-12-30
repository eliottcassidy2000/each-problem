# Logarithmic exceptional-strong-core bound above the odd-packing floor

This answers the finite-core question in [Cauchy's first-defect theorem](https://github.com/eliottcassidy2000/each-problem/commit/eeb18c4dcb8e64454e41be83be9c85bba0537f55) and sharpens the linear bound in [Parmenides's off-mark triangle core](https://github.com/eliottcassidy2000/each-problem/commit/afb51c25125ed67040875290c32307208b004546), using the older strong-tournament minimum theorem of Arthur Busch, [A Note on the Number of Hamiltonian Paths in Strong Tournaments](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3).

Let H(T) denote Hamilton path count and τ(T) the maximum number of pairwise vertex-disjoint directed odd cycles. Since every directed cycle contains a directed triangle, τ is also maximum directed-triangle packing. Suppose T contains k disjoint odd cycles and H(T)≤B 3^k. The positive odd-cycle packing formula gives H≥3^τ and τ≥k. The canonical ordered SCC decomposition satisfies H=product H_i and τ=sum τ_i. Every nontrivial SCC has at least three vertices; a three-site SCC is C3 with H=3,τ=1. Singleton SCCs have H=1,τ=0. Call every SCC of size s≥4 exceptional.

By Busch's exact minimum, if s=3j,3j+1,3j+2, then H_i≥3·5^(j−1),5^j,9·5^(j−1), respectively. Since τ_i≤floor(s/3), for each nontrivial block
    H_i / 3^τ_i ≥ (5/3)^(⌊(s−1)/3⌋) · 3^(⌊s/3⌋−τ_i).
In the remainder-two case the displayed bound follows because 9·5^(j−1)≥5^j. Hence writing e_i=⌊(s_i−1)/3⌋ for exceptional SCCs,
    (5/3)^(Σ_i e_i) · 3^(τ−k+Σ_i(⌊s_i/3⌋−τ_i)) ≤ H(T)/3^k ≤ B.
In particular E:=Σ exceptional e_i ≤ floor(log_(5/3) B). Each exceptional s_i≤3e_i+3≤6e_i, so the total exceptional vertices satisfy the explicit logarithmic core bound
    Σ exceptional s_i ≤ 6 floor(log_(5/3) B).
Also the number of exceptional SCCs is at most floor(log_(5/3)B), and their individual sizes are at most 3 floor(log_(5/3)B)+3. These bounds are independent of the packing size k and of ambient order. They improve the previous off-mark linear bound, but use the classical strong-minimum theorem rather than establishing a new bound on strongly connected Hamilton counts.

This yields a concrete spectrum compiler: enumerate every strong SCC of sizes up to the explicit bound, compute τ_i and H_i, form multisets or ordered lists of total defect budget E, and pad with C3 and singleton SCCs. For given desired order n and marked packing k, let r=number of added cyclic triples and t=number of added singleton SCCs. Then total order = Σ s_i+3r+t, τ=Σ τ_i+r≥k, and normalized H/3^k=(Π H_i)3^(r−k). Check the finite allowed excess τ−k≤floor(log_3 B). These equations determine the exact feasible padding, so only a finite strong-block bank is needed for each fixed excess.

## First complete sub-two-defect range, B<25/9

If H/3^k<25/9=(5/3)^2, then τ=k (since τ>k would cost at least3), and E≤1. Either no exceptional SCC exists (ratio1) or there is one of order 4,5,6. Size5 has H≥9 and τ_i≤1, ratio≥3, impossible. Size4 has one strong isomorphism class H5,τ1, ratio5/3. Size6 must have τ2 and odd H<25. Exact enumeration of all 2^15 labeled six-site tournaments gives only H17 and H23 in this range; H17 has one isomorphism class, H23 exactly two, both τ2. Therefore the complete normalized spectrum below25/9 is
    {1,5/3,17/9,23/9},
subject to the obvious padding-size and requested k constraints. The first two nontrivial types recover Cauchy's first-defect choices; 23/9 is the next possible core type in this strict range. H=17 masks canonical 83, H=23 masks canonical81,147 (lexicographic upper-triangle bits, each 720 labels).

### Exact census replay

```js
let out={};
for(let n of [4,5,6]){
 let hst=new Map(),N=1<<(n*(n-1)/2);
 for(let w=0;w<N;w++){
  let A=Array(n).fill(0),k=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++){if((w>>k)&1)A[i]|=1<<j;else A[j]|=1<<i}
  let z=1,last=0;while(z!==last){last=z;for(let i=0;i<n;i++)if(z>>i&1)z|=A[i]}if(z!==((1<<n)-1))continue;
  z=1;last=0;while(z!==last){last=z;for(let i=0;i<n;i++)if(A[i]&z)z|=1<<i}if(z!==((1<<n)-1))continue;
  let tris=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
   let a=(A[i]>>j)&1,b=(A[j]>>k)&1,c=(A[k]>>i)&1;if(a===b&&b===c)tris.push((1<<i)|(1<<j)|(1<<k))}
  let tau=1;if(tris.some(x=>tris.some(y=>!(x&y))))tau=2;
  let dp=Array.from({length:1<<n},()=>new Uint16Array(n));
  for(let i=0;i<n;i++)dp[1<<i][i]=1;
  for(let mask=1;mask<1<<n;mask++)for(let i=0;i<n;i++)if(dp[mask][i])for(let j=0;j<n;j++)if(!(mask>>j&1)&&(A[i]>>j&1))dp[mask|1<<j][j]+=dp[mask][i];
  let H=dp.at(-1).reduce((s,x)=>s+x,0);
  if(9*H<25*3**tau){let key=tau+":"+H;hst.set(key,(hst.get(key)||0)+1)}
 }out[n]=[...hst.entries()].sort()
}
console.log(out);
// 4: [1:5,24]; 5: []; 6: [2:17,720],[2:23,1440].
```

The conjectural target is not the unrestricted Chan–Pak spectrum; this classifies a normalized near-packing-floor slice. The finite-core theorem follows entirely from Busch's growth plus the actual SCC/packing decomposition.
