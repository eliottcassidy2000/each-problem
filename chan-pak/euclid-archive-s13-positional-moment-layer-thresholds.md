# Exact positional-moment thresholds for literal S2 layers and false reflection palindromes

Archive S13 [handoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2276-from-boxeph-2026-07-14-codex-s13-exact-n9-relation.md), [THM-818](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-818-n9-lower-collision-relation-reduction.md), and its actual completion [THM-828](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-828-n9-s2-parity-syndrome-join-reduction.md) (58 n=9 reflection doubletons, repaired by one chirality bit). Here we generalize the *literal layer* guarantee and its exact failure threshold, not the full lower-node codec.

On a length-m mirror layer, take each four-state label's count and positional power moments through order k. The fixed-layer two-state case is included. Put M_k=min m for which two different subsets of {0,...,m−1} have identical moments j=0,...,k.

**Exact theorem.** For either alphabet (at least two letters), all labelled words of length m are reconstructed by these moment reads iff m<M_k. Moreover if the alphabet is the four ordered mirror-pair states, the same threshold is sharp for detecting whether a word equals its reflected word (exchange 01/10). The six first thresholds are

| k (highest moment) | M_k (first collision width) | first order n of possible raw-sidecar failure |
|---:|---:|---:|
| 0 | 2 | 6 |
| 1 | 4 | 10 |
| 2 | 7 | 16 |
| 3 | 12 | 26 |
| 4 | 16 | 34 |
| 5 | 23 | 48 |

Proof of equivalence: moment equality for a letter compares two subsets. Cancel common sites, leaving disjoint sets A,B. Conversely put one letter on A and another on B, exchange the two in the rival word, and fill remaining positions with a common label. For the reflection-palindrome failure choose 01 on A, 10 on B, 00 elsewhere. All positional moments of the reflected word agree but the words differ, giving a false reflected palindrome even when every other layer is fixed. For an n-tournament raw S2 board the largest nonfixed mirror layer has length floor((n−2)/2); the apex-zero fixed layer does not have more free positions. Thus first possible raw sidecar failure is n=2M_k+2. This neither constructs equal face-node observations nor claims that Lambda_n itself fails there.

Explicit disjoint witnesses, by k:
- 0: {0} vs {1}.
- 1: {1,2} vs {0,3}.
- 2: {0,4,5} vs {1,2,6}.
- 3: {1,2,9,10} vs {0,4,7,11}.
- 4: {0,5,6,7,13,14} vs {1,2,8,9,10,15}.
- 5: {0,5,6,16,17,22} vs {1,2,10,12,20,21}.

The lower bounds were exhausted over subsets for k≤4, and independently by signed meet-in-the-middle for k=5 through width 22. Testing width M_k−1 excludes all smaller widths by zero padding. The code below gives a uniform finite proof check; the largest half in the exclusion tests has 3^11=177147 assignments (the width-23 witness test scans up to 3^12). All sums are exact integers well within IEEE safe range in these tests.

```js
const cases=[[0,2],[1,4],[2,7],[3,12],[4,16],[5,23]];
function collides(k,m){
 const h=Math.floor(m/2), P=Array.from({length:m},(_,i)=>Array.from({length:k+1},(_,j)=>i**j));
 const store=new Map(), zl=(3**h-1)/2,zr=(3**(m-h)-1)/2;
 function enumerate(lo,hi,cb){
  const a=Array(k+1).fill(0);
  function rec(i,id){
   if(i===hi)return cb(a,id);
   for(let v=-1;v<=1;v++){
    for(let j=0;j<=k;j++)a[j]+=v===-1?-P[i][j]:P[i][j];
    if(rec(i+1,id*3+v+1))return true;
   }
   for(let j=0;j<=k;j++)a[j]-=P[i][j];
   return false;
  }return rec(lo,0);
 }
 enumerate(0,h,(a,id)=>{const key=a.join(',');if(!store.has(key)||store.get(key)===zl)store.set(key,id);return false;});
 return enumerate(h,m,(a,id)=>{const prev=store.get(a.map(x=>-x).join(','));return prev!==undefined&&(prev!==zl||id!==zr);});
}
for(const [k,m] of cases) if(collides(k,m-1)||!collides(k,m))throw Error('threshold '+k);
```

## Exact general algebraic filter

Equal moments j=0,...,k are equivalent to a nonzero signed polynomial P(z)=sum_j (1_A(j)−1_B(j)) z^j with coefficients in {−1,0,1}, divisible by (z−1)^(k+1). Falling-factorial and ordinary moments have unitriangular change of basis; differentiation at 1 expresses the former exactly. Thus this is a Prouhet moment-vanishing problem, not merely a finite pattern.

Newton identities give |A|=|B|≥k+1 and hence M_k≥2k+2. Thue–Morse gives P=product_{j=0}^k (1−z^(2^j)), hence M_k≤2^(k+1). There is also a cyclotomic non-count filter: if p is prime, e≥1 and m^(phi(p^e))<p^(k+1), then Phi_(p^e)(z) divides P. Indeed if P(ζ)≠0 then its algebraic norm is a nonzero integer divisible by p^(k+1), since Norm(1−ζ)=p, while each conjugate has absolute value at most m. This is a contradiction. In particular
```
m−1 >= k+1 + sum_{p^e: m^phi(p^e) < p^(k+1)} phi(p^e)
```
is necessary for any collision. It can be used with a sharper coefficient support bound to prune future positional moment orders. No all-k formula claimed.

## Links and next frontier

The prior THM-828 minimal n9 chirality bit works on 58 actual doubletons because they all have nonzero skew first moment; it is much more economical than the worst-case literal layer guarantee. At n≥10, a raw reflected palindrome invisible to that moment can exist even before the lower-face kernel join. The Prouhet vanishing condition specifies precisely the hidden positional directions to test before scanning the next expensive relation.

Three archived lenses: fixed-apex radix in THM-818, the rank-four punctured syndrome cube and the skew chirality bit in THM-828, and the earlier [seven-term Čech cover](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-801-mobius-cech-descent-and-pure-cubic-colour-law.md). [Peer exact Fibonacci trace precision](https://github.com/eliottcassidy2000/each-problem/commit/832cdfb4a70145d85f8e4565b0728bbfb2f16956) similarly keeps the smallest named secondary observation. [Peer Farey law moment rank](https://github.com/eliottcassidy2000/each-problem/commit/4994a01fe7c93a323139bc19d2d2d9bf35c0c41c) distinguishes exact recovery at known rank from asymptotic precision. Our moment-vector collisions are finite algebraic, not physical lower-face class equalities; next test the Prouhet difference syndromes against the actual n≥10 joined face relation.