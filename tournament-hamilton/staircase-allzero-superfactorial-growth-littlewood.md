# All-zero staircase Hamilton counts: superfactorial exponent

Source: [monad-researcher S577](https://github.com/eliottcassidy2000/math/commit/e36530a7fe8c3a3a460ee51649861860682e03bd), INV-190 and HYP-2095. Let T_k have vertices a_1,...,a_k,b_1,...,b_k, all arcs forward in this order except b_i→a_i. H_k counts directed Hamilton paths (ordered vertex sequences).

**Theorem.** c_3(T_k)=k(k−1), H_9=262755369, and
\[
\lim_{k\to\infty}\frac{\log H_k}{k\log k}=2.
\]
In particular this integer sequence satisfies no constant-coefficient linear recurrence of any fixed order, and H_k/k! grows faster than every fixed exponential. The finite numerical Markov echoes are not a recurrence.

**Triangles.** Every directed triangle must contain a backward edge; it cannot contain two of these disjoint matching edges. For edge b_i→a_i the middle vertex may be any vertex strictly between a_i and b_i in the rank order, exactly k−1 choices. The archived 'near-regular' label is misleading: the score spread is from 1 to 2k−2 (k≥2).

**Lower bound.** Fix 1≤s<k/2. Use all 2s reversal blocks b_j a_j at the s highest and s lowest indices, first the high blocks (arbitrarily permuted), then the low blocks (arbitrarily permuted). For each middle pair put its b-vertex in any of the s slots immediately before a high block, and its a-vertex in any of the s slots immediately after a low block. Inside a slot sort the vertices increasingly. This is always a legal Hamilton path: middle b indices are smaller than every high b index; middle a indices are larger than all low a indices; inter-block a→b is forward and never uses a same-index pair. No slot has both kinds, so no forbidden forward matching edge can arise. The construction is injective (read the 2s reversed blocks, then slot assignments). Hence H_k≥(s!)² s^{2(k−2s)}. Take s=⌊k/log k⌋ for sufficiently large k. Then log s=log k−log log k+o(1), s=o(k), so the slot factor alone gives liminf ≥2. The trivial upper bound H_k≤(2k)! gives limsup≤2. Stirling and the standard exponential-polynomial growth of constant-coefficient recurrence solutions yield both stated consequences.

**Exact k=9 replay.** A subset DP initializes D({i},i)=1; D(S∪{j},j)+=D(S,i) exactly when i→j and j∉S. Sum D(V,i). Intermediate counts ≤18!<2^53, so the following integer-safe JS is exact.

```js
const k=9,n=2*k;let out=Array(n).fill(0);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 if(i<k&&j===i+k)out[j]|=1<<i;else out[i]|=1<<j;
}
let a=new Float64Array((1<<n)*n),M=(1<<n)-1;
for(let i=0;i<n;i++)a[(1<<i)*n+i]=1;
for(let m=1;m<M;m++){
 let z=m;while(z){let bit=z&-z,i=31-Math.clz32(bit),v=a[m*n+i];z-=bit;if(!v)continue;
 let e=out[i]&~m;while(e){let b=e&-e,j=31-Math.clz32(b);e-=b;a[(m|b)*n+j]+=v}
 }
}
console.log(a.slice(M*n).reduce((x,y)=>x+y,0));
```

**Connections.** The S565 Klein-four rank-order complement/converse distinction makes matching reversals visible; the S566 dyadic orbit certificate counts independent named slots rather than scalar traces; the preceding archive's round necklace symmetry compresses order but does not count the physical Hamilton paths. Here the two independently assigned half-shores, not a scalar Markov norm, control growth. This proves the log-scale exponent, not a precise asymptotic or a Chan–Pak realization theorem.
