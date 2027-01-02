# S21 — exact multi-resonant Farey ladder and upper-tail mass

Named archive session 796/5392, logical index 3078, kind-pasteur:2026-07-06:s21, receipt bea3f01a30115c6fec581b03d20aa28364eb1154. [Actual broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1762-from-kind-pasteur-2026-07-06-kps-2026-07-06-s21-the-m12m.md), [Lean source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCLadderLoose.lean), [census script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_spectral_gap_census_kps_S21.py), read. The Lean declaration proves a witness at margin 2/25 for k=12,m>=2, and the nondivisible branch. It does not itself prove the claimed exact maximum. Here is a direct all-k upper bound and a multi-extension with the exact measure.

Let k>=2, and M be a nonempty finite set of positive integer multipliers (duplicates harmless). Put V={1,...,k-1} union {km:m in M}. Let f_V(t)=min_{v in V} ||vt||, and G_M(r)={u in [0,1]: min_{m in M}||mu||>=r}. For 1/(k+1)<r<=1/k,

    |{t mod 1 : f_V(t)>=r}|
      = (2/k) sum_{1<=b<k, gcd(b,k)=1} |G_M(r) intersect [0,(1-kr)/b]|.   (1)

Here |.| is Lebesgue length. Moreover existence (including an isolated witness of length zero) is exactly G_M(r) intersect [0,1-kr] nonempty. Thus one one-dimensional truncated clock suffices for every number of resonant added speeds, rather than a census in their maximum height. If a solution of the reduced problem is u, the physical witness t=(1-u)/k works. At r=1/(k+1) the same measure formula holds but the existence equivalence can miss isolated points in other Farey cells.

Proof. On a Farey cell of order k-1, with consecutive endpoints a/b<c/d, the base margin equals min(b t-a,c-d t). Indeed for another rational j'/j with 1<=j<=k-1 outside the cell and different from its endpoints, its numerator distance j|t-j'/j| is at least 1/b or 1/d by the integral determinant with the nearer endpoint. Both exceed the maximum of the displayed minimum, namely 1/(b+d). Repeated representations of the endpoints cannot decrease their margin. The mediant is the peak and b+d>=k. Only b+d=k can reach r>1/(k+1), and then its center is h/k, h=a+c, gcd(h,k)=1. On its left the admissible offset delta=h/k-t satisfies 0<=delta<=(1-kr)/(kb); on its right |delta|<=(1-kr)/(kd). Rescale u=k|delta|. Every extra speed km has margin exactly ||mu|| irrespective of h and side. As the Farey pairs with b+d=k range over the reduced mediants, the left denominators are precisely b=1,...,k-1 with gcd(b,k)=1, each once: solve bc-ad=1 with d=k-b. The right denominators give the same list. The sides' interiors are disjoint, proving (1). Every cutoff is bounded by the b=1 cutoff, and b=1 occurs at the left of 1/k. This proves the existence assertion separately from the measure. The r boundary adds only finitely many points.

Single added v: if k does not divide v, t=1/k gives margin 1/k, also an upper bound since the k points 0,t,...,(k-1)t have mutual distances >=f, so kf<=1. If v=km,m>=2, any r above 1/(k+1) must satisfy r<=mu<=m(1-kr), and hence r<=m/(km+1). Equality achieved at t=m/(km+1). At that margin u=1/(km+1), and only a side with denominator 1 can contain it. Hence exactly TWO maximizers mod 1, namely plus/minus m/(km+1). For m=1 the standard consecutive-set peak is 1/(k+1) (apply Farey order k or the k+1 points argument); its maximizers are all reduced numerators over k+1. This recovers S21's entire first ladder, with its missing upper bound and maximizer multiplicities. It does not prove global spectral-gap emptiness for arbitrary families.

For general extra speeds v_i not necessarily divisible by k, the same chart is exact but retains the mediant mark h: on either side replace the common predicate by ||v_i(h±u)/k||>=r. Thus the universal b=1 reduction need not hold in the mixed nonresonant case. This distinguishes a true common clock from a projective quotient.

## Exact replay
The following integer endpoint sweep compares direct full-circle good intervals against the projected formula and existence separately, 4,680 parameter triples (k=2..14, 1<=m<=n<=8, ten rational thresholds strictly above 1/(k+1) through 1/k). 2,203 existence cases, 2,477 absent. No numerical tolerances.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function intersect(A,B){let C=[],i=0,j=0;while(i<A.length&&j<B.length){let lo=A[i][0]>B[j][0]?A[i][0]:B[j][0],hi=A[i][1]<B[j][1]?A[i][1]:B[j][1];if(lo<=hi)C.push([lo,hi]);if(A[i][1]<=B[j][1])i++;else j++}return C}
function good(v,D,p,q){let b=D/(q*v),out=[];for(let a=0n;a<v;a++)out.push([(a*q+p)*b,((a+1n)*q-p)*b]);return out}
const measure=A=>A.reduce((s,[a,b])=>s+b-a,0n);
let count=0,positive=0,zero=0;
for(let k=2;k<=14;k++){let K=BigInt(k);for(let m=1;m<=8;m++)for(let n=m;n<=8;n++)for(let j=1;j<=10;j++){
 let P=10n*K+BigInt(j),Q=10n*K*(K+1n),M=[BigInt(m),BigInt(n)],V=[...Array.from({length:k-1},(_,i)=>BigInt(i+1)),...M.map(a=>a*K)];let D=Q*V.reduce(lcm,1n);
 let A=[[0n,D]],B=[[0n,D]];for(const v of V)A=intersect(A,good(v,D,P,Q));for(const v of M)B=intersect(B,good(v,D,P,Q));
 let sum=0n,has=false;
 for(let b=1n;b<K;b++)if(gcd(b,K)===1n){let L=(Q-K*P)*(D/(Q*b));let C=intersect(B,[[0n,L]]);sum+=measure(C);if(C.length)has=true}
 if(K*measure(A)!==2n*sum || (A.length>0)!==has)throw Error([k,m,n,j]);count++;if(has)positive++;else zero++;
}}
console.log({count,positive,zero});
```

### Cross-topic mechanisms
Cauchy's [shifted-sector gap-excess law](https://github.com/eliottcassidy2000/each-problem/commit/1671261ddd0030e6ba33b0531c98ea078548aa3f) keeps projected interval endpoints instead of independence; here the separate Farey cells have exact lift multiplicities. The [common avoidance prefix](https://github.com/eliottcassidy2000/math/blob/3b99c9b7b035eb3e504d85c860bd09127450eb78/research/erdos_straus_exact_logarithmic_first_type_ii_rows_20261214.md), [composite terminal index classification](https://github.com/eliottcassidy2000/math/blob/319d400bf4be8706c3430c9909439661bbc04080/research/erdos_straus_full_prefix_complete_m4_and_density_20261214.md), and [ordinary predecessor-distance period](https://github.com/eliottcassidy2000/math/blob/8ea158c6390a49d667a430eb8957418519bde9fc/research/erdos_straus_fixed_row_numerator_periodicity_and_simultaneous_lifts_20261214.md) suggest separating the complete guard prefix from one terminal port, distinguishing admissible labels from actual physical instances, and recording the exact modulus of a synchronized lift. In this Farey result these separations are literal, not deductions between the two conjectures.

Scope: analytical proof for this family and exact finite replay; no general LRC proof, no new Lean kernel replay.