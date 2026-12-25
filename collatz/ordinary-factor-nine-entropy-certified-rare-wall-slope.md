# Factor-nine Collatz corridor: certified exact entropy and its one-sided derivative

2026-12-25. Extends [Euler's disjoint-double norm bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798161525933579) and [the physical population exponent](https://github.com/eliottcassidy2000/each-problem/commit/6d9d712bf880a421ccfb14d2f846d0d0c82ebaf1).

**Results.** The exact factor-nine population exponent E(1) belongs to the certified interval
    0.648530884440309764 < E(1) < 0.648530884440309769.
The left derivative exists, with
    0.301083633380964379 < E'(1-) < 0.301083633380964383.
Consequently for C=3^(2-delta), the population exponent is E(1)-0.301083633380964381...*delta+o(delta). The duration upper bound for ordinary nonrepeating segments in [X,9X] is X^(E(1)+o(1)). These are rigorous corridor exponents, not an unrestricted return-time or convergence theorem.

## 1. Uniform contraction turns the infinite transfer into a short exact integral

Write beta=log_3 2. In the full two-sheet word the transition a_j=ceil((j+1)beta-u)-ceil(j beta-u) selects U (0) or D (1) as in the preceding note. For a nonnegative row vector (a,b), normalize its first mass to x=a/(a+b). Under U, x->x/(1+x); under D, x->1/(2-x). Its total mass is multiplied by 1+x or 2-x respectively. Each map is 1-Lipschitz on [0,1]. Each unlike pair has derivative at most 1/4: the maps are (1+x)/(2+x) and 1/(3-x). Mechanical words at this beta have no 000 or 111 (indeed zeros are isolated). Thus any block of three maps contracts by at least 1/4, and q successive transitions shrink an arbitrary discrepancy in first mass to at most 4^(-floor(q/3)).

The log-base-two multiplier is 1/ln 2-Lipschitz in the previous first mass, for either letter. Evaluate the log multiplier at the last of q+1 successive letters starting from x=1/2. It is a piecewise constant function of the starting phase, on the partition by {j beta} (0<=j<=q+1). Let its integral be I_q. Uniform equidistribution, plus the contraction at every interior step, traps the exponential rate of the full two-sheet transfer between I_q +/- 2*4^(-floor(q/3)). This also establishes the existence of the rate: for all q the limsup-liminf interval diameter tends to zero. No theorem about noncommuting irrational matrix cocycles is necessary.

It is exactly E(1), since restricting the full words to the flexible arc of length rho<1 and setting the other coordinates to zero gives legal narrower words, with at most 2^((1-rho+o(1))*h) preimages. The singleton-neighbor property is crucial here. The rate of the full words is between E(rho) and E(rho)+1-rho; take rho to 1.

At q=90 the 92 phase cells give, using exact rational interval arithmetic,
    I_q = 0.64853088444030976670639903070081633...,
with error bound 2/4^30 < 1.735e-18 for the true rate. The replay below verifies both ends using only integer operations.

## 2. Rare forced sites determine the slope, not an independent-coin loss

Put rho=1-delta. Start with a uniformly chosen legal full two-sheet word over a long finite interval. Narrowing its width means requiring eta_j=0 at each position whose phase theta_j belongs to (1-delta,1). The ratio of the narrower word count to the full count is exactly the probability of all those forced-site events; no independence of the actual mechanical word is assumed. Reveal the constraints successively from left to right. Each contributes the conditional probability that its bit is zero given the earlier ones.

For any fixed q, the minimum gap between distinct visits to this shrinking arc tends to infinity as delta decreases: for gaps 1,...,2q, the finitely many ||j beta|| are all positive. Thus all but O(q) endpoint sites have q unchanged previous and q unchanged next steps. Conditional probabilities are computed from the left row and right column transfer messages. The left message may encode arbitrarily many earlier forced sites, but the last q unconditioned steps erase the earlier mass to precision 4^(-floor(q/3)). The right message has no forced sites yet, and has the same contraction because transposition exchanges U,D. Both messages are nonnegative, never simultaneously zero, and after q steps have both coordinates bounded away from zero (each unlike pair is strictly positive, with entries between 1 and 2; at most two trailing identical matrices). Hence the marginal of eta=0, computed by multiplication of the two coordinates and normalization, converges uniformly as q grows, also for these conditional ensembles.

For every fixed q, if delta is sufficiently small, the q-step histories and futures of all affected phases are IDENTICAL to those for theta=1 approached from below: only finitely many boundaries occur and none lie strictly inside a sufficiently short left neighborhood. Let p_* be the resulting limiting marginal of zero. For any tolerance, choose q large to fix both transfer messages to that tolerance; then choose delta small to freeze the finite mechanical chart and separate the forced sites. Each interior forced event has -log_2 probability within the tolerance of -log_2 p_*. The number of forced sites is (delta+o(1))*h for fixed delta, by equidistribution; the bounded endpoint contributions disappear on dividing by h (their probabilities are uniformly positive after omitting a fixed number of endpoint steps, and any remaining finite endpoint constraints have bounded log cost since forcing zero everywhere is legal). Therefore
    lim_(delta->0+) (E(1)-E(1-delta))/delta = -log_2 p_*.
This argument is an actual rare-defect expansion, rather than assuming a Bernoulli loss of one bit for every forced site.

## 3. The reflected phase makes the two boundary masses explicit

At theta=1- the central incoming letter is D, the outgoing one U. Beyond these two letters the past mirrors the future exactly: a_(-j-1)=a_j=floor((j+1)beta)-floor(j beta) for j>=1. If the normalized row vector before the central D is proportional to (a,b), the future column after central U is proportional to (b,a), because U^T=D and swapping coordinates exchanges the two. At the central bit the left row is (a+b,b) and right column is (a+b,a). Hence
    p_* = (a+b)^2 / ((a+b)^2+ab),
    E'(1-) = log_2(1+x(1-x)), x=a/(a+b).
In particular the limit costs at most log_2(5/4), strictly less than a free bit. The exact backwards product for j=90,...,1 starting from (1,1) gives
    a=476561433061413586, b=275225594844096463.
This approximates x within 4^-30. Since log_2(1+x(1-x)) is 2-Lipschitz, the same error radius as above verifies the stated derivative interval.

## 4. Integer replay

Here S=10^50. ln(a/b) uses the first 100 nonnegative terms of the atanh series for z=(a-b)/(a+b), with 0<=z<=1/2 in every use. The omitted tail is at most 2*(1/2)^201/(201*(1-1/4))<1/S, and the sum of floor errors is <100/S. The upper bound +201 is deliberately conservative. All cell lengths and multipliers are outward-rounded. Each sample's ceil calculation is checked from both rational bounds for beta.

```js
const S=10n**50n;
const ceil=(a,b)=>(a+b-1n)/b;
function ln(a,b){let p=a-b,q=a+b,pp=p,qq=q,lo=0n;for(let j=0;j<100;j++){lo+=2n*S*pp/(qq*BigInt(2*j+1));pp*=p*p;qq*=q*q}return [lo,lo+201n]}
let l2=ln(2n,1n),l3=ln(3n,1n),B=[S*l2[0]/l3[1],ceil(S*l2[1],l3[0])];
let q=90,ends=[[0n,0n],[S,S]];
for(let j=1n;j<=BigInt(q+1);j++){let a=j*B[0],b=j*B[1];if(a/S!==b/S)throw Error("ambiguous threshold");ends.push([a%S,b%S])}
ends.sort((a,b)=>a[0]<b[0]?-1:1);
let low=0n,high=0n;
for(let i=0;i<ends.length-1;i++){let wlo=ends[i+1][0]-ends[i][1],whi=ends[i+1][1]-ends[i][0];if(wlo<=0n)throw Error("bad gap");let u=(ends[i+1][0]+ends[i][1])/2n;let ss=0n,a=1n,b=1n,prev=0n;
for(let j=1n;j<=BigInt(q+1);j++){let lo=ceil(j*B[0]-u+S,S)-1n,hi=ceil(j*B[1]-u+S,S)-1n;if(lo!==hi)throw Error("ambiguous sample");let bit=lo-prev;prev=lo;if(bit!==0n&&bit!==1n)throw Error("not bit");ss=a+b;if(bit===0n)b+=a;else a+=b}
let lg=ln(a+b,ss),glo=S*lg[0]/l2[1],ghi=ceil(S*lg[1],l2[0]);low+=wlo*glo/S;high+=ceil(whi*ghi,S)}
let err=ceil(2n*S,4n**BigInt(Math.floor(q/3))); // 2>1/ln2
console.log({q,cells:ends.length-1,beta:B.map(String),integral:[String(low),String(high)],rate:[String(low-err),String(high+err)],scale:String(S),error:String(err)})

let a=1n,b=1n;
for(let j=BigInt(q);j>=1n;j--){
 let x=j*B[0]/S,y=j*B[1]/S,z=(j+1n)*B[0]/S,t=(j+1n)*B[1]/S;
 if(x!==y||z!==t)throw Error("floor");
 if(z-x===0n)b+=a;else a+=b;
}
let v=(a+b)**2n,w=a*b;
let r=ln(v+w,v),dlo=S*r[0]/l2[1],dhi=ceil(S*r[1],l2[0]);
console.log({a:String(a),b:String(b),slope:[String(dlo-err),String(dhi+err)]});

```

The 50-digit scaled output intervals (inclusive rational bounds) for E(1) and its derivative respectively are
    [64853088444030976497167555472400924055302634708682,
     64853088444030976844112250667762342937687532609965]
    [30108363338096437947798456808376149829033568729923,
     30108363338096438294743152003737568711418465008684].

Three archive lenses:
- [Two-sheet cover analogies](https://github.com/eliottcassidy2000/math/commit/4771aa3b3e226bd1428ed129e8570d6c44db4bc2) suggest measuring literal sheet probabilities; here the rare upper-sheet deletion costs about .301 bits, not a universal half bit.
- [Embedded maximality and ambient cut addresses](https://github.com/eliottcassidy2000/math/commit/eda11cca2f79a6cc710a9c7cd07813b6fcae973e) distinguish an intrinsic visible count from the external boundary defining its usable fiber. Here both incoming and outgoing transfers define the marked probability.
- [Parameter polynomial swap](https://github.com/eliottcassidy2000/math/commit/655bff06e76ad0fe8660a433d16af869f7c7d76e) is a separate algebraic parallel to exchanging the two ports before evaluation, not an irreducibility argument for Collatz.

Still open: bounding the actual maximum nonrepeating duration below the population exponent, since overlapping physical windows are not independent.
