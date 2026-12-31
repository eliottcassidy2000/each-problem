# Transfer 826 — complete positional-Walsh register is equivalent to the length-resolved odd-cycle packing polynomial

Source [S25g](https://github.com/eliottcassidy2000/math/commit/d8f3d98a2b1440b68565bbca07f06cdfa0918ecc), actual close-out diff and [W-coefficient-hierarchy-S25g.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/03-artifacts/drafts/W-coefficient-hierarchy-S25g.md) read. S25g itself found the order-seven formulas, independently proved in transfer 825; credit its prior numerical discovery. It asks for all-order proof of separated and consecutive sigma patterns, the general hierarchy, and the signed penalty. We prove a stronger equivalence of complete positional data.

## Exact block formula and inverse

Let S=A−A^T, full signs ±1. For I⊆{1,...,n−1}, define sigma_I=sum_pi product_{j in I} S_{pi_j,pi_(j+1)}. Archive half-skew sigma is 2^(−|I|) times this. The complete maximal run lengths of I are b_1,...,b_h, with disjoint vertex-position blocks of sizes l_i=b_i+1. Reversing the labels within a block gives sign (−1)^b_i while leaving all selected positions outside it fixed. Thus any odd b_i forces zero. If all b_i even, write f=n−sum l_i and C(B) for signed Hamilton sum on card B. Then
```
sigma_I = f! sum_(ordered disjoint B_i, |B_i|=l_i) product_i C(B_i).
```
Proof: specify each named block's vertex set and independently permute its vertices, then biject leftover labels to the f free positions. The result depends only on the multiset of even run lengths, never the gaps. Every feasible list of odd sizes ≥3 with sum≤n can be realized by concatenating its vertex-position blocks with free separating edges.

Transfer 825 proves in the squarefree site ring C=tanh B, where B has singleton weights 1 and nontrivial directed odd cycle weights 2^length. On any card of odd order l, each disjoint packing of total support a and k nontrivial cycles contributes
```
2^a (l−a+k)! [z^(l−a+k)] tanh z
```
to C(card). Consequently expanding the block formula uses only the length-multiset counts of disjoint directed odd cycles, with remaining singleton sites. Explicitly assign nontrivial cycles of each global packing to named bins, then fill each bin's unused sites with distinct unused vertices; the latter number is (n−a)!/(f! product_i (l_i−a_i)!), where a_i is cycles' assigned support size. Multiply the block weights and f!. This is exact including an empty packing.

Conversely let N_lambda count unordered disjoint odd cycles of prescribed length multiset lambda, all ≥3, sum L≤n. Choose sigma with block sizes lambda. In the expansion the term where every bin uses its full directed cycle is
```
(n−L)! 2^L product_(odd s>=3) multiplicity_lambda(s)! * N_lambda.
```
Every other term has either smaller total cycle support or equal total support but MORE nontrivial cycles: in each bin attaining full support without one full cycle, at least two smaller cycles are used. Hence induction on increasing total support, and for equal support decreasing number of cycles, recovers every N_lambda. The coefficient is nonzero. The singletons-only case N_empty=1 starts the induction.

Thus the joint law of the ENTIRE forward/backward bit word of a uniformly random permutation (equivalently all Walsh moments by finite Fourier inversion) is exactly equivalent to the full length-resolved packing polynomial. There is one potentially nonzero sigma register per partition of n into odd parts, where ones stand for free positions; no claim that every register is independent on actual tournaments. They do not recover named locations of cycles. The unmarked W of transfer 825 instead sums moments of equal degree and only recovers weighted defects.

## All-order degree-four pattern formulas

With t_l directed cycle counts and d33 disjoint unordered triangle pairs, the full-skew values are
```
sigma_(4) = (n−5)! [32t5−16 binom(n−3,2)t3+16 binom(n,5)]
sigma_(2,2) = (n−6)! [128d33−32 binom(n−3,3)t3
                        +4 binom(n,3)binom(n−3,3)].
```
For the single run use C on 5 sites =32t5−16t3+16. For the two runs multiply the triple weights (8t3(card)−2); ordered disjoint triangles count twice, and the mixed terms have both bin orders. Other degree-four patterns vanish. Divide by 16 to recover both archived n7 sigma formulas verbatim. There are n−4 consecutive length-four positions and binom(n−4,2) separated length-two pairs; summing gives transfer 825's all-order w_(n−5) formula. At n9 the integral U(r) coefficients can be given by rows on (P0,P2,P4,P6,P8), P_d weighted defect packing sums:
```
r^8  362880       0     0   0 0
r^6 -846720    5040     0   0 0
r^4  645120   -8400   120   0 0
r²  -168960    3696  -120   6 0
r^0    7936    -272    16  -2 1
```
Here P2=8t3, P4=32t5+64d33, P6=128t7+256d35+512d333 (unordered length-resolved packs), P8=512t9. This answers the actual general coefficient and position-gap question.

## Sharp separation at six, persisting at all larger orders

At n6 masks 16 and 83 (i<j lex bits, one i→j) both have t3=4 and common U=(0,16,0,−192,0,720), but (t5,d33)=(4,0),(2,1). Their sigma_(4)=32,−32 and sigma_(2,2)=−48,80 respectively. Hence W loses the length-resolved register first at 6, since through n5 no two packing types share the same defect. Adjoin any number of source/sink singleton vertices in transitive order; no new directed cycles are introduced, so all P_d remain equal and hence W agrees at every larger order, but sigma_(4) and the complete word law differ. No strongness claim for this padding. Transfer 825's different mask pair 8,10 at n6 has equal full length inventory but |Pf|=3,5, so even the complete bit-word law cannot detect Pfaffian.

## Signed 'penalty' is not universally nonnegative

For odd n put m=n−a+k for each packing. H counts it with weight 2^k, while w0=W(0) counts it with weight 2^k g_m, where
g_m=(−1)^((m−1)/2) T_m /2^(m−1) and T_m=m![z^m]tan z is the positive tangent number (m odd). Thus w0/H is exactly a weighted average of these g_m, including the empty pack m=n. Values g_1=1,g_3=−1/2,g_5=1,g_7=−17/4,g_9=31. On the transitive tournament H=1 and w0=31 at n9, so H−w0 is −30, not a positive penalty. More generally for odd m≥3 the recurrence tan'=1+tan² gives T_(m+2)≥2(m+1)T_m (two distinct terms of the derivative convolution); normalized magnitudes grow strictly from m3 onwards. Thus among tournaments of odd n≡1 mod4, n≥5, the transitive class uniquely MAXIMIZES w0/H; for n≡3 mod4, n≥3, it uniquely MINIMIZES. For n5 g1=g5 but every nontransitive tournament has a directed triangle giving m3; for all larger odd orders the extreme is strict on every proper m. This is a signed-ratio theorem, not a Hamilton extremal result. No claim of an ordinary Euler characteristic for generally fractional w0.

## Exact checks

The following direct permutation histogram/FWHT, independent of the convolution, checked every degree-four position mask on 128 seven-site and four nine-site boards (2,200 comparisons), including all gap lengths, and the explicit six-site collision. Use the subset DP and counts code below; n9 masks in the replay use JavaScript's 32-bit bit extraction as an explicit deterministic board convention, not a uniform sample.
```js
function adj(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0)),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(mask>>b++)&1;A[j][i]=1-A[i][j]}return A}
function paley(n){let Q=new Set(Array.from({length:(n-1)/2},(_,i)=>(i+1)**2%n));return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+Q.has((j-i+n)%n)))}
function calc(A){let n=A.length,N=1<<n,P=Array.from({length:N*n},()=>new Float64Array(n));for(let i=0;i<n;i++)P[(1<<i)*n+i][0]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){let v=P[s*n+i];for(let j=0;j<n;j++)if(!(s>>j&1)){let w=P[(s|1<<j)*n+j],sg=2*A[i][j]-1;for(let k=0;k<n-1;k++){w[k]+=sg*v[k];w[k+1]+=v[k]}}}return Array.from({length:n},(_,k)=>Array.from({length:n},(_,i)=>P[(N-1)*n+i][k]).reduce((a,b)=>a+b,0))}
function counts(A){let n=A.length,N=1<<n,C=Array(N).fill(0),pop=s=>s.toString(2).replace(/0/g,'').length;for(let i=0;i<n;i++){let P=new Float64Array(N*n);P[(1<<i)*n+i]=1;for(let s=1<<i;s<N;s+=1<<i)if(s>>i&1){for(let j=i;j<n;j++)if(s>>j&1){let p=P[s*n+j];if(p&&j!==i&&A[j][i])C[s]+=p;for(let l=i+1;l<n;l++)if(!(s>>l&1)&&A[j][l])P[(s|1<<l)*n+l]+=p}}}let t=Array(n+1).fill(0),d=0;for(let s=1;s<N;s++){t[pop(s)]+=C[s];if(pop(s)===3&&C[s])for(let u=s+1;u<N;u++)if(!(s&u)&&pop(u)===3)d+=C[s]*C[u]}return {t,d,C}}
function pf(A,arr){if(!arr.length)return 1;let a=arr[0],z=0;for(let j=1;j<arr.length;j++)z+=(-1)**(j+1)*(2*A[a][arr[j]]-1)*pf(A,arr.filter((_,k)=>k!==0&&k!==j));return z}
function formula7(t,d){return [128*t[7]-64*t[5]-128*d+128*t[3]-272,0,3696-960*t[3]+192*t[5]+384*d,0,-8400+960*t[3],0,5040]}

function sig(A, I){let n=A.length,z=0;function go(s,j,d,p){if(d===n){z+=p;return}for(let i=0;i<n;i++)if(!(s>>i&1))go(s|1<<i,i,d+1,d>0&&(I>>(d-1)&1)?p*(2*A[j][i]-1):p)}go(0,0,0,1);return z}
function check4(A){let n=A.length,{t,d}=counts(A),f=k=>{let z=1;while(k>1)z*=k--;return z};let got=[],all=walsh(A);for(let M=0;M<1<<(n-1);M++)if(M.toString(2).replace(/0/g,'').length===4){let runs=M.toString(2).split('0').filter(s=>s).map(s=>s.length),v=0;if(runs.length===1)v=f(n-5)*(32*t[5]-16*(n-3)*(n-4)/2*t[3]+16*n*(n-1)*(n-2)*(n-3)*(n-4)/120);if(runs.length===2&&runs.every(k=>k===2))v=f(n-6)*(128*d-32*(n-3)*(n-4)*(n-5)/6*t[3]+4*n*(n-1)*(n-2)*(n-3)*(n-4)*(n-5)/36);let a=all[M];if(a!==v)throw Error(JSON.stringify({n,M,runs,a,v}));got.push(a)}return got.length}
function walsh(A){let n=A.length,H=new Int32Array(1<<(n-1));function go(s,j,d,b){if(d===n){H[b]++;return}for(let i=0;i<n;i++)if(!(s>>i&1))go(s|1<<i,i,d+1,d===0?0:b|((1-A[j][i])<<(d-1)))}go(0,0,0,0);for(let k=1;k<H.length;k*=2)for(let i=0;i<H.length;i+=2*k)for(let j=i;j<i+k;j++){let x=H[j],y=H[j+k];H[j]=x+y;H[j+k]=x-y}return H}

let checks=0;for(let m=0;m<128;m++) checks+=check4(adj(7,(m*7919)%2097152));
for(let m of [0,1234567,34567891,987654321])checks+=check4(adj(9,m));
console.log(checks);for(let m of [16,83])console.log(m,calc(adj(6,m)),sig(adj(6,m),15),sig(adj(6,m),27));
```

Archive bridges: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [hidden cycle lift register](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [named overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Hadamard's marked three-switch quadratic observer ([Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798721376118369)) keeps actual named contacts. This theorem identifies exactly the unmarked length register shared by all positional moments, not the contacts. No universal Chan–Pak proof.
