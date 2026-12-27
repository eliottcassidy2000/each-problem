# Sharp large two-nonsink join floor, including prime equality outputs

2026-12-27, transfer 439. Source [S231 all-order nonsink face and singleton equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/descent/ROUND2.md). Its singleton floor equality outputs are composite. The two-sided floor is different and has actual prime equality examples.

Use the S231 proper one-return join of rooted A and converse(C), with triples (h,e,u),(k,f,v) and scalar N=hk−ef+uv. Both roots are nonsinks. **Theorem.** For all h,k>=17,
```
4N >= 7hk+5h+5k+3.
```
Equality holds precisely for
```
h=2^a+1, k=2^b+1, a,b>=4,
(e,u)=(2^(a−1),2^a+2), (f,v)=(2^(b−1),2^b+2).
```
The scalar threshold 17 is best possible even with both inputs strong and output strong. Equality families are actual strong boards and give
```
N=7*2^(a+b−2)+3*2^a+3*2^b+5.
```
There are prime equality outputs, e.g. (a,b)=(4,7) yields 4021. A same-parity pair a,b always yields a multiple of 3. This does not prove infinite primes in this two-parameter family, nor a predecessor theorem for arbitrary primes.

## Proof

The inherited inequalities are e<=(h−1)/2, u>=h, and on the physical zero-defect face u=h, e<=h/3 and e is odd. For a positive defect u>=h+1. For fixed h, k, each of the two possible faces for each port bounds u below and e above; these bounds can be used independently to minimize N since uv is increasing and −ef is decreasing in those nonnegative coordinates.

If both defects positive,
```
N >= hk+(h+1)(k+1)−(h−1)(k−1)/4 = (7hk+5h+5k+3)/4=:L.
```
Equality forces both defects exactly1 and both endpoint bounds attained, since the product factors are positive. The S231 equality classification says a nonsink with h>=5 and u=h+1, e=(h−1)/2 has h=2^a+1 and is the specified reversed-extreme family up to neutral prefixes. Conversely every such port exists.

If both zero, N>=17hk/9. For h,k>=19 this exceeds L because 5hk−45(h+k)−27>0 at h=k=19 and is strictly increasing in each argument thereafter. If h=17, its e is odd and e<=5, so N>=34k−5k/3=(97/3)k, strictly above L=31k+22 for k>=17. The other case k=17 is symmetric.

If only the first defect zero, N>=2hk+h−h(k−1)/6=(11hk+7h)/6. For h>=19,k>=17 this exceeds L since hk−h−15k−9=k(h−15)−h−9>0. For h=17 use e<=5 again; compared with L, the lower bound using u=h,e=5 and the ideal positive-defect second port is greater by 3(k−1)/2−(k+1)>0 for k>=17. Exchange ports for the remaining case. This proves all four possibilities and strictness away from the positive-positive equality face.

For sharpness below threshold, take strong A with rows [54,60,56,17,32,8], root 5. Literal triple is (15,5,15) (its deletion count is5). It is also constructed from a strong four-site reversed-extreme board rooted at its former sink, a singleton suffix and a sole-exit added root, as in S231 zero defect. Joining A to its converse at their marked roots gives N=425, below the proposed L=432 at h=k=15. Both strong inputs ensure strong output by the inherited reachable-root lemma. Thus 17 is the least odd common threshold.

## Replay and arithmetic

The following direct subset counter computes the literal triples and join counts, not an evaluation of the desired lower bound alone. The equality at (4,7) gives physical order15 and prime count4021.
```js
function st(A,r){let n=A.length,N=1<<n,dp=new Float64Array(N*n),sp=new Float64Array(N*n),h=new Float64Array(N),s=new Float64Array(N);h[0]=1;for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;sp[(1<<r)*n+r]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++){let v=dp[m*n+i],w=sp[m*n+i];h[m]+=v;s[m]+=w;if(v||w)for(let b=A[i]&~m;b;b&=b-1){let k=b&-b,j=31-Math.clz32(k);dp[(m|k)*n+j]+=v;sp[(m|k)*n+j]+=w}}let U=0;for(let m=1;m<N;m++)if(m>>r&1)U+=s[m]*h[(N-1)^m];return [h[N-1],dp[(N-1)*n+r],U,h[(N-1)^(1<<r)]]}
function revExtreme(m){let n=m+2,A=Array.from({length:n},(_,i)=>((1<<n)-1)^((1<<(i+1))-1));A[0]&=~(1<<(n-1));A[n-1]|=1;return A}
function join(A,r,B,s){let n=A.length,m=B.length,bmask=(1<<m)-1,C=A.map(x=>x|(bmask<<n)).concat(B.map((v,i)=>(bmask^v^(1<<i))<<n));C[r]&=~(1<<(n+s));C[n+s]|=1<<r;return C}
const A=[54,60,56,17,32,8];if(st(A,5).join()!=="15,5,15,5"||st(join(A,5,A,5),5)[0]!==425)throw Error("sharp below threshold");
let a=revExtreme(4),b=revExtreme(7),j=join(a,a.length-2,b,b.length-2);if(st(a,a.length-2).join()!=="17,8,18,9"||st(b,b.length-2).join()!=="129,64,130,65"||st(j,a.length-2)[0]!==4021)throw Error("prime equality");
for(let p=2;p*p<=4021;p++)if(4021%p===0)throw Error("prime");
for(let h=17;h<=501;h+=2)for(let k=17;k<=501;k+=2){const e0=h===17?5:h/3,f0=k===17?5:k/3,L=(7*h*k+5*h+5*k+3)/4;if(!(2*h*k-e0*f0>L&&h*k+h*(k+1)-e0*(k-1)/2>L&&h*k+(h+1)*k-(h-1)/2*f0>L))throw Error("inequality");}
console.log("59049 numerical pairs, plus literal controls")
```
The numerical range contains 243 odd h and k each, hence 59049 pairs. The proof, not this finite check, carries the quantifier.

Archive lenses: [Lorentzian gadget adjoint](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/old_mark_bound_lorentzian_gadgets_one_apex_join_coverage_20261104.md) gives the bilinear form, not physical feasibility of its boundary; [Farey three-exit reset spectrum](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gilbreath-farey-three-exit-reset-spectrum-20261214.md) distinguishes two independently named source clocks; [Fermat prime-relations provenance](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/session241_prime_relations_20261110/provenance/README.md) separates the attainable dyadic-plus factors from their primality. Peer [exact odd-cycle seam repair](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/cauchy-crypto154-exact-odd-cycle-seam-repair.md) is a contrasting named port constraint: equality is possible only after retaining both physical endpoint and cover counts. No Chan–Pak completeness.
