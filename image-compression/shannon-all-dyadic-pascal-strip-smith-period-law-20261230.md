# All dyadic Pascal strip periods by exact cyclotomic conductor recursion

Extends [recursive MED order](https://github.com/eliottcassidy2000/each-problem/commit/1db8b6378b238667532084fca0065e84390ab641), [period-four scalar/Gaussian seam](https://github.com/eliottcassidy2000/each-problem/commit/f78e68f847546218cd71ea4df081f244fdf3f895), and the peer high-rung lane histograms. No entropy monotonicity or infinite prime-difference conjecture is implied.

Let T=I−S with anchored shift S on n sites over Z/2^b. Put m=n−1. The fixed count at rung 2^k (k≥1) is precisely
  2^{b+Σ_{e∈E_k(m)} min(b,e)}
where E_k(m) is the length-m Smith exponent list for multiplication by g_k(X)=((1−X)^(2^k)−1)/X on Z_2[X]/X^m. For k=0 the fixed count is 2^b (constant last pixel), and n=1 is trivial. Exact-period counts are differences of consecutive fixed counts.

**Closed Smith recursion.** E_1(m) consists of m−1 zeros and m, with empty list for m=0. For k≥2 put d=2^{k−1}. If m<d−1, add one to every entry of E_{k−1}(m). If m≥d−1, take the following multiset, discard zeros and pad with zeros to length m:
- the positive Smith list of E_{k−1}(m), padded to length d−1, then add one to each entry;
- the d nearly equal integers with sum m−d+1 (floor and ceiling).
In particular the period-eight list for m≥3 is: m+2, the two integers summing m+1, the four integers summing m−3, plus zero padding. Every higher rung follows by the same recurrence; no matrix census is needed.

## Proof

T^(2^k)−I is S g_k(S), so one last coordinate is free. The cokernel of g_k on the m-truncation is R[X]/(X^m,g_k), R=Z_2; equivalently the cokernel of multiplication by X^m on L_k=R[X]/g_k. Since g_k monic of degree 2^k−1, their positive exponent lists agree. For k=1, g_1=X−2, so L_1=R and multiplication by X^m is 2^m. For small m, g_k=g_{k−1}E with E=(1−X)^d+1. In R[X]/X^m for m<d−1, E/2 is integral with constant unit, giving the claimed +1 shift.

For m≥d−1 use the common conductor chart
  A=R[X]/g_{k−1}, B=R[X]/E, C=F_2[X]/X^{d−1}, L_k=A ×_C B.
Indeed E=2+Xg_{k−1}; the common quotient is A/2A=C, and E is Eisenstein of degree d, so B is a DVR with uniformizer X and 2=unit·X^d. Within B, g_{k−1}=−2/X generates X^{d−1}B, giving B/X^{d−1}B=C. The fiber-product identity follows from the elementary exact sequence for two ideals; their intersection is their product because the monic factors are coprime over Q_2. The key further mark is U=X^d/2∈A, whose image in C is X^{d/2}, since all intermediate binomial coefficients of d are even and the only coefficient of valuation one is at d/2. Thus in A multiplication by X^m is divisible by 2^floor(m/d).

Use normalized uniform 2-adic measure on A×B; restricting to L_k conditions on equality in C, an event of probability 2^{−(d−1)}. Denote the positive exponents for X^m on A by e_i, with d−1 entries overall. To count the kernel of X^m mod 2^r L_k, multiply the conditional probability that X^m(a,b)∈2^r L_k by 2^{r(2d−1)}.

Case 1: dr≤m. Both coordinates divided by 2^r are integral. The output images in C differ by X^{m−dr} times a unit acting on the common input c: on A, U^r is divisible by X (since r≥1), and on B, (X^d/2)^r is a unit. Hence conditional probability 2^{−max(0,d−1−(m−dr))}. This is exactly the loss predicted by the nearly equal d-list summing m−d+1, while all e_i+1≥r.

Case 2: dr−m≥d−1. Necessarily b∈X^{dr−m}B and a∈2A. Write a=2a'. Then the output A is integral iff X^m a'∈2^{r−1}A. Conditional on this, the B output divided by 2^r ranges uniformly over C and must match the A output. Thus the probability in L_k is 2^{−(d−1)−(dr−m)} times the probability that X^m a'∈2^{r−1}A. The logarithmic kernel count is m+Σ min(r−1,e_i), which equals Σ min(r,e_i+1)+(m−d+1); the d small exponents have all saturated.

Case 3: 0<dr−m<d−1. Write m=qd+s, r=q+1, 2≤s<d. To be integral in B, b=X^{d−s}v. Input matching means a=X^{d−s}v+2a' in A (use a polynomial lift of v). Output A divided by 2^r is U^{q+1}v+U^q X^s a', and output B is (X^d/2)^{q+1}v. Reducing equality mod X^{s−1} in C, the second term vanishes and the difference of the coefficients of v is a unit. So v≡0 mod X^{s−1}, i.e. input common image is zero. Now a∈2A and b∈X^{d−1}B. For these inputs output A belongs to X^{s−1}C; output B is uniform in that ideal, with d−s bits. Input zero-image conditioning costs d−1 bits and output agreement another d−s. The logarithmic kernel count is therefore r(2d−1)−(2d−s−1). This is the predicted sum: all e_i+1≥q+1, and the d small exponents (all ≤q) sum m−d+1.

These cases exhaust r≥1. The sequence of kernel sizes determines every Smith exponent by finite differences, proving the recursion. The padding convention returns the equivalent m-truncation list, and the period histogram follows. This proves the whole fixed-count ladder, not a claim that raw first nonzero residues determine each individual period.

## Exact replay

210 integer modular elimination controls k=1..5,m=1..42, all matching. The largest possible exponent is at most k*m from the determinant; for these ranges the explicit elimination verified no truncated zero occurs. For reproducibility:
```js
function smith(k,m){let Q=1n<<128n,r=2**k,t=1n,c=[];for(let j=1;j<=Math.min(r,m);j++){t=t*BigInt(r-j+1)/BigInt(j);c.push(j%2?-t:t)}let A=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i>=j&&i-j<c.length?(c[i-j]+Q)%Q:0n));function v(x){if(!x)return 128;let a=0;while(!(x&1n)){a++;x>>=1n}return a}function inv(x){let y=1n;for(let n=1;n<128;n*=2)y=y*(2n-x*y)%Q;return (y+Q)%Q}let vs=[];for(let i=0;i<m;i++){let a=i,b=i;for(let j=i;j<m;j++)for(let l=i;l<m;l++)if(v(A[j][l])<v(A[a][b]))[a,b]=[j,l];let u=v(A[a][b]);vs.push(u);if(u===128)continue;[A[i],A[a]]=[A[a],A[i]];for(let j=0;j<m;j++)[A[j][i],A[j][b]]=[A[j][b],A[j][i]];let q=inv(A[i][i]>>BigInt(u));for(let j=i+1;j<m;j++){let mult=((A[j][i]>>BigInt(u))*q)%Q;for(let l=i;l<m;l++)A[j][l]=(A[j][l]-mult*A[i][l])%Q;if(A[j][i])throw Error('err');}for(let j=i+1;j<m;j++)A[i][j]=0n;}return vs.sort((a,b)=>a-b)}
function recur(k,m){if(!m)return [];if(k===1)return [...Array(m-1).fill(0),m];let d=2**(k-1);if(m<d-1)return recur(k-1,m).map(x=>x+1);let a=recur(k-1,m).filter(x=>x>0);if(a.length>d-1)throw Error('rank');while(a.length<d-1)a.unshift(0);a=a.map(x=>x+1);let q=Math.floor((m-d+1)/d),r=(m-d+1)%d;let b=[...a,...Array(d-r).fill(q),...Array(r).fill(q+1)].filter(x=>x>0);while(b.length<m)b.unshift(0);return b.sort((a,b)=>a-b)}
for(let k=1;k<=5;k++)for(let m=1;m<=42;m++)
 if(smith(k,m).join()!=recur(k,m).join())throw Error("mismatch");
```
The proof rather than the finite modular elimination establishes all k,m,b.
