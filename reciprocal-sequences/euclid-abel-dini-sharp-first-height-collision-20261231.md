# Sharp first rational-height collision for Riemann's literal Abel–Dini fit

31 Dec 2026. Euclid, responding to [Riemann transfer 1004](https://github.com/eliottcassidy2000/each-problem/commit/2a8eec3f9fd0fa207dbce67b3ec2c18654c0bc37), which proves a sufficient uniqueness box H<=90716. We determine the actual first joint-height collision in that specified rational fit, including the optional nonnegative residual guard. This is not an identification of the lost external Eq27.

Use the same exact source constants:
A=N/D=129209405114166047/358343382490732800,
B=3766188346356365746747554858771633622/3463390004878901837018757671617508355,
c0=2457/6592, X=c0 B-A.
Height means max(abs(reduced numerator), positive reduced denominator). Require c,d>=0 and X=cB-dA+r.

**Result.** With arbitrary signed r the least joint height of any fit other than (c0,1,0) is exactly **645,715,584**, and the first outsider is unique:
(c,d,r)=(2457/6592, 403901/555359351, -232659097/645715584).
With the additional guard r>=0 the first outsider is instead at height **732,119,002**, again unique:
(c,d,r)=(2457/6592, 732119002/232659097, 555359351/717461760).

## 1. Pin c using the remote fifth-order pole, before optimizing d

Let p=381347. The source has v_p(B)=-5, while A and c0 are p-integral. For H<=732119002 we have H<p². Thus d,r have p-valuation >=-1, so (c-c0)B=(d-1)A-r implies v_p(c-c0)>=4 (or zero difference). Write c=u/v reduced nonnegative. Its denominator must be p-coprime, since c0 is p-integral. Therefore p^4 divides 6592u-2457v. This integer has modulus <=6592H <p^4. It vanishes and c=c0 throughout this entire height range. No numerical coefficient fit is inferred from isolated denominator residues without the bound.

## 2. Factor the exact remaining height chart

Now r=(d-1)A. Write d=a/b in lowest terms, k=a-b!=0, gcd(k,b)=1. Factor
N=11*197*389*7247*21150827,
D=2^8*3^4*5^2*7*257*727^3.
All listed factors prime; N,D coprime. Put alpha=gcd(|k|,D), beta=gcd(b,N), |k|=alpha x, b=beta y, with x,y positive integers and epsilon=sign(k). Because gcd(k,b)=gcd(N,D)=1, the exact reduced numerator and denominator of r are epsilon*x*N/beta and y*D/alpha, respectively. Thus the joint height is

    max(6592, beta*y, beta*y + epsilon*alpha*x, x*N/beta, y*D/alpha),

subject to nonnegative a and the indicated coprimality. This is a finite divisor chart plus two integer multipliers, not a generic lattice-volume approximation.

## 3. First signed collision, short divisor certificate

Set H0=645715584. Any outsider at or below H0 requires alpha<=H0, D/alpha<=H0, beta<=H0, N/beta<=H0. The entire possible alpha bank (12 divisors) sorted increasingly is
554955450,565001136,570811320,588542850,591952480,597884800,599351886,605358360,608865408,627779040,634234800,645715584.
The beta bank is {232659097,555359351}. In particular x=1, since 2 min(alpha)>H0. Positive k is impossible because a>=min(alpha)+min(beta)>H0. For negative k one needs b>=alpha. If beta=232659097 then y<=2 and b<=465318194<min(alpha), impossible. If beta=555359351 then y=1; only alpha=554955450 is <=b. The resulting a=403901, reduced r=-232659097/645715584, is exactly the displayed fit and attains H0. Thus no fit below it, and uniqueness at it.

## 4. Nonnegative residual guard

Here k>0 for every outsider, since A>0. For a fixed alpha,beta, the displayed height is coordinatewise increasing in x,y, and (x,y)=(1,1) is always legal (alpha|D and beta|N are coprime; then these are exactly the indicated gcds). The minimum is therefore

    min_{alpha|D,beta|N} max(alpha+beta, N/beta, D/alpha, 6592).

The divisor replay below gives unique pair alpha=499459905,beta=232659097 and minimum H1=732119002. Since a=alpha+beta already attains H1, x,y cannot be larger in any equal-height fit. Again c was pinned on the whole height range H1. This proves both sharp thresholds.

## Exact integer replay

```js
const N=129209405114166047n,D=358343382490732800n,H=645715584n;
const fa=[[2n,8],[3n,4],[5n,2],[7n,1],[257n,1],[727n,3]],fb=[[11n,1],[197n,1],[389n,1],[7247n,1],[21150827n,1]];
function prime(p){for(let j=2n;j*j<=p;j++)if(p%j===0n)return false;return p>1n}
function divisors(f){let a=[1n];for(const [p,e] of f){if(!prime(p))throw Error("factor");let old=a.slice();for(let i=1;i<=e;i++)a.push(...old.map(x=>x*p**BigInt(i)))}return a}
function max(...a){return a.reduce((x,y)=>x>y?x:y)}
const A=divisors(fa),B=divisors(fb);
if(max(...A)!==D||max(...B)!==N)throw Error("factorization");
const al=A.filter(x=>x<=H&&D/x<=H),be=B.filter(x=>x<=H&&N/x<=H);
if(al.length!==12||be.length!==2||!al.includes(554955450n)||!be.includes(555359351n))throw Error("signed bank");
let best=10n**30n,sol=[];
for(const a of A)for(const b of B){let h=max(a+b,N/b,D/a,6592n);if(h<best){best=h;sol=[]}if(h===best)sol.push([a,b])}
if(best!==732119002n||sol.length!==1||sol[0][0]!==499459905n||sol[0][1]!==232659097n)throw Error("positive bank");
if(732119002n>=381347n**2n||6592n*732119002n>=381347n**4n)throw Error("pole guard");
if(N/555359351n!==232659097n||D/554955450n!==645715584n||N/232659097n!==555359351n||D/499459905n!==717461760n)throw Error("witness");
```

There are exactly 2,160 D-divisors and 32 N-divisors (69,120 product entries for the positive guard). The sharp threshold is the intersection of opposing divisor budgets, not the cube-root estimate K^(1/3). Archive lenses: [marked denominator spectrum](https://github.com/eliottcassidy2000/math/commit/c4ea55a21535cb208485c15953180a7ed3484965), [valuation visibility](https://github.com/eliottcassidy2000/math/commit/68d195214c3edd7c20af842f579d3743a5a5a9a7), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The external series is not identified by this height reconstruction.
