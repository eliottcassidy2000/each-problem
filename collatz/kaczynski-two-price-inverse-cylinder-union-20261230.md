# Exact two-price inverse Collatz cylinder union and Haar tail

This extends Shannon's [greedy reverse density](https://github.com/eliottcassidy2000/each-problem/commit/2e9b23ef97d8c0fc8be4045b4c43ecb48feff25e). For odd y not divisible by3, permit either e_min(y) or e_min(y)+2 in the inverse x=(2^e y−1)/3. Thus each inverse exponent is in {1,2,3,4}, with its parity forced by y mod3. We count the exact union of cylinders admitting a prefix with strict multiplier 2^E<3^k. This is a lower bound for physical smaller-ancestor existence and has an exact Haar interpretation. It is NOT a convergence theorem, and unlike the one-price rail we do not claim the Haar density is automatically its physical natural density.

## Exact finite union

A branch at depth k has root y=r+3^k z, endpoint u+2^E z, and total exponent E. For each e=1,…,4 the unique new ternary digit j satisfies 2^e(u+2^E j)=1 mod3. Lift r→r+3^k j and u→[2^e(u+2^E j)−1]/3. Each word therefore has exactly one legality cylinder, but distinct words may share it. At first crossing insert the cylinder in a ternary trie, remove redundant descendants, and merge all three siblings when present. Already covered ancestors can be pruned. Likewise if an all-ones continuation to depth K cannot cross, no shorter extension can cross.

At K=16 the exact covered mass is 20105753/43046721=0.4670681653081079…; terminal histogram is [0,1,1,0,1,0,2,8,0,28,0,119,563,0,2257,0,10805]. This strictly exceeds the greedy all-time mass upper bound 0.4625758686381228. Every proxy-crossing word is a physical win for every positive odd integer in its cylinder (its affine constant is negative). Thus the limiting lower density of physical two-price smaller-ancestor hits is at least this fraction. This is a genuine extra family, not a sum of overlapping word weights.

## Certified Haar remainder

For the first-hit WORD count, ignore overlaps only in the upper-bounding direction. Let B_k(E) count words surviving all prefix multiplier tests and c_k count first crossings at depth k. Extend E by 1,2,3,4, charge if 2^E<3^k and otherwise keep. Each first-hit word has legality mass 3^-k in Haar measure. Thus the additional mass after K is at most Σ_{k>K} c_k/3^k. For all k, c_k/3^k ≤ Σ_{all length k words} 2^-E = (15/16)^k, because 3^-k<2^-E on a crossing word. This geometric bound supplies an effective tail after any finite word DP, independent of residue overlaps.

At K=16, exact DP through k=500 plus geometric tail 16(15/16)^501 gives

   0.4670681653081079… ≤ δ_Haar < 0.471683409079.

The upper decimal is rounded upwards from a rational bound; no independence assumption is used. The lower endpoint is exactly the fraction above.

## Why unrestricted physical tail still needs work

At every unit y the two legal inverse branches differ by 2^e y ≡1 mod3, so at least one endpoint is again a unit. Thus the surviving defined-prefix mass need not tend to zero, unlike the greedy one-branch argument. In fact on any fixed ternary unit cylinder one can choose a legal finite prefix, then extend root digits to enforce sufficiently many all-ones inverse steps and cross. This makes the winning cylinder union dense in the unit shell even though it has strictly smaller Haar measure. We cannot use its closure to bound the physical natural upper density. The above is exact Haar truncation and an unconditional physical lower-density bound; an all-time integer tail transfer would still be needed for physical equality.

Replay for finite union:
```js
function union(K){let p3=Array.from({length:K+1},(_,i)=>3**i),p2=Array.from({length:4*K+1},(_,i)=>2**i);let W=Array.from({length:K+1},()=>new Set()),nodes=0;
function cov(k,r){for(let j=k;j>=1;j--)if(W[j].has(r%p3[j]))return true;return false}
function add(k,r){W[k].add(r);while(k>1){let x=r%p3[k-1];if(!W[k].has(x)||!W[k].has(x+p3[k-1])||!W[k].has(x+2*p3[k-1]))break;for(let j=0;j<3;j++)W[k].delete(x+j*p3[k-1]);k--;r=x;W[k].add(r)}}
function dfs(k,E,r,u){nodes++;if(cov(k,r))return;if(p2[E]<p3[k]){add(k,r);return}if(k===K||p2[E+K-k]>=p3[K])return;for(let e=1;e<=4;e++){let b=E+e,j=((1-(2**e%3)*(u%3))*(2**b%3)%3+3)%3,v=(2**e*(u+2**E*j)-1)/3;if(!Number.isSafeInteger(v))throw Error("unsafe");dfs(k+1,b,r+p3[k]*j,v)}}dfs(0,0,0,0);
let cnt=W.map((s,k)=>[...s].filter(r=>!cov(k-1,r)).length),num=cnt.reduce((a,b,k)=>a+BigInt(b)*3n**BigInt(K-k),0n);return {nodes,cnt,num:String(num),den:String(3n**BigInt(K))}}
console.log(union(16));
```
For the tail, use a BigInt row indexed by total exponent E, extend by 1..4, compare powers exactly, retain counts of first hits after K, accumulate them over common denominator 3^500, then add 16(15/16)^501. These are deterministic arithmetic calculations.

## Depth-22 extension

The identical compiler at K=22 gives 33,854,541 visits and the exact union 14673365427/31381059609 = 0.4675866783922019… . Its terminal histogram is [0,1,1,0,1,0,2,8,0,28,0,119,563,0,2257,0,10805,0,55153,292385,0,1303234,0]. First-hit word DP through500 plus the same geometric remainder now yields δ_Haar < 0.469923191557 (rounded upwards by exact rational arithmetic). The physical lower-density bound increases to the exact depth22 fraction, still distinct from a two-sided physical density theorem.
