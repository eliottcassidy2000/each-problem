# A certified factor-nine two-sheet entropy

2026-12-25. This sharpens [the disjoint-double norm fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798161525933579) for [the two-sheet physical population theorem](https://github.com/eliottcassidy2000/each-problem/commit/6d9d712bf880a421ccfb14d2f846d0d0c82ebaf1).

**Result.** 0.648530883 < E(1) < 0.648530886. The same upper endpoint bounds the exponent for distinct starts and hence for the duration of a nonrepeating excursion in [X,9X], with the prior theorem's o(1) in the exponent. This does not prove that a single orbit attains the population exponent.

Write beta=log_3(2), a_j=ceil((j+1)beta-u)-ceil(j beta-u). The sheet transfers are U=(1 1;0 1) at 0 and D=(1 0;1 1) at 1. In a normalized row write p for its first entry. The updates are U: p/(1+p), D: 1/(2-p), with mass factors 1+p and 2-p. In the induced dynamics on [0,1], single updates are 1-Lipschitz. Either mixed adjacent pair has derivative 1/(two-step mass factor)^2, at most 1/4 because both row sums of its matrix are at least 2. Each three consecutive symbols contain both symbols: their sum is either floor(3 beta) or ceil(3 beta), i.e. 1 or 2. Thus replacing the entire past before the most recent k factors by (1/2,1/2) changes the next log2 growth by at most 4^(-floor(k/3))/ln(2), uniformly in phase and initial row. This bound does not use a norm estimate on the total product.

Let g_k(u) be the log2 growth at symbol k after applying symbols 0,...,k-1 to (1/2,1/2). Its phase mean approximates the limiting growth of the unrestricted two-sheet system within the above error: from time k onward apply the uniform replacement estimate, then average the bounded piecewise constant g_k along the irrational rotation, uniformly in the starting phase. The all-flexible exponent is E(1): if the allowed upper-sheet arc is shrunk to rho < 1, set newly disallowed bits to zero. The singleton-neighbor property implies the resulting restricted sequence is legal and each restricted word has at most 2^M extensions, where M=(1-rho+o(1))h. Equivalently the flexible runs factor independently across singleton sites. Use uniform equidistribution and send rho to 1. Initial rows forced to either sheet cause no change to the exponent by the same replacement estimate.

For k=48 the integrand is constant between the 49 cuts {j beta}, 1 <= j <= 49. Replace beta by b/D with b=630929753571457437 and D=10^18. The 49 ceil tests change only on a union of intervals of total measure at most (1+...+49)/D, including across the circular seam. Since g_k is in [0,1], this bounds the absolute error. The rational certificate below uses the first 40 odd terms in log(a/c)=2 atanh((a-c)/(a+c)). On [1,3] the scaled remainder for scale 10^24 is less than 1, and termwise floors cost less than 40. Thus all inequalities are directed and the enclosure is not a floating-point output. The final integer bounds in units of 10^-12 are 648530883973 and 648530884908.

```js
const L=10n**24n, D=10n**18n, b=630929753571457437n, k=48;
function logBounds(a,c) {
  const u=a-c,v=a+c; let x=u,y=v,lo=0n;
  for(let j=0;j<40;j++){lo+=2n*L*x/(BigInt(2*j+1)*y);x*=u*u;y*=v*v}
  // tail <= (8/3) 2^(-81)/81 for 1 <= a/c <= 3
  return [lo,lo+41n];
}
const [a,A]=logBounds(2n,1n),[c,C]=logBounds(3n,1n);
if(!(b*C<D*a && D*A<(b+1n)*c))throw Error('beta bracket');
const cuts=[0n,D];for(let j=1;j<=k+1;j++)cuts.push(BigInt(j)*b%D);
cuts.sort((a,b)=>a<b?-1:a>b?1:0);
const ceil=(x,y)=>x<0n?x/y:(x+y-1n)/y;
let low=0n,high=0n;
for(let i=1;i<cuts.length;i++){
  const h=cuts[i]+cuts[i-1], w=cuts[i]-cuts[i-1];let x=1n,y=1n;
  for(let j=0;j<=k;j++){
    const s=ceil(2n*BigInt(j+1)*b-h,2n*D)-ceil(2n*BigInt(j)*b-h,2n*D);
    const X=s?x+y:x,Y=s?y:x+y;
    if(j===k){const [l,u]=logBounds(X+Y,x+y);low+=w*l;high+=w*u;}
    x=X;y=Y;
  }
}
const B=10n**12n;
const e=2n*B/4n**16n+1n; // 1/log(2)<2
const phase=(BigInt((k+1)*(k+2)/2)*B+D-1n)/D;
const lower=low*B/(D*A)-e-phase,upper=ceil(high*B,D*a)+e+phase;
if(!(648530883000n<lower && upper<648530886000n))throw Error('final bracket');
console.log([String(lower),String(upper)]);
```

Archive lenses: [Cayley/atanh coordinates](https://github.com/eliottcassidy2000/math/commit/87c9147fc8dbd4e6d70ca1796aa8c9d3ca9e8faa) supply the positive rational logarithm certificate; the [k-nacci Mersenne trace](https://github.com/eliottcassidy2000/math/commit/112f4611f5826e0e5b14c8f00f1243926e087426) is a fixed-matrix closed-word count, unlike the forced, noncommutative phase sequence here; the [quartic rooted stability estimate](https://github.com/eliottcassidy2000/math/commit/fff751e1102415aa82fbe95088f77a90bbc9b291) similarly makes a coarse observable useful by proving a quantitative bound on information that was discarded. Here the bound is pointwise in the initial row, not a mean over initial rows.
