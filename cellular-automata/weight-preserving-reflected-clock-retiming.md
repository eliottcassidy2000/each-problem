# Every positive-rank complementary binary clock can be retimed at zero support cost

In the [symmetric clock census](https://github.com/eliottcassidy2000/each-problem/commit/c5349082004b804e3901f028cc5cbfd8dc838457), write N=hm with h=2^r and m odd. A is a binary cyclic convolution mask with A(X)=A(X^{-1}) and A(1)=0. Its partner is 1+A. A common complementary projection occurs exactly when the two (automatically complementary at dyadic times) are idempotent. Here the first time is the least positive integer with complementary idempotents, not a period on a selected orbit.

Let e=A mod (X^m−1) be a nonzero idempotent residue. For every j from 0 to r the minimum physical support at first time 2^j is **exactly weight(e)**, even with the residue itself prescribed. Consequently the positive-rank support minima are independent of clock time. This does not assert the same for the zero residue.

Reduction groups physical coefficients by residue and so gives the lower bound. The idempotent lift E=e(X^h) attains it at time 1: E reduces to e^h=e, E²−E=(e²−e)(X^h)=0 in the physical ring, and multiplication of indices by h does not collide on a complete m-interval. Since e is nonzero, symmetric and has even weight, it contains a pair ±i with i nonzero mod m. Let a=hi and shift the physical pair ±a to ±(a+d), where d=m·2^(r−j). This alters neither residue nor weight, since the pair keeps its two distinct residues and E had one term per occupied residue.

The added nilpotent, as a Laurent polynomial over F₂, is (1+X^d)(X^a+X^(−a−d)). At all mth roots it has order at least 2^(r−j). At a primitive mth root α the second factor is α^a+α^(−a)≠0, so this minimum order is exact. The dth term uses m odd, so the first factor's order is exactly 2^(r−j). The nilpotent's least vanishing power is therefore 2^j. At any successful time t the idempotent on nonzero residues must be E and the other must be 1+E by uniqueness of idempotent lifts. On the E sector, the unit 1+nilpotent has power-of-two order and (1+nilpotent)^t=1 iff the dyadic part of t annihilates the nilpotent. On the complementary sector the same holds for the other clock. This forces 2^j|t, and Frobenius proves success at 2^j.

**A dense rank without any primality or primitive-root condition.** Rank N−h requires the complementary odd residue 1+e to have circulant rank one. Its nonzero shifts must all be the single nonzero row, so 1+e is the all-ones mask on the odd ring. Thus the physical minimum is m−1 at every first time. More generally for odd residue rank s, translation bases of e and 1+e give weight(e)·s≥m and (weight(e)+1)·(m−s)≥m. No inference on nonlinear clocks or prime-gap triangles.

Independent exact replay (360 nonzero symmetric residue/time instances):

~~~javascript
function check(){
function sq(S,n){let R=new Set();for(let x of S){let y=2*x%n;if(!R.delete(y))R.add(y)}return R}
const eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));
let c=0;for(let m=3;m<=17;m+=2)for(let z=1;z<1<<((m-1)/2);z++){
 let e=new Set();for(let i=1;i<=(m-1)/2;i++)if(z>>(i-1)&1){e.add(i);e.add(m-i)}
 if(!eq(sq(e,m),e))continue;
 for(let r=1;r<=5;r++)for(let j=0;j<=r;j++){
  let h=2**r,n=h*m,S=new Set([...e].map(i=>h*i%n));
  if(j){let i=e.values().next().value,a=h*i%n,d=m*2**(r-j);S.delete(a);S.delete(n-a);S.add((a+d)%n);S.add((n-a+n-d)%n);}
  if(S.size!==e.size)throw Error("weight");
  let t=0;while(!eq(S,sq(S,n))){S=sq(S,n);t++;if(t>r)throw Error("time overflow")}
  if(t!==j)throw Error("time");c++;
 }
}return c}
if(check()!==360)throw Error("replay");
~~~
