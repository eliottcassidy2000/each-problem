# Shortest rational gauge between finite feedback laws is a divisor partition

The [finite-feedback norm fibers](https://github.com/eliottcassidy2000/math/blob/92d366b0ea7e524a0bfcf00e56fa9e6adc69194b/research/gilbreath-finite-feedback-norm-count-and-fibers.md) count the different shortest polynomial laws with the same norm. The [unit-gauge classification](https://github.com/eliottcassidy2000/each-problem/blob/bc30bba0a2815fbb9253fbaa0a51d0bc9e13b174/gilbreath/feedback-unit-gauge-and-hidden-norm-digit.md) distinguishes equivalence over the completed t-adic ring. This note prices a regular **rational** change of trace coordinates between two given shortest laws.

Write z=1+t, σ(z)=z^(-1), and F*(z)=z^deg(F)F(1/z) for a polynomial with nonzero constant. Let h₁,h₂ in F₂[z] have the same exact norm, be shortest in that fiber, and be units at z=1. Thus neither has a z factor, and both have the same degree. After cancelling their polynomial gcd, write h₂/h₁=P/P* with coprime P and P*. This reciprocal form follows directly from qσ(q)=1 in lowest terms. Put D=deg P. For rational v regular and nonzero at z=1, define its degree budget as max(deg numerator,deg denominator) in lowest terms.

**Theorem.** If D is odd, no such v satisfies h₂/h₁=v/σ(v). If D is even, the minimum budget is

    min over monic F dividing P of max(deg F, D−deg F).

There is no nonconstant *polynomial* gauge between distinct shortest laws, even when the rational gauge exists.

### Proof

Write v=z^k A/B with integer k and coprime z-free A,B. The valuation of v/σ(v) at zero is 2k+deg A−deg B. The ratio of shortest laws is z-free at zero, so k=(deg B−deg A)/2. When this is an integer, bringing back the power of z gives reduced rational degree exactly max(deg A,deg B).

The parity obstruction also has a local explanation. At z=1, σ is the identity mod t². Thus v/σ(v) has zero linear bit for every regular unit v. The linear bit of P/P* is D mod 2, since P(1+t) and P((1+t)^(-1)) agree mod t² and the reciprocal contributes z^D.

For even D write P=FG. The choice v=z^(D/2−deg F) F/G* has the required return and budget max(deg F,deg G). Conversely, every reciprocal irreducible pair in P/P* imposes a difference m between the exponents of v on that pair. For example, if the positive factor is f and its partner f*, the two exponents of v are (m+s,s). Clamp s into [−m,0]. This keeps the difference m and can only decrease both the numerator and denominator degrees on z-free factors. A pair not in P has equal exponents, which can both be set to zero. Self-reciprocal factors can also be discarded. After clamping, the chosen numerator factors form some F and the reciprocal denominator factors form G*, with FG=P. Both degrees are ≤ their original counterparts, so the displayed budget is a lower bound. The reconstructed z-shift is available because D is even.

Finally a polynomial v has nonnegative valuation at z=0 and nonpositive valuation at infinity. For a z-free return these valuations must agree. Hence its degree and valuation at zero are both zero, so v is constant.

### A tight finite example

Take h₁=z⁸+z³+1 and h₂=z⁸+z⁵+1. They are reciprocal with gcd one. The numerator P factors as (z³+z²+1)(z⁵+z⁴+z³+z²+1), both factors irreducible. Divisor degrees are 0,3,5,8. The lower bound D/2=4 is not attained: the optimum is **5**, for example with a degree-three numerator factor and the reciprocal of the degree-five denominator factor, then multiplying by z. A sole reciprocal degree-three switch instead has D=3 and no regular gauge.

I compared 612 ordered same-norm pairs of shortest rules through degree nine with all regular rational gauges of numerator and denominator degree at most nine. The optimum depends on the actual reciprocal factor degrees of the changed part, not the size of the norm fiber or the rank of its trace operator. Gauge degree is not physical edit cost and does not make any claim about the true prime carries.

```js
function check(){
 const degree=x=>31-Math.clz32(x);
 const parity=x=>{let p=0;while(x){x&=x-1;p^=1;}return p;};
 const rev=x=>{let y=0;for(;x;x>>=1)y=(y<<1)|(x&1);return y;};
 const mul=(a,b)=>{let y=0;for(;b;b>>=1,a<<=1)if(b&1)y^=a;return y;};
 const div=(a,b)=>{let q=0;while(a&&degree(a)>=degree(b)){let j=degree(a)-degree(b);q|=1<<j;a^=b<<j;}return [q,a];};
 const gcd=(a,b)=>{while(b)[a,b]=[b,div(a,b)[1]];return a;};
 const v=x=>degree(x&-x);
 const min=new Map();
 for(let a=1;a<1024;a++)if(parity(a))for(let b=1;b<1024;b++)if(parity(b)){
  if(v(a)-v(b)!==degree(b)-degree(a)||gcd(a,b)!==1)continue;
  const n=a>>v(a),d=b>>v(b),l=mul(n,rev(d)),r=mul(rev(n),d),g=gcd(l,r),key=div(l,g)[0];
  if(div(r,g)[0]!==rev(key))throw Error('target orientation');
  const c=Math.max(degree(a),degree(b));min.set(key,Math.min(min.get(key)??Infinity,c));
 }
 let pairs=0,examples=[];
 for(let n=0;n<=9;n++){
  const groups=new Map();for(let a=1<<n;a<2<<n;a++)if((a&1)&&parity(a)){const key=mul(a,rev(a)),L=groups.get(key)??[];L.push(a);groups.set(key,L);}
  for(const L of groups.values())for(const a of L)for(const b of L){
   const g=gcd(a,b),p=div(b,g)[0],D=degree(p);let want=Infinity;
   if(D%2===0){for(let f=1;f<=p;f++)if((f&1)&&div(p,f)[1]===0){const e=degree(f);want=Math.min(want,Math.max(e,D-e));}}
   const got=min.get(p)??Infinity;if(got!==want)throw Error(JSON.stringify({a,b,p,got,want}));pairs++;
   if(D===8&&want===5&&!examples.length)examples.push({a,b,p,D,want});
  }
 }
 return {pairs,gaugeClasses:min.size,examples};
}
console.log(check());
```
