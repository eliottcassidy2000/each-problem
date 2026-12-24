# S5967 — unused-return split rigidity, shifted reflection, and a renewable physical address

Source: [unused return activation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_unused_return_activation_20261209/README.md). Its singleton-input proof distinguishes approximately half the splits one step later. Extend this to **every nonempty marked input** and classify the only possible long-interior ambiguity. Then use literal nested activations to encode a growing sequence of split choices in one final Hamilton-path count.

## 1. All-order split convexity

Write T=A_(l,r)(D,a) for the activated strong output in the source, k=l+r, and K_l=P2(T)+P2(T-a), the coefficient read by the NEXT activation. The current H and spanning cycle count depend on k only. From the exact P_x formula at x=2, the entire split-dependent part of K_l is (up to a constant independent of l)
```
F(l)=2^(r+1)(3^l E+3e)+2^(l+1)(3^r R+3f).
```
Here E,R are respectively end/start endpoint-subset sums weighted by P2 of the unused set, and e,f are their signed analogues with sign (-1)^|S|. Both E,R>0 (singleton marked path gives a positive term) and |e|<=E, |f|<=R. No strongness of D is needed. All signs and port names stay distinct.

**Theorem.** For k>=5, K_l is strictly discretely convex on l=1,...,k−1. Consequently each value occurs at most twice, so at least ceil((k−1)/2) distinct next counts are realized at every arbitrary fixed next width sum. A further activation multiplies K_l by its power of two in the H formula, so this distinction is a literal total Hamilton-path count, not only a hidden coordinate.

Proof: set q=3/2. The leading terms are 2^(k+1)(E q^l+R q^r), whose second-difference multiplier is q+q^(−1)−2=1/6. The signed terms have multiplier 2+1/2−2=1/2. At an interior l,r>=2 the E-side contribution to the second difference is at least
2^(r+1) E (3^l/6−3/2) >= 0
and analogously 2^(l+1) R (3^r/6−3/2). At k>=5 at least one width is >=3 and its term is strictly positive. Strict convexity implies any horizontal line meets at most two integer sites (by strictly increasing first differences). This extends the source's singleton result to arbitrary inputs.

## 2. Deep-interior ambiguity is exactly a shifted reciprocal seam

For fixed marked D, choose a boundary cutoff L(D) as follows. Put
epsilon=min_{s integer, R q^s != E} |R q^s−E|/max(R q^s,E)>0.
This minimum is obtained at the nearest allowed exponents to log_q(E/R) on either side, so a positive rational epsilon can be determined without numerical log comparison. Set A0=|e|/R+|f|/E. Choose L>=1 with 9 A0·2^(−L)<epsilon.

**Sharper theorem.** For distinct l<l' with both l>=L and k−l'>=L, the two next counts are equal if and only if there exists an integer delta such that
```
l+l'=k−delta,
E/R=(3/2)^delta,
f=2^delta e.
```
Thus either every deep-interior split is distinguishable, or the only repetitions are the exact shifted reflection about (k−delta)/2. If E=R and e=f this is the usual left-right reversal. If both signed reads vanish, the last condition is automatic. A nonzero shift can occur even though k is fixed. In the injective case there are k−O_D(1) distinct next counts. This is stronger than the global at-most-two law.

Proof: d=l'−l>=1, r=k−l. Difference of the positive leading parts is
(1−q^(−d)) [2^(k+1)R q^r −2^(k+1)E q^l'].
If they are not equal, its magnitude is >=(epsilon/3) times the larger of the two terms in brackets, since 1−q^(−d)>=1/3. The signed difference is
3(1−2^(−d))[2^(r+1)e−2^(l'+1)f].
Its absolute value, divided by the same larger positive term, is at most 3 (|e|/R·2^(−l)+|f|/E·2^(−(k−l'))) <=3 A0·2^(−L). It cannot compensate the positive difference by choice of L. Equality of the positive terms forces E/R=q^(r−l')=q^delta, with delta=k−l−l'. The signed difference then vanishes exactly when f=2^delta e. Conversely these two equalities give exact reflection, no approximate argument. The finite edge strips can be tested separately; the strict convexity in section 1 is unconditional everywhere.

Physical examples: strong order-four core rows (6,12,8,1), mark 0, has (E,R,e,f)=(17,23,−7,−5), so no reflection relation and all deep-interior splits distinguish. Exact census k=5..200 found all splits distinct, but the theorem only asserts sufficiently interior. A nonstrong core (0,13,9,1), mark0, has (27,8,−1,−8), yielding delta=3 and F(l)=F(k−3−l) exactly whenever both sites are valid. This is a genuine shift, not a converse identification; the outputs of activation are strong in both examples.

## 3. Preserve split history in one total count by literal guards

A feedback language with growing alphabet need not give scalar distinctness merely because one next transition distinguishes its letters. Here we can make that statement exact with guard widths.

Start from any fixed marked core D0 of order n0, and choose deterministic width sums k_i>=5 so that 2^k_i>n_(i−1)!, where n_i=n_(i−1)+k_i+2. At each stage i choose one representative l_i of each of the distinct K values for that stage's input. Order the menu by K and keep the first ceil((k_i−1)/2) entries, which exist by section 1. The new H_i does not depend on this choice until the next activation, so it is genuinely delayed. After m such choices append one final common prescribed split at width k_(m+1).

All constructed strong boards have the same final order n_(m+1). Their final H values are pairwise distinct over the entire menu product, not only within one transition. Indeed H_i=H_(i−1)+2^k_i K_(i−1), and H_(i−1)<=n_(i−1)!<2^k_i, so
```
H_(i−1)=H_i mod 2^k_i,
K_(i−1)=floor(H_i/2^k_i).
```
Peel backward to read all H_i and K_i. Then run forward from D0, reconstructing l_i from the actual menu at the reconstructed D_(i−1) and the now known K_i. This yields the whole history, even if some nonselected scalar splits collide. No continuation of a naked arithmetic recurrence is assumed to be realizable; each step is the stated source activation and each iteration preserves the induced previous graph. The number of distinct H values is at least product_i ceil((k_i−1)/2), for example >=2^m. Since k_i can be set to ceil(log2(n_(i−1)!+1)) with a minimum of 5, this is an explicit but costly encoder; it does not give a density theorem or unit-height walk.

Example D0 singleton, k1=5, H1=97, two split classes K1=3124 and3100; k2=16 safely beyond n1!=8!. Final counts 204734561 and203161697 on order26. Remainder mod65536 is 97 in both, quotient recovers the split. Compare [S5966](https://github.com/eliottcassidy2000/each-problem/commit/14c7d01937389895f8fdc08f6afb19f176009e81), where the residue controller programs a fixed target rather than recovering every previously provided word.

## 4. Exact replay
438403 BigInt convexity tests (n1..5, first min(2^choose(n,2),40) masks, every mark, k5..50); 277 literal activation subset-path and P2 counts independently compared to split formula at n<=3,k5,6 plus one order-four core. The two listed examples were also checked at every k5..200, with no collision for the first, no non-reflection collision for the second. This audits the equations, not the proof by discrete convexity and separation.

```js
function vals(A){let n=A.length,N=1<<n,dp=new Float64Array(N*n),h=new Float64Array(N);h[0]=1;
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(dp[s*n+i]){
  h[s]+=dp[s*n+i];let t=A[i]&~s;while(t){let b=t&-t;dp[(s|b)*n+31-Math.clz32(b)]+=dp[s*n+i];t^=b}}
 let Q=new Float64Array(N);for(let s=0;s<N;s++){let t=s;while(true){Q[s]+=h[t]*h[s^t];if(!t)break;t=(t-1)&s}}
 return {dp,h,Q}}
function marked(A,a){let n=A.length,N=1<<n,{dp,Q}=vals(A),
 B=A.map((x,i)=>A.reduce((b,y,j)=>b|((y>>i&1)<<j),0)),rev=vals(B).dp;
 let E=0,R=0,e=0,r=0;for(let s=1;s<N;s++)if(s>>a&1){let d=Q[(N-1)^s],sg=(-1)**s.toString(2).replace(/0/g,"").length;
 E+=dp[s*n+a]*d;e+=sg*dp[s*n+a]*d;R+=rev[s*n+a]*d;r+=sg*rev[s*n+a]*d}return [E,R,e,r].map(BigInt)}
function activate(D,a,l,r){let n=D.length,V=n+l+r+2,t=V-1,root=l+1+a,A=Array(V).fill(0);
 for(let i=0;i<V;i++)for(let j=i+1;j<V;j++){
  let rev=i===0&&(j===root||j===t)||i===root&&j===t;
  if(i>=l+1&&j<l+1+n)rev=!(D[i-l-1]>>(j-l-1)&1);
  if(rev)A[j]|=1<<i;else A[i]|=1<<j}return {A,root}}
const pow=(a,b)=>BigInt(a)**BigInt(b);
function F(D,k,l){let r=k-l,[E,R,e,f]=D;return pow(2,r+1)*(pow(3,l)*E+3n*e)+pow(2,l+1)*(pow(3,r)*R+3n*f)}
let ct=0,boardct=0;
for(let n=1;n<=5;n++)for(let m=0;m<Math.min(2**(n*(n-1)/2),40);m++){
 let A=Array(n).fill(0),z=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(m>>z++&1)A[j]|=1<<i;else A[i]|=1<<j;
 for(let a=0;a<n;a++){let D=marked(A,a);for(let k=5;k<=50;k++){
  let row=Array.from({length:k-1},(_,i)=>F(D,k,i+1));
  for(let i=1;i<row.length-1;i++){if(row[i-1]+row[i+1]<=2n*row[i])throw Error("convex");ct++}
  if(n<=3&&k<=6||n===4&&m===7&&k===5){
   let K=[];for(let l=1;l<k;l++){let T=activate(A,a,l,k-l),w=vals(T.A);
    K.push(BigInt(w.Q.at(-1)+w.Q[((1<<T.A.length)-1)^(1<<T.root)])-F(D,k,l));boardct++}
   if(!K.every(x=>x===K[0]))throw Error("split")}
 }}
}
console.log(ct,boardct); // 438403,277
```

## Synthesis
[S5963 signed socket repair](https://github.com/eliottcassidy2000/each-problem/commit/b9bc062f9c5c5aadd2064cf4fffeb03f420b99ba) moves a signed path-mode into an absolute count. The four signed endpoint reads here determine an **exact shifted reflection**, rather than assuming marginal left and right counts determine all future behavior. [S5964 equal-read order rail](https://github.com/eliottcassidy2000/each-problem/commit/c0ad81e39d3319b814df0508708103eecda8774f) keeps several reads identical; this construction deliberately delays one read then makes it invertible. Fermat S6062 immutable SCC false joins and Kaczynski S227 canonical graph peel distinguish genuine paths of operations from numerical joins. Euler S159 two ordered square-sum returns encode a bit despite a common endpoint, analogous to equal present H but different next K here. The guard schedule keeps actual history across stages, but it is not a low-cost all-odd count selector. Next seek shorter guards that read the first differing split in a bounded p-adic budget.
