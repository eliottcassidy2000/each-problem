# S106b transfer 571: exact Tribonacci real-to-integer rounding

Source: [S106b](https://github.com/eliottcassidy2000/math/commit/b938cad20f475cc3992903bb49f27e1d1fa82df6), actual source diff read. The archive compares ordinary integer Tribonacci weights with powers of the Tribonacci constant. They are not literally equal, and evaluating a finite field formula at an irrational base does not produce a finite geometry. There is nevertheless an exact quantitative bridge.

**Theorem.** Let tau be the real root >1 of p(x)=x^3-x^2-x-1, W_0=1,W_1=2,W_2=4 and W_i=W_(i-1)+W_(i-2)+W_(i-3). Define A=tau^3/p'(tau). For EVERY finite binary word d (even words not satisfying the greedy no-111 constraint),
```
-0.401 < sum_i d_i W_i - A sum_i d_i tau^i < 0.255.
```
Consequently its integer weight is exactly the nearest integer to the scaled real-base value, with a uniform rounding margin >=0.099. In particular for the unique greedy no-111 representation of every nonnegative integer, the real Tribonacci coordinate is a bounded-displacement embedding with explicit inverse on its image.

Proof. The generating function is (1+z+z^2)/(1-z-z^2-z^3). Its simple partial fractions give W_i=A tau^i+B sigma^i+conjugate(B sigma^i), with sigma=x+iy, x=(1-tau)/2, y=sqrt(1/tau-x^2), and |sigma|=1/sqrt(tau). The initial values give Re B=(1-A)/2, Im B=(2 Re B*x - (2-A*tau))/(2y). The rational brackets below directly imply |sigma|<0.74, |B|<0.15 (indeed |Re B|<0.069, |Im B|<0.125). Thus the tail absolute sum from i=16 onward is <(0.30)(0.74)^16/(1-0.74)<0.010. For the first 16 errors e_i=W_i-A tau^i, sum min(e_i,0)>-0.391 and sum max(e_i,0)<0.245, from the following exact rational certificate.

```js
const D=10n**15n,L=1839286755214161n,H=L+1n;
const p=x=>x**3n-x*x*D-x*D*D-D**3n;
const AD=10n**14n,AL=113745157228262n,AH=113745157228264n;
const dlow=3n*L*L-2n*H*D-D*D,dh=3n*H*H-2n*L*D-D*D;
if (!(p(L)<0n && p(H)>0n &&
      L**3n*AD>AL*dh*D && H**3n*AD<AH*dlow*D)) throw Error("root");
let low=0n,high=0n;const den=AD*D**15n;let w=[1n,2n,4n];
for(let i=3;i<16;i++)w.push(w[i-1]+w[i-2]+w[i-3]);
for(let j=0;j<16;j++){
 const lo=w[j]*den-AH*H**BigInt(j)*D**BigInt(15-j);
 const hi=w[j]*den-AL*L**BigInt(j)*D**BigInt(15-j);
 low+=lo<0n?lo:0n; high+=hi>0n?hi:0n;
}
if (!(low*1000n>-391n*den && high*1000n<245n*den &&
      3000n*74n**16n<26n*100n**16n)) throw Error("tail");
```
All comparisons true. The legal binary words of length k avoiding 111 have W_k choices (initial 1,2,4, recursion). Their integer weights biject [0,W_k) by induction using high-prefix classes 0,10,110, whose weight intervals are consecutive. Hence the greedy representation is unique. This independent proof keeps the real coordinate and integer label separate rather than claiming powers of tau are integer weights.

Applications: any finite 111 -> 1000 carry preserves both readings exactly, and any arbitrary binary word has an integer code recovered by rounding. If two legal padded words represent different integers their scaled real coordinates differ by at least 1-0.656=0.344, independently of word length. This is a precise discrete/continuous seam; it is not a proof of Chan–Pak, an identification of forbidden H values, or a claim about the arithmetic distribution of tournament Hamilton counts.
