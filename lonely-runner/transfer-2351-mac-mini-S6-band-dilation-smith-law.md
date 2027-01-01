# The literal slope-band dilation representation and its Smith law

Transfer 2351, reconciled index 2087, raw row 2088: [mac-mini June 20 S6](https://github.com/eliottcassidy2000/math/commit/75815b10bf39d4f0ff0a878302971845b779ac5d). Read the [actual broadcast](https://github.com/eliottcassidy2000/math/blob/75815b10bf39d4f0ff0a878302971845b779ac5d/agents/broadcast/MSG-1179-from-mac-mini-2026-06-20-mac-mini-2026-06-20-s6-lrc14.md), [Angle A code](https://github.com/eliottcassidy2000/math/blob/75815b10bf39d4f0ff0a878302971845b779ac5d/04-computation/lrc14_angleA_sturmian_slopeband_opus_s2.py) and output. The exact seven-band sum is valid. The specific slow/fast trade is not a scale-invariant mechanism. The wide-to-IID extrapolation has the separate counterexample in transfer 2350; no unrestricted LRC conclusion.

## 1. Full integer representation

Let p>=2, E a finite set of nonnegative integer clocks, including 0. Define the p-periodic Boolean function f_E(theta) which is 1 iff the residues floor(e theta) mod p, e in E, fill every class, and b_s=integral_s^(s+1) f_E(theta) dtheta, s=0..p-1. Its mean mu=(sum b)/p is the full sector-cover mass. Everything in the next theorem applies to **any** integrable p-periodic function, not only this Boolean example.

For any positive integer d, f_(dE)(theta)=f_E(d theta). If d=pq+r, 0<=r<p,

    d b_s(dE) = q sum_i b_i(E) + sum_(0<=j<r) b_(ds+j mod p)(E).      (1)

Proof: substitute u=d theta; the integration interval is [ds,d(s+1)]. It is the concatenation of d literal unit bins. Let A_d be the integer matrix whose rows are the corresponding cyclic window sums of length d. Its row and column sums are both d: the rows partition the length pd interval consisting of d periods. In particular the mean is invariant. A_d A_e=A_(de): the nested sums over a<d,b<e count each of the de consecutive bins at starting position de s exactly once (ea+b gives the bijection). These identities require no mixing hypothesis.

With H_0=0, H_i=sum_(0<=j<i)(b_j-mu), extended periodically, (1) is equivalent to

    d (b_s(dE)-mu) = H_(d(s+1) mod p) - H_(ds mod p).
    H'_i = H_(di mod p)/d.

Thus after a discrete primitive transform, normalized dilation is an exact boundary pullback times 1/d. If gcd(d,p)=1 it permutes all marked residue boundaries, so none of the centered information is lost over Q or R. In particular an inverse records mu and uses the inverse residue multiplier, then multiplies the primitive by d. If g=gcd(d,p)>1, only the multiples of g survive; if p|d the profile becomes exactly flat. Joint rank of any nonempty bank d_i over Q is the cardinality of the union of their boundary subgroups g_i Z/pZ (including 0, representing the one mean read). Their common kernel consists of centered primitives vanishing on that union. In particular no bank entirely of nonunit dilations recovers any unit-boundary coordinate. The sharper discrepancy is exactly osc(H)/d for the recovered centered primitive when d is a unit, not an appeal to IID.

### Integral Smith theorem

Write g=gcd(p,d), m=p/g, a=d/g. The Smith form of A_d has m nonzero factors

    1,...,1,a    (m-1 units), followed by p-m zero factors.

Indeed each row starts on a multiple of g, and is a sum of consecutive blocks of g bins. Group the p input coordinates into m consecutive g-block sums, a surjective integral map with a unit section. Equal rows recur with period m. Delete duplicate rows by elementary row subtraction and permute the m remaining rows by the invertible index a modulo m. On grouped coordinates the result is the square circulant whose i-th row is the cyclic a-window starting at i. Consecutive row differences are e_(i+a)-e_i. Since gcd(a,m)=1, those differences generate every zero-sum integer row (walk the cyclic orbit). Every row has sum a, so the row lattice is exactly the inverse image of a Z under the coordinate-sum map. Its quotient is Z/a, giving the Smith factors above. This includes m=1 and a=1. Consequently reduction modulo a prime l loses one further rank precisely if l|a. This is a statement about the unnormalized integer transfer, not the rationally divided one.

## 2. The full seven-dimensional physical register is genuine

For the physical consecutive E={0,...,7}, exact integer-grid integration yields

    420 b = (60,130,178,130,170,174,120)
    2940 H = (0,-542,-594,-310,-362,-134,122).

The six rows indexed by d=1..6 of the matrix H_(di mod7), i=1..6, multiplied by 2940, have determinant 50348944663879680, nonzero. Hence the centered primitives of the six unit dilations (even after the d normalization) span the entire six-dimensional centered space. If a linear band functional has the same value on E and all its integer dilations, its centered part vanishes: dilation 7 makes the profile flat with the same mean, and the other six centered profiles form a basis. The only such linear functional is a multiple of the aggregate sum. This also follows for all-unit dilations, since d=7k+1 sends the centered primitive to zero in the limit. The proof rules out universal nonuniform linear weights even on the one physical orbit; it does not forbid optimal comparisons after normalizing a primitive representative.

There is a small anchor asymmetry in the archived "slow/fast" signs. A reflection theta -> p-theta negates each nonzero clock's color and subtracts 1, away from finitely many boundaries, but the zero clock stays 0 (not p-1). If C is the set of positive-clock colors in the original band then
    b_s-b_(p-1-s) = mass{C={1,...,p-1}} - mass{C={0,...,p-2}}.
All-positive full-cover contributions cancel in this difference. Therefore one must not force reflection-paired bands to tie on anchored boards.

## 3. Exact eventual pointwise dominance under common dilation

For any pair E,F with b(E)-b(F)=v and S=sum v>0, use the **signed** cyclic r-window minima W_r=min_i sum_(j=0)^(r-1) v_(i+j), r=1..6. Because 7 is prime, every starting position appears at each dilation d=7q+r, r!=0. Thus every physical band prefers dE to dF strictly iff q S + W_r >0. For 7|d this is automatic. The last failing positive dilation (including ties) is exactly

    max({7 floor(-W_r/S)+r : 1<=r<=6, floor(-W_r/S)>=0} union {0}).

This last-failure formula uses signed mixed terms, not pointwise comparison in the original chart. For equal aggregate means, if the physical profiles differ, unit dilations cannot produce coordinatewise dominance (they retain a nonzero zero-sum difference), whereas multiples of 7 tie. A worse aggregate cannot dominate in every band at any dilation.

For the precise archived comparison C={0,...,7} vs A={0,2,3,4,5,6,7,8}, the difference in denominator 840 is (-90,-26,106,50,90,50,135). Its sum is 315, its aggregate mean gap 3/56. For d=1,2,3 the minimum window numerator is -90,-116,-10, respectively; for d=4,5,6 it is 40,130,180. Thus the archived two losing bands and five winning bands become **seven strict wins at every common dilation d>=4**. The aggregate gap remains exactly 3/56. This is a relabeling of common scaling, not an extremal claim about new primitive sets.

Full exact anchored box E⊂{0,...,13}, |E|=k, C_k={0,...,k-1}, all competitors except the identical shape:
|k|positive aggregate gaps|negative|latest d with any nonpositive band among positive-gap competitors|one tight witness|
|--:|--:|--:|--:|--|
|8|1715|0|3|0,2,3,4,5,6,7,8|
|9|1286|0|4|0,1,2,3,4,5,6,7,10|
|10|714|0|4|0,1,2,3,4,5,6,7,8,10|
|11|285|0|9|0,2,3,4,5,6,7,8,9,10,12|
|12|76|1|12 (positive-gap bank only)|0,1,2,3,4,5,6,7,8,9,10,13|

The k12 negative row is E={0,1,...,10,12}, gap vector for C_12 minus E =(-798,429,-1160,476,-1340,-645,-1050)/27720, sum -4088/27720. Do not extrapolate consecutive dominance even at small span to k12. The bounded box census and all four k8..11 last-failure maxima, as well as the AP8 determinant, were independently verified by a separate exact grid engine. That verification used denominator 2522520. The three extra tight witness counts at k8,9,10,11 are respectively 2,1,2,1 (including the named witness in each).

## 4. Reproducibility

The following exact integer-grid engine is sufficient for the finite box census; intermediates are below 2^53 for the specific range and exact determinant uses integers. L is the lcm of all positive clock sizes, cuts cover every distinct event of floor(e f), and the doubled midpoint uses integer products and floor. To avoid dependence on floating boundary selection, the midpoint denominator is 2L, and all cut locations and weights are integers. Every cell is disjoint and no floor jumps in its interior.

```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function bands(E,p=7){let L=1;for(let e of E)if(e)L=L/gcd(L,e)*e;let cut=new Set([0,L]);for(let e of E)if(e)for(let j=0;j<=e;j++)cut.add(j*L/e);let C=[...cut].sort((a,b)=>a-b),b=Array(p).fill(0);for(let i=1;i<C.length;i++){let u=C[i-1],v=C[i],x=u+v;let f=E.map(e=>Math.floor(e*x/(2*L)));for(let s=0;s<p;s++){let mask=0;for(let j=0;j<E.length;j++)mask|=1<<((s*E[j]+f[j])%p);if(mask===(1<<p)-1)b[s]+=v-u}}return {L,b}}
function* comb(n,k,base=[],j=1){if(!k){yield [0,...base];return}for(let i=j;i<=n-k+1;i++)yield*comb(n,k-1,[...base,i],i+1)}
function scale(b,d){let p=b.length,r=d%p,S=b.reduce((a,c)=>a+c,0);return Array.from({length:p},(_,s)=>Math.floor(d/p)*S+Array.from({length:r},(_,j)=>b[(d*s+j)%p]).reduce((a,c)=>a+c,0))}
function det(A){A=A.map(r=>r.map(BigInt));let D=1n,prev=1n,n=A.length;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];D=-D}let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(A[i][j]*p-A[i][k]*A[k][j])/prev;for(let i=k+1;i<n;i++)A[i][k]=0n;prev=p}return D*A[n-1][n-1]}

for(let k=8;k<=12;k++){
 let C=bands(Array.from({length:k},(_,i)=>i)),positive=0,negative=0,ties=0,last=-1,witness=null;
 for(let E of comb(13,k-1)){
  let A=bands(E),L=C.L*A.L/gcd(C.L,A.L),v=C.b.map((x,i)=>x*L/C.L-A.b[i]*L/A.L),S=v.reduce((a,b)=>a+b,0);
  if(S<=0){if(S<0)negative++;else ties++;continue}
  positive++;
  let final=0;for(let r=1;r<7;r++){let W=Math.min(...scale(v,r)),q=Math.floor(-W/S);if(q>=0)final=Math.max(final,7*q+r)}
  if(final>last){last=final;witness=E}
 }
 console.log(k,positive,negative,ties,last,witness);
}
let C=bands([0,1,2,3,4,5,6,7]),S=C.b.reduce((a,b)=>a+b,0),H=[0];
for(let i=0;i<6;i++)H.push(H.at(-1)+7*C.b[i]-S);
console.log(H,det(Array.from({length:6},(_,d)=>Array.from({length:6},(_,i)=>H[(d+1)*(i+1)%7]))).toString());
```

Additional primary exact controls: 24,456 residual-window comparisons across the five positive-gap banks, 1,456 direct dilation comparisons on p=2..9 (all anchored shapes of min(p,6) in 0..7 and d=1..8), 760 grouped determinant comparisons (p=2..20,d=1..40), 4,560 modular rank comparisons for primes 2,3,5,7,11,13, and 1,216 composition tests (same p, d,e=1..8). All agree. The analytic proof covers arbitrary moduli and dilations; the finite replay is supportive only.

## Related marked registers

[Lightest cyclic windows](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/marked-smith-binary-cyclic-lightest-window-first-area-gap.md) use adjacent window differences to detect period; here those differences generate a complete lattice. [Neményi–Mac Lane shared conductor digit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/nemenyi-mac-lane-shared-conductor-digit-boundary-repair.md) separates an endpoint read from a missing interior digit; here the primitive keeps exactly the named interior boundary coordinates. [Odd-prime seam splitting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/project-zeros-seam-cyclic-odd-prime-exact-splitting.md) shows why actual orbit types matter rather than abstract group order. Peer [grouped comb primitive](https://github.com/eliottcassidy2000/each-problem/commit/30678056dc4193690fc67874cf9fbe56ad4c8d39) similarly keeps a named primitive before scaling; the new Smith law specifies exactly which boundary coordinates cyclic binning preserves. No new unrestricted LRC, no proof that every wide primitive set is bounded by the archive's cap.
