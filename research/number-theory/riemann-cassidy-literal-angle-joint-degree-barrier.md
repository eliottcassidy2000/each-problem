# Literal Cassidy angle: joint algebraicity implies degree above 6×10^83

Supplement to [conversation passage 42](https://github.com/eliottcassidy2000/each-problem/commit/1f4a8b673baf538173e223ec61fdbb029af9b10f). This note keeps the exact A000568 triple-series convention; it does not replace it by a rational cosine. The earlier 50-place rational certificate suggested a quantitative Gelfond–Schneider obstruction; here the replay is sharpened to 170 places.

Let r_n be the bit in passage 42: for odd n≥5, the parity of the number of unordered distinct positive odd triples of sum n with pairwise gcd one, plus the indicator n≡3,5 mod8. Define
```
rho = 4 exp(-pi) Σ_{k odd≥3} r_(k+2) pi^k/k!
epsilon = 1-rho
x = arccos(rho)/(2pi)
T = rho/x
C = T/80
```
The exact arithmetic angle has **80.038863588841374743980074745658 < T < 80.038863588841374743980074745659**. The independently defined [rational calibration](https://github.com/eliottcassidy2000/each-problem/commit/4846b9e6056661cb5f64d2be6192b13a644edb18), with r=49846957/50000000, has T=80.03886951134354845115… and independently proves transcendence for that calibrated C. These are distinct constants. The literal C or C−1 has not yet individually been proved transcendental.

## Theorem

Either epsilon or T is transcendental, or Q(epsilon)=Q(T) is a real cyclotomic field of degree at least
```
614155848782074745815772427946470566728655273870587091455713229524825005978207789319
```
(in particular >6×10^83). The same conclusion holds replacing T by any nonzero rational multiple, such as C, or its rational translate.

Proof. If both epsilon and T are algebraic, x=rho/T is algebraic. Its exponential ζ=exp(2πix) is algebraic since ζ²−2rho ζ+1=0. By Gelfond–Schneider, if 2x were algebraic irrational, the value (−1)^(2x) using log(−1)=iπ would be transcendental. Therefore x=p/q is rational in lowest terms. Since 0<x<1/4, ζ is nonreal and primitive of order q. Thus Q(rho)=Q(ζ+ζ⁻¹) and [Q(rho):Q]=φ(q)/2. Also T=rho q/p, so Q(T)=Q(epsilon). The following certified interval forces q≥Q:
```
S=10^170
L=1245568833499783230712766376433711061667794334300850141425095222245233094837970931892398377978560032083368137824292432335731443241799971120626192568491913454949367076438
U=1245568833499783230712766376433711061667794334300850141425095222245233094837970931892398377978560032083368137824292432335731443241799971120626192568491913454949367076439
L/S < x < U/S

left Farey neighbor:
62744443465704251641781059939405774118970002493669493003852576246489352077764967296/5037412769024231626740963192743532770482689746179885795353650902725313002886501197703
right Farey neighbor:
102837814856937348421930580769026101608213073961104524711331367635433885616540567991/8256293196417333569212525802907161164666454727171251718358789421728345321245800481607

Q=13293705965441565195953488995650693935149144473351137513712440324453658324132301679310
```
Both interval endpoints lie strictly between the two neighboring fractions, whose cross-product determinant is 1. Every reduced rational between them has denominator at least the sum of the denominators (write its integer pair as a positive integral linear combination of the two unimodular column vectors). The mediant is itself inside the certified interval, so Q is the best denominator bound from this interval alone.

For any q, φ(q)^2≥q/2: the local factor φ(p^a)^2/p^a=p^(a−2)(p−1)^2 is ≥1 except p=2,a=1, where it is 1/2. If φ(q)≥Q then φ(q)/2≥Q/2 and we are done. Otherwise q<2Q². The primorial through 421 exceeds 2Q², so at most the number of primes through 419 can divide q. Since p/(p−1) decreases with p,
```
q/φ(q) ≤ product_{p≤419} p/(p−1).
```
Taking the ceiling of Q/(2 product) gives exactly the displayed bound. This imposes a huge *conditional algebraic degree* rather than inferring irrationality from rounded digits.

## Exact fixed-point replay

The certification uses outward rounded integers at scale B=10^180. For independent positive interval endpoints multiplication and division round outwards. Machin arctangent uses two alternating sums; positive exponential terms are propagated by recurrence. For the exponential after 230 and the odd-bit weighted sum after 199, the remaining positive tail is at most twice the last included upper term by the successive-term ratio bound. Cosine uses alternating bounds through exponent 180 (the omitted tail lies between minus the next term and zero, bounded by the preceding term). All arguments to cosine are within [0,π/2]. This code uses only standard JavaScript BigInt.
```js
const B=10n**180n, divup=(a,b)=>(a+b-1n)/b;
function atan(q,N){let lo=0n,hi=0n;for(let j=0;j<N;j++){let d=BigInt(2*j+1)*q**BigInt(2*j+1),l=B/d,u=divup(B,d);if(j%2){lo-=u;hi-=l}else{lo+=l;hi+=u}}let u=divup(B,BigInt(2*N+1)*q**BigInt(2*N+1));if(N%2)lo-=u;else hi+=u;return[lo,hi]}
let [a,b]=atan(5n,150),[c,d]=atan(239n,70),pi=[16n*a-4n*d,16n*b-4n*c];
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function bit(n){let s=(n%8===3||n%8===5)?1:0;for(let a=1;a<n;a+=2)for(let b=a+2;b<n;b+=2){let c=n-a-b;if(c<=b)break;if(gcd(a,b)===1&&gcd(a,c)===1&&gcd(b,c)===1)s^=1}return s}
let l=B,u=B,el=B,eu=B,pl=0n,pu=0n,ans=[];
for(let k=1;k<=230;k++){l=l*pi[0]/(B*BigInt(k));u=divup(u*pi[1],B*BigInt(k));el+=l;eu+=u;if(k>=3&&k<=199&&k%2){let v=bit(k+2);ans.push(v);if(v){pl+=l;pu+=u}}if(k===199)pu+=2n*u;}
eu+=2n*u;
let rho=[4n*pl*B/eu,divup(4n*pu*B,el)];
function cosBounds(x,D){let xl=2n*pi[0]*x/D,xu=divup(2n*pi[1]*x,D),l=B,u=B,L=B,U=B;for(let j=1;j<=90;j++){let denom=B*B*BigInt(2*j*(2*j-1));l=l*xl*xl/denom;u=divup(u*xu*xu,denom);if(j%2){L-=u;U-=l}else{L+=l;U+=u}}return[L-u,U]}
const D=10n**170n;let low=0n,high=D/4n;
while(high-low>1n){let x=(low+high)/2n;let [l,u]=cosBounds(x,D);if(l>rho[1])low=x;else if(u<rho[0])high=x;else throw Error("ambiguous")}
let A=0n,C=1n,BB=1n,DD=0n;
while(true){let p=A+C,q=BB+DD;if(p*D<=low*q){let k=(low*BB-A*D)/(C*D-low*DD);A+=k*C;BB+=k*DD}else if(p*D>=high*q){let k=(C*D-high*DD)/(high*BB-A*D);C+=k*A;DD+=k*BB}else break}
let Q=BB+DD;let P=1n,num=1n,den=1n;
for(let p=2;;p++){let prime=true;for(let j=2;j*j<=p;j++)if(p%j===0){prime=false;break}if(!prime)continue;let z=BigInt(p);if(P*z>=2n*Q*Q){console.log("first excluded prime",p);break}P*=z;num*=z;den*=z-1n;}
let bound=divup(Q*den,2n*num);
if(C*BB-A*DD!==1n||!(A*D<low*BB&&high*DD<C*D&&low*Q<(A+C)*D&&(A+C)*D<high*Q))throw Error("Farey");
const S=10n**30n;
console.log("bitstream",ans.join(""),"rho",rho.map(String));
console.log("x",String(low),String(high),"over",String(D));
console.log("T",String(rho[0]*D*S/(B*high)),String(divup(rho[1]*D*S,B*low)),"over",String(S));
console.log("denominator",String(Q),"degree",String(bound));
```

The [square-index sampling equivalence](https://github.com/eliottcassidy2000/each-problem/commit/a47568e453b63f7987acd8ea495ea2fd98bbafd6) reduces the needed number of physical Gaussian/Eisenstein/divisor samples to order X^(3/4), but does not prove cancellation in those counts. Neither the degree bound nor the sharper numeric angle implies Hardy's conjecture. The physical shell-correlation inequality remains the mathematically decisive step.
