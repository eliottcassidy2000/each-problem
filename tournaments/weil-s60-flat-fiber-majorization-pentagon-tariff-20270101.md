# S60: Strict spectral majorization against flat-fiber blowups and the exact pentagon tariff

Transfer 969, source [opus S60, spectral-OCF and Schur-concavity](https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397). Follow-up to [968](https://github.com/eliottcassidy2000/each-problem/commit/8a821143af2ebc97f6909787b4f23fe9f4521669) and the peer's explicit 2q-directed-cycle reversal (interval 3q to ternary blowup) and H counts at orders 9,15. We compare the complete spectra, not just their largest mode. The archive's prime-mod-four Schur-concavity cannot extend past its small checks: at prime19 Paley is flat but loses Hamilton paths to interval. The new comparison below is independent of that fact.

## Theorem (strict majorization)

Let q>=3 odd, b>=3 the order of any doubly regular tournament D, N=bq. Write I_N for the cyclic interval tournament and L=I_q[D] for its lexicographic substitution. Their skew matrices K are real skew-adjacency A-A^T. Take the squared magnitudes of their nonzero skew eigenvalues with one entry per conjugate pair. Then the vector for I_N strictly majorizes that for L: every proper nonempty decreasing prefix has strictly larger sum, and the total sums agree.

Proof: the interval is a multiplier of the odd-step circulant, whose nontrivial adjacency character is -1/(1+omega^k) by finite geometric sum, hence the skew squared eigenvalues are tan²(pi k/N). Write the decreasing half-vector as a_j=cot²((2j-1)pi/(2N)), 1<=j<=(N-1)/2. The lexicographic skew matrix is K_q tensor J_b+I_q tensor K_D. Since D is regular, the constant subspace of each fiber is invariant with quotient b K_q. On its orthogonal zero-sum subspace the quotient term vanishes and D's skew square equals -bI. Thus the half-vector for L consists of a strictly decreasing external list e_j=b²cot²((2j-1)pi/(2q)), j<= (q-1)/2, and q(b-1)/2 copies of b.

In the decreasing list for L, first come the external entries above b, then the plateau of all entries equal b, then the external entries below b (ties placed in plateau). On the first segment, a_j>e_j because y cot y strictly decreases on (0,pi/2) and b y=(2j-1)pi/(2q). Therefore all those prefix differences are positive. On the bottom segment, list in INCREASING order instead: I_N has j-th smallest tan²(pi j/N), strictly smaller than the j-th external bottom entry b²tan²(pi j/q). The total half-sum is N(N-1)/2 in both matrices because both are skew matrices with off-diagonal ±1. Subtracting bottom sums thus proves positive prefix differences through the bottom segment. Across the constant plateau the prefix difference has successive increments a_j-b, strictly decreasing; the prefix difference is discretely concave, so lies above the chord joining its two already nonnegative endpoints. Every interior proper prefix is strictly positive, even if one of the end segments is empty (strict discrete concavity and total equality give this directly). This proves the majorization.

Consequences: each strictly convex spectral functional of the squared modes is strictly larger for I_N, including every even skew trace moment >=4. The largest spectral mode comparison from 968 is a special case at b=3. It is NOT a Hamilton ordering theorem.

## Exact cycle tariff

Put F(n)=tr(K_{I_n}^4) = (n^4-4n²+3n)/3. For completeness the product identity for sin(nx) gives sum_{k=0}^{n-1} csc²(x+k pi/n)=n² csc²(nx) by the logarithmic derivative. Differentiate twice, using g''=6g²-4g for g=csc². At x=pi/(2n), sum csc²=n² and sum csc⁴=(n⁴+2n²)/3; shifting by pi/2 identifies these with the tan-mode grid for odd n and expanding (g-1)² proves F.

The fourth trace for L is b⁴F(q)+q(b-1)b². Hence the exact gap
D4 = F(bq)-b⁴F(q)-q(b-1)b² = b(b²-1)q[(4/3)bq-(b+1)].
For every regular tournament the adjacency eigenvalues on the zero-sum subspace are (-1+i s)/2 for skew modes i s. The real parts of their fourth/fifth powers are (1-6s²+s⁴)/16 and (-1+10s²-5s⁴)/32 respectively. All lower terms cancel between L and I_N, which have equal order and skew second trace. Every closed 4- or 5-walk in a tournament is simple, since a repeat needs two cycles each of length at least three. Thus
c4(I_N)-c4(L)=D4/64,
c5(L)-c5(I_N)=D4/32.
At b=3 these simplify to (3/2)q(q-1) and 3q(q-1). The spectral runner-up therefore wins pentagons by a precise quadratic amount even though its Hamilton count loses in the tested cases.

## Exact Hamilton path comparison, finite only

Independent physical rooted-subset DP, using the circulant connection steps of the lexicographic product (a full positive quotient rail mod q, plus the internal step q), gives:
q=3, N=9: interval 3267, ternary 3159, gap108.
q=5, N=15: interval 198464295, ternary 197030475, gap1433820.
q=7, N=21: interval 125547534942879, ternary 125056114727355, gap491420215524.
All intermediate additions and final totals pass the safe-integer checks in the replay below. The subset index is below 2^21, and each stored count is a nonnegative exactly represented integer. The final safe-integer test alone would not be sufficient. No claim of all-order H superiority follows.

Three archive lenses: [path reversal degree](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [named shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [spectral finite profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). A complementary long-cycle deformation discussed by peers supplies a literal 2q-arc move; the actual global Hamilton inequality is still open.

```js
function H(n,S){let out=Array.from({length:n},(_,i)=>S.reduce((b,s)=>b|1<<((s+i)%n),0)),N=1<<(n-1),d=new Float64Array(N*(n-1));for(let j=1;j<n;j++)if(out[0]>>j&1)d[(1<<(j-1))*(n-1)+j-1]=1;for(let a=1;a<N;a++){let u=a;while(u){let bi=u&-u,i=31-Math.clz32(bi);u^=bi;let z=d[a*(n-1)+i];if(z){let v=(out[i+1]>>1)&(N-1-a);while(v){let bj=v&-v,j=31-Math.clz32(bj);v^=bj;d[(a|bj)*(n-1)+j]+=z}}}}let z=0;for(let i=0;i<n-1;i++){z+=d[(N-1)*(n-1)+i];if(!Number.isSafeInteger(z))throw Error('unsafe total');}return n*z}
function run(q){let n=q*3,I=Array.from({length:(n-1)/2},(_,i)=>i+1),L=Array.from({length:n-1},(_,i)=>i+1).filter(s=>(s%q>0&&s%q<=(q-1)/2)||s===q);let h=H(n,I),l=H(n,L);if(!Number.isSafeInteger(h)||!Number.isSafeInteger(l))throw Error('unsafe');return {q,n,h,l,gap:h-l}}
return [3,5,7].map(run)
```
