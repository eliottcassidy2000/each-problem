# Transfer 3188 — exact pair floor, not independence
Source Klein S115 d3fce53f96b747e4e0c65ac91c5ed0c54b8b29a7 (far-count dispatch). The >=7 branch needs actual overlap not a union-bound slogan. The following is an unconditional arithmetic input, not the unrestricted conjecture.

Write D_a={t mod 1: ||at||<1/14}. For positive distinct integers a,b let g=gcd(a,b), u=a/g,v=b/g. Set B_2(x)=x²−x+1/6 on [0,1), extended periodically. Then
P(u,v)=|D_a∩D_b|=1/49+[B_2({(u−v)/14})−B_2({(u+v)/14})]/(uv).
Proof: the mean Fourier coefficient of the interval indicator is 1/7 and its kth coefficient is sin(πk/7)/(πk). The surviving nonzero frequencies have indices vk and −uk. Use 2 sin A sin B=cos(A−B)−cos(A+B) and the absolutely convergent Bernoulli Fourier series. Hence P≥1/49−1/(4uv), and **P≥1/91**, equality only for unordered reduced pair {1,13}. Indeed for uv≥27, 1/49−1/108>1/91; for uv≤26 the coprime pairs are checked by the integer rule below. The exact list has 36 rows. Independence P=1/49 iff 7 divides u or v, because B2(x)=B2(y) iff x=y or x=1−y.

Replay (integer):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let ties=[];
for(let u=1;u<=26;u++)for(let v=u+1;u*v<=26;v++)if(gcd(u,v)===1){
 let x=((u-v)%14+14)%14,y=(u+v)%14;
 let N=4*u*v+x*x-14*x-y*y+14*y;
 if(91*N<196*u*v)throw Error("floor");
 if(91*N===196*u*v)ties.push([u,v]);
}
console.log(ties); // [[1,13]]
```
On any physical interval I of length L, the overlap is at least floor(gL) P/g≥LP−P/g (whole periods). This is a usable marked fee. A single danger event has measure at most L/7+6/(49a), by bounding the fractional period arc by min(1/7, {aL}). Hence the actual Hunter ledger has exact explicit pair input. It is false that an arbitrary commensurate pair has overlap 1/49 (only the particular independent commensurations do). The worst pair 1,13 has overlap 1/91, not zero. No claim that these fees suffice for every compressed interval.
