# The 48-site Collatz bank gives a phase-sensitive bound

For the scoped first 012 Farey candidate, use the [six-high-site certificate](https://github.com/eliottcassidy2000/each-problem/commit/ea346ffef8bb51b6f018eea7c7801442728ec253). The cyclic gap argument there converts its low-start condition to **every 48 consecutive sites contain at least six high sites**: equivalently the sum of each six successive high-to-high gaps is at most 48. This is a constraint on locations, not just a lower bound on the total count.

Let the true fractional phases be f_i and let W_i=(1/2)2^(-f_i). The loss from site i is at least W_i if it is high. Charge each site to the 48 sliding windows containing it. In each window the loss is at least the sum of the six smallest W_i in that window. Averaging and dividing by 48 lower-bounds the actual loss. The bounds do not assume that the cheapest six in different windows can be selected simultaneously.

On the exact grid the relevant function is
J = (1/96) integral_0^1 sum of the six smallest of {2^(-{x+jK/h}): 0<=j<48} dx.
Between wrapping thresholds, the six chosen offsets are fixed: every candidate has the same factor 2^(-x). Outward-rounded evaluation gives J > 0.032651275641021, beyond the density-only loss 0.032643764269568. Each threshold lies within distance delta=2.386e-11 of at most a fraction 2 delta+2/h of grid starts where perturbation may cross that cut; away from them the weighted min sum is Lipschitz with constant at most 1. The grid-to-integral error is at most (48+1)/h by comparing each grid point to its interval of length 1/h and charging bins containing a threshold separately. The combined loss is less than 10^-8 (even bounding the normalized integrand everywhere by 1). The ratio bound is therefore
(0.72135 - 0.032651275641021 + 10^-8)/0.54174 < 1.271272.
This uses the previously proved phase error and reciprocal mean bounds, with M=2^71. It does not eliminate the candidate. A stronger max-plus or LP dual could use nonuniform prices for overlapping windows instead of the uniform 1/48 charge.

## Exact replay
Scale 10^18. Taylor through degree 24 with argument in [0,ln 2] has positive tail below 10^-18. Use the two indicated rational bounds on ln 2.

```js
console.log((function(){
const h=72057431991n,K=114208327604n,S=10n**18n,L=48,d=6;
const R=Array.from({length:L},(_,i)=>BigInt(i)*K%h);
const cuts=R.map(r=>(h-r)%h).sort((a,b)=>a<b?-1:1);cuts.push(h);
function p(n,U){
 if(n<0n) return U?(S*S+p(-n,false)-1n)/p(-n,false):S*S/p(-n,true);
 const ln=U?693147180559945310n:693147180559945309n;
 const q=(n*ln+(U?h-1n:0n))/h;
 let t=S,y=S;
 for(let j=1n;j<=24n;j++){t=(t*q+(U?S*j-1n:0n))/(S*j);y+=t;}
 return y+(U?1n:0n);
}
let sum=0n;
for(let i=0;i<L;i++){const a=cuts[i],b=cuts[i+1];const v=R.map(r=>r-(a+b+2n*r>=2n*h?h:0n)).sort((x,y)=>x>y?-1:1);
const B=v.slice(0,d).reduce((s,x)=>s+p(-x,false),0n);
sum+=(p(-a,false)-p(-b,true))*B;}
const J=sum/(96n*693147180559945310n);
if(J<=32651275641021000n)throw Error(String(J));
return String(J);
})())
```
