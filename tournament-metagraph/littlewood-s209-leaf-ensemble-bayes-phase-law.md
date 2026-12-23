# S209: sharp Bayes error and an irrational phase in leaf-ensemble discrimination

**Theorem.** At fixed order n, distinguish uniform paired-black quotient leaves (U) from the quotient image of uniform labelled tournaments conditioned to be leaves (V), with equal prior probabilities. The Hamilton count H is an exactly sufficient statistic. The optimal error has the sharp asymptotic

    Error_n = n^(-1/2) exp(−I n) (Phi({κ n+β})+o(1)),

where I=.008376833088…>0 and Phi is a positive nonconstant continuous period-one lattice prefactor, specified below. The phase κ=.164775202755… is **irrational** by a field-norm argument, so the rescaled error has an entire interval of subsequential limits, approximately [3.03580545,3.15100465]. Reading only the residual binary reconstruction cost K=v3(H) already attains the same leading error, since the mixed leaf family is exponentially negligible. This is a statistical law within precisely the S209 leaf ensemble, not a law on unrestricted tournaments.

Sources: [S209 leaf spectrum and exact weighted generating functions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/leaf-spectrum/PROOF.md), [query-spectrum bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/QUERY_SPECTRUM_BRIDGE.md), S27 automorphism weights, S14–15 leaf classification. S209 proves the underlying Gaussian rates; the new result is the sharp *overlap* of the two measures, including lattice prefactor and arithmetic nonperiodicity.

## 1. Exact Bayes rule

Write k=v3(H), j=v5(H). S209 gives exactly two leaf branches: NS with j=0 and coefficient
    N_(n,k) = (binom(n−2k,k)−pal(n,k))/2,
where pal is the palindrome count (zero if both n−3k and k are odd, else binom(floor((n−3k)/2)+floor(k/2),floor(k/2))).
Mixed leaves have j=1 and k=2l, n=6l+4+2s, multiplicity binom(s+l,l).

Each NS node represents two ordinary classes of automorphism order 3^k; each mixed node represents one of order 3^k. Put L_n=#quotient leaves, E_n=labelled-leaf number/n!. A given node has probability 1/L_n under U and (2−j)3^(−k)/E_n under V. Hence likelihood V/U=(L_n/E_n)(2−j)3^(−k), a function of H alone. For NS choose V iff k<=b_n where

    b_n=log_3(2L_n/E_n).

For mixed choose V iff k<=b_n−log_3 2. At equality either decision is optimal. This is an exact rule for all nonempty orders, no limit assumption. It proves sufficiency and links the exact decision to the residual query budget K of S209.

Let ρ_a solve ρ+aρ³=1, B_a=1/(3−2ρ_a), a=1 or1/3. By the established simple dominant poles,

    L_n=(B_1/2) ρ_1^(−n)(1+O(η^n)),
    E_n=B_(1/3) ρ_(1/3)^(−n)(1+O(η^n)).

Thus b_n=κ n+β+O(η^n), with

    κ=ln(ρ_(1/3)/ρ_1)/ln3,    β=ln(B_1/B_(1/3))/ln3.

## 2. Large deviations at the boundary

On 0<θ<1/3 put
    s(θ)=(1−2θ)ln(1−2θ)−θ lnθ−(1−3θ)ln(1−3θ);
    Z=s'(κ) exponentiated = (1−3κ)^3/[κ(1−2κ)^2];
    I=−lnρ_1−s(κ),    C=sqrt((1−2κ)/(2πκ(1−3κ))).

The entropy s is strictly concave by direct differentiation. Its maximum is at μ1 (the S209 mean), and s(θ)−θ ln3 maxes at μ_(1/3). This follows either by checking its derivative using the defining root, or by Stirling and the established coefficient growth. The derivative of −lnρ_a with respect to ln a is μ_a and is strictly increasing (S209 positive variance formula); κ is the mean slope between ln a=−ln3 and0. Thus μ_(1/3)<κ<μ1, so I>0 and 1<Z<3. The two rate functions coincide at κ: −lnρ_(1/3)−s(κ)+κ ln3=I.

Let k0=floor b_n, f_n={b_n}. Uniformly for each bounded integer j, Stirling at k=k0+j gives

    binom(n−2k,k) = C n^(−1/2) exp[n s(κ)] Z^(β−f_n+j)(1+o(1)).

Palindromic subtraction is exponentially negligible there: its binomial has arguments one-half those of the full word, up to fixed offsets, so its rate is s(κ)/2 rather than s(κ)>0. Hence the U NS *cell* probability at k0+j is asymptotic to

    (C/B_1) n^(−1/2) e^(−In) Z^(β−f_n+j).

The V cell is this times 3^(f_n−j), exactly before taking limits (by the threshold identity). To extend bounded-j asymptotics to tails, the ratio of consecutive full binomials is
    (n−3k)(n−3k−1)(n−3k−2)/[(k+1)(n−2k)(n−2k−1)],
which decreases in k (each of the three grouped factors decreases). Near the threshold it tends to Z. Thus the U left tail is bounded by a summable geometric majorant in distance below k0, and the V right tail by one above k0, since Z/3<1. Removing palindromes only lowers those majorants. Finite window asymptotics plus geometric tails prove

    P_U(NS, k<=k0) ~ cell_scale * 1/(1−1/Z),
    P_V(NS, k>=k0+1) ~ cell_scale * (Z·3^(f_n−1))/(1−Z/3),

with cell_scale=(C/B_1)n^(−1/2)e^(−In) Z^(β−f_n). The additive o(1) coefficient is uniform over moving fractional phases, since the bounds and bounded-j Stirling estimates are uniform.

The mixed-branch contribution to error is <=(1/2) P_U(mixed)=O(ρ_1^(n/2)) by its half-word enumeration. It is exponentially smaller than n^(-1/2)e^(−In): indeed κ>μ_(1/3)>1/8 since ρ_(1/3)<5/6, and κ<μ1. Thus s(κ)>s(1/8)=(1/8)ln(6^6/5^5)>(1/8)ln6> (1/2)ln(3/2)>−(1/2)lnρ_1, using ρ_1>2/3. This proves I<−(1/2)lnρ_1. The negligible mixed probability also bounds the increase from a classifier using only K and ignoring j.

## 3. Exact prefactor and irrational phase

Set A=Z/(Z−1) and B=Z/(3−Z). Then

    Phi(f) = C Z^β/(2B_1) · Z^(−f) (A + B 3^f),   0<=f<=1.

The half factor is the equal-prior loss. Phi(0)=Phi(1) because (Z−1)A=(3−Z)B=Z. It extends continuously periodically; therefore the exponentially small perturbation b_n−(κn+β) does not affect the claimed asymptotic even when the threshold approaches an integer. Phi is strictly convex on [0,1], being a positive sum of two exponentials with nonzero slopes, hence its unique minimum is at

    f_* = log_3(A ln Z / (B ln(3/Z))) ∈ (0,1).

For irrationality, ρ_1 is a root of x³+x−1, irreducible by the rational-root test, norm1. ρ_(1/3) is a root of x³+3x−3, irreducible by Eisenstein at3, norm3. In their finite compositum of degree D both norms become respectively 1 and 3^(D/3). If κ=p/q rational, then (ρ_(1/3)/ρ_1)^q=3^p. Taking field norms gives 3^(qD/3)=3^(pD), forcing κ=1/3, contrary to κ<μ1<1/3. So κ is irrational. Its integer multiples are dense mod1, and adding β preserves density. Consequently the set of subsequential limits of sqrt(n)e^(In) Error_n is precisely the closed image interval [Phi(f_*),Phi(0)].

Numerical values (not needed for the proof): ρ1=.682327803828, ρ_(1/3)=.817731673887; κ=.164775202755, β=−.16478834204, Z=1.74577698027, I=.008376833088; f_*≈.49934549, Phi_min≈3.03580545, Phi_max≈3.15100465.

## 4. Exact finite overlap checks

For n, use Kmax=floor(n/3) and multiply V weights by 3^Kmax to make all integers. Let Wtot be the weighted total. For cell multiplicity N and weight w, equal-prior overlap is N min(Wtot,L_n w)/(2L_n Wtot). Direct rational sums (including mixed nodes) give:

| n | error | scaled error / predicted phase value |
|--:|--:|--:|
|50|.183509344829|.63241|
|100|.0964402360815|.73031|
|200|.0334889915424|.82269|
|400|.00478405848169|.89087|
|800|.000124084953746|.93715|
|1600|1.10734771269e−7|.96572|
|3200|1.23010493073e−13|.98243|

The ratios illustrate slow finite-size convergence, not independent proof of the theorem. A reference exact arithmetic computation:

```js
function bin(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);
 let c=1n;for(let j=1;j<=k;j++)c=c*BigInt(n-k+j)/BigInt(j);return c}
function error(n){let K=Math.floor(n/3),P=Array(K+1).fill(1n);
 for(let i=1;i<=K;i++)P[i]=P[i-1]*3n;let v=[];
 for(let k=0;k<=K;k++){
  let s=n-3*k,p=(s%2&&k%2)?0n:bin(Math.floor(s/2)+Math.floor(k/2),Math.floor(k/2));
  let x=(bin(n-2*k,k)-p)/2n;if(x)v.push([x,2n*P[K-k]])}
 for(let k=0;6*k+4<=n;k++)if((n-6*k-4)%2===0)
  v.push([bin((n-6*k-4)/2+k,k),P[K-2*k]]);
 let L=v.reduce((s,[x,w])=>s+x,0n),W=v.reduce((s,[x,w])=>s+x*w,0n);
 let J=v.reduce((s,[x,w])=>s+x*(W<L*w?W:L*w),0n);
 return [J,2n*L*W]
}
function logBig(x){let s=x.toString(),a=s.slice(0,15);return Math.log(+a)+(s.length-a.length)*Math.log(10)}
for(let n of [50,100,200,400,800,1600,3200]){
 let [p,q]=error(n);console.log(n,Math.exp(logBig(p)-logBig(q)))
}
```

Three archival hooks: S14 nonpalindromic leaves, S15 mixed S4 center, S27 automorphism-weighted SCC words, S209 query spectrum bridge. Compare Hardy S273 critical triangle sampling: the same graph structure can be detectable or invisible depending on the measurement and distribution; here mere H (and asymptotically only its residual query exponent) makes the two measures exponentially distinguishable, while the phase of the exact boundary remains arithmetically irrational. No general tournament reconstruction or global H spectrum is implied.
