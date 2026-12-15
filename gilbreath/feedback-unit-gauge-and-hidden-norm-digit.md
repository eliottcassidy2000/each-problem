# Two feedback gauges and the norm digit hidden at even duration

The [boundary-feedback matrix](https://github.com/eliottcassidy2000/math/blob/7ea8d49ba3e717c6a1b0a34e6bc887bec4dd32db/research/heraclitus_gilbreath_boundary_feedback_norm_and_rank_20261215.md) prices one fixed causal rule, and the [norm-nullity spectrum](https://github.com/eliottcassidy2000/abstract-structures/blob/cf2af77d381ad8480f239c452e5bd7a2df7af6a8/abstract-concepts/gilbreath-boundary-memory-norm-nullity-spectrum.md) counts those ranks across all rules. This note classifies the rules under **invertible scalar changes of trace coordinates**, a stronger relation than equality of ranks.

Work in R=F₂[[t]], z=1+t, σ(t)=t/z, u=t²/z. Write U_a C=z^(-a)σ(C), with a=L+1 for a suffix of width L. A unit feedback h gives the operator U_a+h. Replacing C by vX for a unit v and dividing the equation by σ(v) replaces h by h v/σ(v) and changes the marked right-hand side as well. These changes preserve the t-adic filtration, not ordinary Hamming charge.

## Formal classification

Two unit rules are equivalent exactly when they have the same norm N(h)=hσ(h) and the same coefficient of t. The norm image is all of 1+u²F₂[[u]], and for every norm both linear coefficients occur. In particular a norm-one rule is equivalent to exactly one of 1 or z. The distinction is invisible if only an unmarked Laurent gauge is allowed.

The invariants are necessary: a unit and its conjugate agree mod t². For sufficiency divide the two rules to get q of norm one. If q≠1, V=1+q is nonzero and V/σ(V)=q. Write V=t^j w with w a unit. Since t/σ(t)=z, this gives q=z^j w/σ(w). The coefficient of t in q equals j mod 2, and z²=z/σ(z) is already a unit gauge. The case q=1 is immediate. For the norm image, write any unit as A(u)+tB(u), with A(0)=1. Its norm A²+u B(A+B) has constant one and no u term. For any proposed norm P=1 mod u², choose A=1 and solve B+B²=(P−1)/u in uF₂[[u]]. If D=(P−1)/u, then B=Σ_(j≥0) D^(2^j) solves this, and is the unique such B with zero constant term. Multiplying by z keeps the norm and toggles the linear term.

Thus every formal norm has an explicit representative 1+tB, and a second representative z(1+tB). For exact norm one, the only polynomial feedback rules are z^k with k≥0: if a polynomial in z has norm one, it is a unit of F₂[z,z^(-1)], whose units are exactly the powers of z. General nontrivial finite norms have the separate [reciprocal-factor obstruction](https://github.com/eliottcassidy2000/each-problem/blob/2e5892a49a72fd7532e4b756b7077a100b765459/gilbreath/finite-memory-feedback-norm-reciprocal-factor-test.md).

## Finite classification and the hidden digit

At duration T≥2, put n=floor(T/2). The unit-gauge classes of T-bit rules are classified by the linear bit and by the norm **through u^n inclusive**, evaluated on any formal lift. For even T the u^n coefficient has t-order T, outside the ordinary T-bit jet, but it is *still forced* by that jet of h. For odd T the ordinary norm already sees it.

Indeed, substituting h=A+tB, the u^j norm coefficient for j≥2 is B_(j−1) plus an expression using only lower B coefficients and A coefficients through index j−1. In A² only A_(j/2) could enter for j even. The latest required t-order is 2j−1, within T−1 for j≤n. Once the T-bit h data are fixed, any chosen extension of the pinned norm digits is achieved: pick compatible remaining A coefficients and then solve successively for B_(j−1), j>n. At odd T the extra observed A_n is already fixed and poses no restriction. Two matching jets can therefore be extended to formal rules with the exact same norm and linear bit, then changed into one another by an integral unit gauge. Necessity follows by lifting the gauge itself. Every class occurs by the formal norm construction.

There are 2^n classes, each with 2^(T−1−n) rules. At even T≥4, **half of the rules whose norm is one in the ordinary T-bit ring have no norm-one lift**: their missing u^n coefficient is one. For example at T=8 the zero-memory equality rule h=1 and h=1+t⁷ have the same eight-bit norm (one) and the same linear bit, but their full norm jets differ by u⁴. They are not gauge equivalent, and at odd suffix width one leaves 32 trace candidates for a feasible suffix while the other leaves 16. This is not a loss of precision in the feedback bits; it is a loss from truncating the norm too early.

## Replay and scope

The replay checks 4,094 finite rules through duration 12, including all gauge orbits, the independence from an unobserved lift bit, and the obstruction at even duration. The construction is a finite-to-formal lifting criterion for a binary local model. It does not manufacture the required actual prime carries or a compatible arithmetic frame at different primes. The [ramified comparison card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md) records why an integral comparison can retain information lost by a reduced scalar read; the gauge here is an explicit one-variable example.

```js
function gaugeTest(){
 let checked=0,orbitPairs=0;
 for(let T=2;T<=12;T++){
  const F=1<<T,m=F-1,M=(F<<1)-1,n=T>>1;
  const mul=(a,b,mask=m)=>{let r=0;for(let j=0;j<=T;j++)if(b>>j&1)r^=a<<j;return r&mask;};
  const sub=(a,x,mask=m)=>{let r=0,p=1;while(a){if(a&1)r^=p;p=mul(p,x,mask);a>>=1;}return r;};
  const inv=(a,mask=m)=>{let p=1,r=0;for(let j=0;j<=T;j++){r^=p;p=mul(p,a^1,mask);}return r;};
  const key=a=>[mul(a,sub(a,M^1,M),M),(a>>1)&1].join('/');
  const cob=new Set(),by=new Map();
  for(let a=1;a<F;a+=2){const h=mul(sub(a,m^1),inv(a));cob.add(h);const k=key(a),L=by.get(k)??[];L.push(a);by.set(k,L);checked++;
   if(key(a)!==key(a^F))throw Error('extra norm bit depends on lift');
  }
  if(by.size!==1<<n||cob.size!==1<<(T-1-n))throw Error('orbit counts');
  for(const L of by.values()){const base=L[0],same=new Set(L);for(const c of cob){if(!same.has(mul(base,c)))throw Error('orbit');orbitPairs++;}
   if(L.length!==cob.size)throw Error('orbit size');}
  if(T>=4&&T%2===0){let a=1|(1<<(T-1));if(key(a)===key(1)||mul(a,sub(a,m^1))!==1)throw Error('lost norm digit');}
 }
 return {checked,orbitPairs};
}
console.log(gaugeTest());
```
