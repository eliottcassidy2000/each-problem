# S85 transfer: consecutive-comb theorem and exact sparse additive saturation

Source: [opus S85 actual diff](https://github.com/eliottcassidy2000/math/commit/30014ef3b3c9da7cc0554865bf6429d3c2125d7e), exact-M script and HYP-4142. The nine consecutive-comb checks are sound evidence; the stronger phrase "saturated exactly by full consecutive combs" is false, even among primitive sparse sets. This transfer gives all-order proofs and a classification in the additive three-speed lane.

## Full consecutive comb: exact value and optimal times

For any positive integers a<=b, M([a,b])=a/(a+b), trivially attainable at t=1/(a+b). When a=b this is 1/2, attained whenever at is a half-integer.

First suppose b>a and b<2a-1. If a margin h exceeds a/(a+b), then h>1/4. Reflect t to [0,1/2]. A wrap between consecutive fractional parts in [h,1-h] would require t>=2h>1/2, impossible. Therefore all fractional parts increase by t, so at>=h and (b-a)t<=1-2h. Combining gives h<=a/(a+b), contradiction. This argument also determines the equality time in this range (a>1): t=1/(a+b) on [0,1/2].

Now b>=2a-1. In any Farey cell of order b with neighboring reduced fractions A/q<B/s, we have qs(B/s-A/q)=1 and q+s>b. For t in the cell, if both q,s>=a, then the two speed distances are bounded by q(t-A/q) and s(B/s-t); the maximum of their minimum is 1/(q+s)<=1/(b+1)<=a/(a+b). For a>1 the final inequality is strict.

If q<a (the s<a case reflects), let m=ceil(a/q). Then mq lies in [a,b] (mq<=a+q-1<=2a-2). Also s>=a, because q+s>b>=2a-1. The two selected speeds mq,s have distances bounded by mq(t-A/q), s(B/s-t). These lines meet at value m/(mq+s). And
  a(mq+s)-m(a+b) >= (a-m)b+a(m-1)(q-1) >=0,
using s>=b+1-q and m<=a. This proves the upper bound. With a>1 the inequality is strict for q>=2; q=1 means the cell by 0 or1 and s=b. Equality there forces t=1/(a+b) or its reflection. The endpoints of Farey cells are harmless: either denominator or a multiple in [a,b] gives zero clearance. For a=1, equality occurs exactly at mediants with q+s=b+1, namely reduced a'/(b+1); the circle pigeonhole gives the same maximum.

Thus for every a>1 and b>a the only optimal times modulo1 are the midpoint-witness pair ±1/(a+b), despite variable high-order Farey structure. This strengthens the nine archived checks and removes any sample extrapolation.

## Sparse saturation is infinite, with a complete additive-triple formula

For coprime positive A<B, let V={A,B,A+B}. The exact value is
  M(V)=1/3 - min( { (B-A)/3 }/(B+2A), (ceil((B-A)/3)-(B-A)/3)/(A+2B) ).
Here the fractional part is zero for integers, so if 3|(B-A) the value is exactly 1/3.

Proof: write x={At}, y={Bt}. The three phases are safe at threshold h iff (possibly after reflection) x,y>=h, x+y<=1-h. This is exactly the lower triangular chamber T_h; the upper chamber is its reflection. Necessarily h<=1/3. Because gcd(A,B)=1, the accessibility condition for x,y is precisely Bx-Ay in Z: necessity follows by subtracting floors; sufficiency solve B n1-A n2=- (Bx-Ay) by Bezout and put t=(x+n1)/A. Over T_h the linear functional Bx-Ay takes the closed interval [(B+2A)h-A, B-(A+2B)h]. Write h=1/3-delta; the center at delta=0 is (B-A)/3, with left and right extensions (B+2A)delta and (A+2B)delta. The first integer hit gives exactly the displayed value. No phase independence or numerical guess.

For noncoprime A,B reduce by gcd before applying the formula; scaling preserves M.

Classify saturation of the midrange lower bound A/(2A+B) in this additive lane: write d=B-A in normalized (coprime) speeds. Its deficit from 1/3 is d/[3(B+2A)], whereas the actual deficit is at most {d/3}/(B+2A). If d>=3 the latter is strictly smaller; if d=2 the right extension gives smaller deficit; if d=1 the left extension attains precisely the bound. Thus among distinct positive additive triples the midrange equality holds iff normalized B=A+1. In particular every primitive sparse triple {A,A+1,2A+1} has M=A/(3A+1). For A>=2 it is not a full consecutive comb. Any superset of this triple with the same min/max also saturates: midrange lower bound and monotonicity squeeze it. Separately the two-speed endpoints {a,2a} already force M=1/3, so every subset of [a,2a] containing endpoints saturates; including a+1 makes it primitive for a>=2. This is a genuine high-multiplicity equality family, not a counterexample to the unrelated thirteen-speed AP extremizer conjecture at 1/14.

## Exact arithmetic replay

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function maxM(v){let best=[0,1,0,1],ds=new Set();for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++)ds.add(v[i]+v[j]);for(let d of ds)for(let k=1;2*k<=d;k++){let z=d;for(let w of v){let r=w*k%d;z=Math.min(z,r,d-r)}if(z*best[1]>best[0]*d)best=[z,d,k,d]}return best}
let triples=0;
for(let A=1;A<=50;A++)for(let B=A+1;B<=100;B++){
 let g=gcd(A,B),a=A/g,b=B/g,d=b-a,r=d%3;
 let left=[r,3*(b+2*a)],right=[(3-r)%3,3*(a+2*b)];
 let f=left[0]*right[1]<=right[0]*left[1]?left:right;
 let m=[f[1]-3*f[0],3*f[1]],z=maxM([A,B,A+B]);
 if(m[0]*z[1]!==m[1]*z[0])throw Error([A,B,z,m]);
 if((z[0]*(2*A+B)===A*z[1])!==(d===1))throw Error('saturation');triples++;
}
console.log('additive triples',triples);
let combs=0;
for(let a=1;a<=30;a++)for(let len=1;len<=50;len++){
 let b=a+len-1,z=maxM(Array.from({length:len},(_,i)=>a+i));
 if(z[0]*(a+b)!==a*z[1])throw Error([a,b,z]);combs++;
}
console.log('combs',combs);
```

The comb and triple formulas are analytical proofs, finite replay supplemental. Opposite-slope candidate denominator u+v including u=v suffices (previous transfer). No Lean replay. The old general killer-offset claim Q=w+1 still requires case restrictions; an observed extremal denominator does not prove equality for every w.

Three archive lenses: [Farey cell recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [signed three-strand seam](https://github.com/eliottcassidy2000/math/commit/715d7d8b3adf879082bb2bef5df7c45f0ae52ffa), [width-limited support](https://github.com/eliottcassidy2000/math/commit/9c93cb9d9d98ea82ed81d537748ae4d8bc1b75c). The peer [two-branch circle/norm law](https://github.com/eliottcassidy2000/each-problem/commit/c6cd1b87cc4c8954f199808534d9cd0941f7d9bb) similarly must retain the marked branches rather than just scalar norm; here the primitive relation triangle gives the exact accessible interval. Ramanujan's new spare-tick Farey parents are the discrete counterpart of the full-comb proof.
