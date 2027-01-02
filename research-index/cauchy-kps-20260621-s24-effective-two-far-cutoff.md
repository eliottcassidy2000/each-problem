# S24: explicit two-far sector-cover cutoff, including bounded separation

## Source and scope

Read the actual [S24 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1213-from-kind-pasteur-2026-06-21-kps-s24-the-l7-commensurable.md), [HYP-2757](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2757-lrc-L7-commensurable-curve-finite-atlas.md), [HYP-2758](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2758-lrc14-is-the-polynomial-methods-composite-c14-lift.md), HYP-2697 and the S24 literature map in full. HYP-2758 already records that the additive lift is not a CRT factorization. The old state-of-the-art label is historical; later Allikvere v2 (arXiv:2609.02604) reports computer-assisted results for 14 and 15 runners, not independently rerun here. The result below concerns this archive's separate seven-sector cover bottleneck, not the full lonely-runner conjecture.

Let B be an anchored subset of {0,...,14}, |B|=k-2, 8<=k<=12, containing 0. Let f,g be positive integer outsiders, f<=g. Write P(B;f,g) for the Lebesgue measure of t in [0,1] at which floor(7{et}), e in B union {f,g}, hits all seven sectors. Let P2(B) use independent uniform outsider sectors instead. We prove, with no condition on g-f,

**If f>=10^15 and g>=f, then P(B;f,g)<cap_k.**

The cutoff is deliberately loose. This improves the preceding [S23 non-effective theorem](https://github.com/eliottcassidy2000/each-problem/commit/fbe81421db84481a61b50c6dfc6f5cdb51cfe3bc), which required both f and g-f to escape, and does not assert a uniform upper cutoff on g when f is small or any r>=3 case.

## 1. The missing equal-slope case

For f=qN+a, g=pN+b, with coprime p,q>=1, condition on slow t. The S23 formula gives joint sector probabilities 1/49 plus a signed residual-arc covariance divided by pq. For p>q the positive full-cover correction is at most 5/49 pointwise for every t and base mask, as proved there.

The omitted case p=q=1 has the SAME bound. For one missing sector, the correction is minus the diagonal joint excess, at most 1/49. For distinct missing sectors i,j, put d=(b-a)t mod 1. Conditional probability of covering the two sectors is the sum of two circular tents of radius and height 1/7. Their centers are (j-i)/7 and (i-j)/7 modulo 1. These are distinct because 7 is odd, hence their distance is at least 1/7. At a point in both tents the sum is at most 2/7 minus the center distance (triangle inequality), and otherwise it is at most 1/7 as well. The excess over independent probability 2/49 is therefore at most 5/49. For zero or more than two missing sectors the correction is zero. This is a named two-sector bound, not a blanket independence assertion. Exact check on 701 phase nodes of denominator 700, all 21 unordered sector pairs: 14,721 checks; maximum summed tent mass 1/7 (attained at d=1/7 for pair 0,1). Linear interpolation verifies the same bound between phase nodes; all tent breakpoints occur on this grid.

## 2. Effective short-frequency dichotomy

Use H=10000 and T=200000000. The base mask is constant on at most J=448 intervals, the full partition for all offsets 0..14. In the generic case, assume every nonzero pair of integer frequencies (h,l) with |h|,|l|<H has |hf+lg|>T.

Let K_H be the periodic Fejer kernel (sin(pi Hx)/sin(pi x))^2/H, unit mass, Fourier support |h|<H. For eta=1/500, its integral outside circular distance eta is at most 1/(2H eta), since sin(pi x)>=2x for 0<=x<=1/2. Smooth each outsider sector by adding independent K_H noise. Because each unperturbed outsider phase is uniform on [0,1] (integer outsider speed), its sector changes with probability at most 14 eta+1/(2H eta)=.053. No independence of the original phases or base is required for this coupling; changing either sector affects the cover event by at most .106. Conditional on any base cell, the smoothed sector indicators have zero Fourier coefficient 1/7 and absolute nonzero coefficients at most 1/|h|. The sum of absolute coefficients is at most 1+2(1+log H)<23. Integrating any nonconstant joint frequency over a base cell costs at most 1/T, independently of the interval length. Summing conservatively over 49 ordered pairs and all J cells yields
P(B;f,g) <= P2(B) + .106 + J*49*23^2/T <= P2(B)+.16406304.
This uses no assumption about reduced numerator or denominator of g/f.

In the other case a nonzero short frequency has |hf+lg|<=T. Since f>=10^15 and g>=f, the two coefficients must be nonzero and opposite in sign. Divide by their gcd, giving |qg-pf|<=T, p,q positive coprime, both <H. Necessarily p>=q, since otherwise qg-pf>=f>T. Set N=floor(f/q), a=f-qN, b=g-pN. Then 0<=a<q, |b|=|(qg-pf+pa)/q|<=T+H; thus |a|+|b|<T+2H and N>=10^11.

Divide [0,1] into N equal cells, set y=Nt mod 1, and freeze the slow t at the left endpoint of each cell. A cell that intersects a base discontinuity costs at most 1/N; allow 2J/N for comparing both actual and fiber-averaged integrals. The other labels qy+at and py+bt differ from frozen labels only within |a|/N or |b|/N of a sector boundary. Since qy,py are marginally uniform on each frozen fiber, the error is at most 14(|a|+|b|)/N. The conditional fiber integral differs from its frozen value by the same bound. Thus total finite error is at most [2J+28(|a|+|b|)]/N < .056005609. By section 1 and S23, the exact conditional cover probability is at most the independent conditional cover probability plus 5/49. The near-resonant case therefore gives P(B;f,g)<=P2(B)+5/49+.056005609.

## 3. Exact plateau bank

Independent integer replay of all 13,442 bases gives maximum plateau by k:
8: 863/10290; 9: 1268/5145; 10: 14368/36015; 11: 46167/96040; 12: 68977/123480.
The archive caps are 2243/5880,1979/4004,55/91,66/91,6/7. The least margin above P2 is >.20545, and above P2+5/49 is >.10340. Both estimates of section 2 are strictly within these respective margins. This establishes the stated cutoff for every base and every larger integer pair, including fixed differences. It makes this part of the atlas effective without claiming the enormous finite complement has been exhausted.

Reproducible integer plateau check (all values below 2^53), with exact bound comparisons via BigInt:

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),R=D/7;
let cuts=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)cuts.add(j*D/(7*e));let X=[...cuts].sort((a,b)=>a-b),U=new Uint8Array(1<<14),W=new Float64Array(1<<14);let pop=m=>{let z=0;while(m){m&=m-1;z++}return z};
for(let i=0;i+1<X.length;i++){let l=X[i],r=X[i+1],dt=r-l,m=l+r,mask=Array.from({length:15},(_,e)=>1<<Math.floor(((e*m)%(2*D))/(2*R)));U[0]=1;for(let a=1;a<1<<14;a++){let b=a&-a;U[a]=U[a^b]|mask[1+Math.log2(b)]}for(let a=0;a<1<<14;a++)W[a]+=dt*([49,13,2][7-pop(U[a])]||0)}
let M={},n=0;for(let a=0;a<1<<14;a++){let k=3+pop(a);if(k<8||k>12)continue;n++;M[k]=Math.max(M[k]||0,W[a])}
let caps=[[2243,5880],[1979,4004],[55,91],[66,91],[6,7]];
for(let [k,v] of Object.entries(M)){let [a,b]=caps[+k-8].map(BigInt),den=BigInt(49*D),num=BigInt(v),gap=a*den-b*num;
if(gap*100000000n<=16406304n*b*den)throw Error("generic");
if((gap*49n-5n*b*den)*1000000000n<=56005609n*b*den*49n)throw Error("resonant");}
let max=0;for(let d=0;d<=700;d++)for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){let dist=(a,b)=>Math.min(Math.abs(a-b),700-Math.abs(a-b)),a=100*(j-i),b=700-a,t=d%700;max=Math.max(max,Math.max(0,100-dist(t,a))+Math.max(0,100-dist(t,b)))}
console.log(n,X.length-1,M,max); // 13442,448, integer plateau numerators,100
```

## Archive and peer lenses

Actual [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md): a common marked comparison can detect a direction lost by separate marginals. Three random read passages: [L19076–19086](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19076-L19086) signed kink-versus-linear cancellation; [L53152–53162](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53152-L53162) complement folding and the seven-sector support truncation; [L35244–35254](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35244-L35254) the two-point spectral gap. The peer's common-phase row/column gluing and the two-outsider exact residue optimizer likewise separate actual named phase from independent marginals. Here a *single short integer relation* recovers the missing common phase, while the absence of such a relation permits quantitative smoothing. No theorem about physical ordinary Collatz, Gilbreath, Chan–Pak or unrestricted LRC follows.
