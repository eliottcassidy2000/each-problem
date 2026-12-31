# Transfer 1977 (S574): exact endpoint-owner alignment and a sharp two-large-owner collar

Source [S574 cover-to-congruence translator](https://github.com/eliottcassidy2000/math/commit/6c70fd910a38310ae8dcfa5b0a7e5a1d633baa0b) and [THM-398 update](https://github.com/eliottcassidy2000/math/blob/6c70fd910a38310ae8dcfa5b0a7e5a1d633baa0b/01-canon/theorems/THM-398-lrc-reduction-to-Cprime-and-dominance-dodge.md). The old translator used strict endpoint inequalities although failure of a *strict* witness requires the closed bad bank. Correcting this gives the same small-owner rigidity but permits exact finite alignment counts, not just necessary congruences. We obtain a sharp endpoint-level threshold for two large binding owners.

## Exact translator

Let θ=1/n, n≥5. Suppose a component of the strictly core-safe set has left endpoint A/(nu) and right endpoint B/(nv), with positive owner speeds u,v, A≡1 mod n, B≡−1 mod n (the adjacent danger-interval boundaries), and Δ=uB−vA>0. For a multiple tail nw, containment of that open interval by the closed bad bank is equivalent to its closure sitting inside one tail tooth centered at j/(nw). Equivalently the integers
```
e_L=wA−ju, e_R=wB−jv
```
satisfy |e_L|≤floor(u/n), |e_R|≤floor(v/n). Conversely these inequalities with w≥1 integer and j integer give containment. Thus one may instead enumerate the **bounded error rectangle** and reconstruct
```
w=(u e_R−v e_L)/Δ,   j=(wA−e_L)/u,
```
accepting precisely positive integer w and integer j. Unlike the length cutoff this is a finite bank whose size is controlled by owner ratios u/n,v/n, not by the height w. Its exactness is immediate from the invertible two-by-two linear system. A strict witness requires testing closed inequalities; replace ≤ by strict only if testing coverage by the open danger arcs.

In particular if both owners are <n, both errors must vanish, impossible for positive w as Δ>0. This recovers the archived Lemma C.

### Mixed owner closed formula

If u<n, put g=gcd(A,u). Since e_L=0, w=h u/g, j=h A/g, h a positive integer, and e_R=hΔ/g. Thus the complete set of covered-tail multipliers is precisely
```
w=h u/g,  1≤h≤floor(floor(v/n)g/Δ).
```
This is necessary and sufficient, valid for arbitrarily large v and all heights. In particular if Δ>g floor(v/n), the interval works for every multiple tail even with an arbitrarily large second owner. The right-small case follows by reversing time and exchanging endpoint roles.

## Theorem: two large owners in collar n/8 never align

Assume both u=n+a,v=n+b, 1≤a,b≤c≤n/8. Then the errors are restricted to {-1,0,1}, and Δ≡−(a+b) mod n, hence Δ≥n−a−b≥n−2c. The reconstructed w obeys
 w≤(u+v)/Δ≤2(n+c)/(n−2c)≤3.
Reducing wΔ=u e_R−v e_L modulo n gives
 a(w+e_R)+b(w−e_L)≡0 mod n.
The sum is nonnegative. It can be zero only if w=1,e_R=−1,e_L=1; that would make the reconstruction numerator negative, contradiction. It is at most (w+1)(a+b)≤8c≤n. Thus it must equal n, forcing equality throughout: w=3,a=b=c=n/8,e_R=1,e_L=−1. Then u=v, but Δ=u(B−A)≥u(n−2) as B−A is positive and congruent to −2 mod n. This cannot equal (u+v)/3. Thus there is no alignment. Every physical safe interval with two large binding owners in this collar (or two small owners) is a universal all-height strict witness against a multiple nw. Mixed owners have the exact separate criterion above.

### Sharp endpoint obstruction at c=n/8+1

For every n=8h with h≥2 even, take u=9h−1, v=9h+1; they are both large and in the collar c=h+1. Since gcd(u,6h)=1, choose 1≤t<6h with tu≡1 mod6h and set j=4t,w=3. Then ju≡4 mod3n and jv≡−4 mod3n because u+v=18h. Let
```
A=(ju−1)/3, B=(jv+1)/3.
```
They satisfy A≡1,B≡−1 mod n, Δ=(u+v)/3=6h>0. The integer errors are e_L=−1,e_R=1, strictly inside the permitted owner radii u/n,v/n>1. Thus the full interval is even inside an *open* bad tooth of the tail 3n.

It is a genuine two-owner safe component: as time increases from the left endpoint, u starts at phase A/n≡θ; at the right, its phase changes by Δ/(nv)=6h/(8hv)<1−2θ. Likewise v is strictly safe just left of B/n≡−θ because the backward phase change is Δ/(nu)<1−2θ. Consequently both are safe inside, and each owner makes its own endpoint a true boundary. The endpoints lie in [0,1] because j/(3n)∈(0,1) and their respective shifts are 1/(3nu) and 1/(3nv).

For example n16,u17,v19,A113,B127,w3. The collar n/8 therefore has a sharp uniform endpoint-owner threshold along n divisible16; increasing it by one admits actual covered two-owner intervals. This is not a counterexample to the full n−2 core theorem or Lonely Runner: other required runners may offer different intervals. It shows why universal endpoint-only rules must retain either mixed-owner congruence information or a second interval beyond this seam.

## Exact checks

21,758 random ordered endpoint cards verified by direct integer enumeration through their length cutoff, and 7,243 mixed-small-owner cards match the closed progression formula. All 64 explicit sharp seam examples h=2,4,...,128 satisfy the exact certificate, with w=3. Exact standalone replay:

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,ce=(a,b)=>-Math.floor(-a/b);
function owner(n,u,v,A,B){let D=u*B-v*A,out=[];if(D<=0)return out;for(let l=-Math.floor(u/n);l<=Math.floor(u/n);l++)for(let r=-Math.floor(v/n);r<=Math.floor(v/n);r++){let z=u*r-v*l;if(z<=0||z%D)continue;let w=z/D;if((w*A-l)%u===0)out.push(w)}return [...new Set(out)].sort((a,b)=>a-b)}
function brute(n,u,v,A,B){let D=u*B-v*A,out=[];if(D<=0)return out;let W=Math.floor(2*u*v/(n*D)); // length Δ/(nuv) compared 2/(n²w)
for(let w=1;w<=W;w++)if(ce(n*w*B-v,n*v)<=Math.floor((n*w*A+u)/(n*u)))out.push(w);return out}
let seed=12345;function r(k){seed=Math.imul(seed,1664525)+1013904223>>>0;return seed%k}
let tests=0,mixed=0;for(let i=0;i<40000;i++){let n=5+r(70),u=1+r(3*n),v=1+r(3*n),A=n*r(u)+1,B=n*(1+r(v))-1,D=u*B-v*A;if(D<=0)continue;let a=owner(n,u,v,A,B),b=brute(n,u,v,A,B);if(String(a)!==String(b))throw Error([n,u,v,A,B,a,b]);if(u<n){let g=gcd(A,u),h=Math.floor(Math.floor(v/n)*g/D),c=Array.from({length:h},(_,i)=>(i+1)*u/g);if(String(a)!==String(c))throw Error(["mixed",n,u,v,A,B,a,c]);mixed++}tests++}
let seams=[];for(let h=2;h<=128;h+=2){let n=8*h,u=9*h-1,v=9*h+1,t=1;while(t*u%(6*h)!==1)t++;let j=4*t,A=(j*u-1)/3,B=(j*v+1)/3,a=owner(n,u,v,A,B);if(!a.includes(3)||A%n!==1||B%n!==n-1||u*B-v*A!==6*h)throw Error("seam");if(h<=6)seams.push({n,u,v,A,B,w:a})}console.log({tests,mixed,seams,sharpExamples:64})
```

Three archive lenses: [S574 owner translator](https://github.com/eliottcassidy2000/math/commit/6c70fd910a38310ae8dcfa5b0a7e5a1d633baa0b), [paired endpoint tile labels](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [signed CRT denominator families](https://github.com/eliottcassidy2000/math/commit/fd5a9aabebbc96bdbe9b54e65dfe64bc793ac3d2). This complements the [floor-sum single-interval theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/e60d7099185a8dda7a7675fa6390813944f4e149): that theorem counts heights from geometric endpoints, while here the finitely many error states expose the sharp arithmetic boundary.

Independent proof audit confirmed the exact closed and open translator, mixed-owner cutoff, sharp two-large-owner obstruction, and physical endpoint component construction.
