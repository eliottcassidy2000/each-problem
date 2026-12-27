# S89 — the taxicab count is a marked path count

Source: [S89 alignment](https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e). The count 95095 is realized by the Paley tournament on 11 vertices; the ratio 1729 has a simple structural interpretation rather than establishing a universal maximizing asymptotic.

For prime p=3 mod4, the affine transformations x -> ax+b with nonzero square a act sharply transitively on directed arcs of the Paley tournament. Each Hamilton path therefore has precisely one representative in its affine orbit starting 0,1. It follows H(P_p)=p(p−1)/2 * P_{0,1}. The triangular divisor is exactly the directed-arc orbit count, even if a larger automorphism group were available. The DP for the remaining p−2 vertices verifies:
- p=3: H=3, P_{0,1}=1, carousel H=3
- p=7: H=189, P_{0,1}=9, carousel H=175
- p=11: H=95095, P_{0,1}=1729, carousel H=93027
- p=19: H=1172695746915, P_{0,1}=6857869865, carousel H=1184212824763.

So the taxicab echo is a real normalized combinatorial count, but the p=19 comparison demonstrates the danger in extending the Paley maximizer story. It neither proves 95095 is a global maximum nor gives an all-order maximum. For any tournament with a subgroup acting transitively on arcs the same division by arc count holds; for a translation-invariant carousel translations act freely just on vertices, not arcs. Divisibility and spectral symmetry are different observers.

The archived equal-index crossings F_n=T_n (T=n(n+1)/2) occur only n=0,1,10. F11=89>T11=66; subsequently F_{n+1}/F_n>3/2 while T_{n+1}/T_n<3/2. Direct checks through 11 suffice. Similarly J_n=T_n (J_n=(2^n-(-1)^n)/3) iff n=0,1,6: after 6 the Jacobsthal ratio is >= 2−3/(2^n−1)>1.5, versus triangular ratio <1.5. The familiar 21 is an offset coincidence F8=J6=T6, not an equal-index triple. The Mersenne realization in S91 below tests the actual count family rather than only its numerals.

Exact finite DP (the tested counts and intermediate values lie within exact integer range of JS Number):
```js
function countFixed(A,seq){let n=A.length,rem=Array.from({length:n},(_,i)=>i).filter(x=>!seq.includes(x)),k=rem.length,N=1<<k,D=new Float64Array(N*k);if(!k)return 1;for(let j=0;j<k;j++)if(A[seq.at(-1)]>>rem[j]&1)D[(1<<j)*k+j]=1;let B=rem.map(i=>rem.reduce((s,j,t)=>s|((A[i]>>j&1)<<t),0));for(let s=1;s<N;s++)for(let i=0;i<k;i++){let v=D[s*k+i];if(v){let q=B[i]&~s;while(q){let b=q&-q;q-=b;D[(s|b)*k+31-Math.clz32(b)]+=v}}}let h=0;for(let j=0;j<k;j++)h+=D[(N-1)*k+j];return h}function board(p,U){return Array.from({length:p},(_,i)=>U.reduce((a,j)=>a|1<<((i+j)%p),0))}function scan(){let rows=[];for(let p of [3,7,11,19]){let U=[...new Set(Array.from({length:(p-1)/2},(_,i)=>(i+1)**2%p))];let P=board(p,U),f=countFixed(P,[0,1]),h=f*p*(p-1)/2;let R=board(p,Array.from({length:(p-1)/2},(_,i)=>i+1)),g=countFixed(R,[0]);rows.push({p,paleyH:h,paleyOrbit:f,carouselH:p*g,ratioCarouselToTri:g*2/(p-1)})}return rows}
console.log(scan());
```
