# A residue-recursive 2000 layer cake and literal 7/4 clock transport

Extend [the finite inverse progression construction](https://github.com/eliottcassidy2000/each-problem/commit/b63abd7432f852e8a2e4d85f3469eaf0c16a6599) and [its weighted lower envelope](https://github.com/eliottcassidy2000/each-problem/commit/bb2454b6830bedb83d9be4d0403f43704104d34a). The source density-one criterion is a separately reported result in the pinned attack-on-stokes frontier, not independently rebuilt here.

**Result.** For any outcome-invariant S possessing natural density s, its relative lower natural density on 2000i is at least
```
lambda32 = 234999014625/70368744177664 = .003339536855051506...
```
and its relative lower logarithmic density and upper natural density are at least
```
eta32 = 627124325625/140737488355328 = .004455986339912954...
```
times s. These are certified lower coefficients, not claimed optima. In particular lambda32 > 1/300 > 1-rho (prior Cassidy defect). The same 2000 arithmetic routes provide a marked, exact 7/4 credit and actual shortcut deadline transfer; no equidistribution premise, no positive-root drift claim.

## 1. Replace route-word enumeration by a residue recursion

Let Q=8, J=5, M_q=125*3^q. For q>=0 and E>=0 let F_q(v,E) count positive inverse exponent words of length q and total exponent E taking an odd input congruent to v mod M_q to a multiple of 125, all steps integral, using B_e(x)=(2^e x-1)/3. Oddness is supplied by the physical input, not the residue modulo this odd modulus.
F_0(v,0)=1[v=0 mod125], F_0(v,E>0)=0. For q>=1, F_q(v,0)=0 and:
```
w = 2v mod M_q
F_q(v,E) = F_q(w,E-1) + 1[w=1 mod3] F_(q-1)((w-1)/3,E-1).
```
Partition by first exponent e>=2 or e=1. The former reduces that first exponent by one while doubling the residue. The latter removes it and divides by 3. This is an algebraic recursion on residue counts, not a physical claim that an even intermediate has an odd inverse. Induction on (E,q) proves it; the reduction is well-defined since M_q=3M_(q-1).

For fixed cutoff H, the implementation deliberately discards all E>H+floor(q log2 3)-8+q at intermediate levels (including when a suffix would exceed that cap but its whole word would not). Thus the computed F are **lower** counts of the full bank; all counted words are genuine and distinct. This avoids overstating exact unrestricted maxima. At H=24 the natural jumps and harmonic minimum reproduce the previous proof exactly; the maximum harmonic mass is slightly lower, consistent with the truncation. One can remove the intermediate truncation by storing every q through H+floor(8 log2 3)-(8-q).

For slope 2^h/3^q, sum F_q(A^j(v),h-8+q-2j) for j≤5 and A(x)=4x+1. A^j(v)=4^j v+(4^j-1)/3. Every counted route is jointly injective as in the original bank: the final 2-adic tag recovers q, accelerated steps recover exponents, and repeated inverse A while residue 5 mod8 recovers j and canonical odd root. Thus retaining a subset of routes suffices. Expand each residue array to modulus M_8 and sweep slopes in increasing order, accumulating pointwise counts. If the minimum increases by d_i at t_i=2^h/3^q, use the prior layer cake:
```
lambda = (375/8) sum_i d_i/t_i
eta = (375/8) min_v sum_routes 1/alpha.
```
Indeed every canonical S-root n≤125X/t_i−1/3 supplies at least the newly guaranteed d_i routes through 125X; canonical roots have density 3s/8, and images are pairwise distinct. The harmonic proof sums reciprocal heights of these same images and partial summation of the canonical-root count. Multiplication by 16 preserves S. These proofs do not require individual residue classes of S to have the same density.

The exact replay yields:

| H | minimum routes | positive jumps | lambda | eta |
|---|---:|---:|---:|---:|
|24|74|27|.0031959668831405|.00428367229687865|
|28|237|49|.00331897811634008|.00443463979138414|
|32|640|72|.00333953685505151|.00445598633991295|

At H32, sum_i d_i 3^q 2^(44-h)=1253328078, minimum scaled harmonic mass=1672331535. Scaling by 375/(8*2^44) gives the exact fractions. Strict improvement over H24 about 4.49%; diminishing returns caution against just enlarging the slope. The first positive jump is h=29,q=8 in every run.

## 2. Physical credit receipt

Let T be the ordinary shortcut map, o_t its count of odd steps, D_t=7o_t-4t, and M(x)=sup_{t≥0} D_t(x) (the [archived minimum-credit register](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md)). Consider a canonical odd n≥3 and any retained route to y=125i with slope 2^h/3^q. In reverse, 2000i=16y executes 4+8-q initial halvings, q accelerated odd steps of total E shortcut steps, then one odd step and 2j halvings to T(n), because T(A^j(n))=4^j T(n). The total is h+5 and there are q+1 odd steps; all the prefix parities are fixed by the route.

Write P for the maximum D_t on this specific finite prefix. For every k≥1,
```
D_(h+4+k)(2000i) = D_k(n) + 7q-4h-16.
M(2000i) = max(P, M(n)+7q-4h-16).
```
The second equality uses D_1(n)=3, so restricting the supremum to k≥1 loses nothing. It remains valid with +infinity. Furthermore the hitting time tau to 1 satisfies tau(2000i)=tau(n)+h+4 (even when infinite): the shared endpoint T(n)≥5 precludes an earlier visit to 1. The construction is a real meeting, not a congruence proxy.

The first positive jump provides a route for every canonical n at slope alpha≤2^29/3^8. Its index i≤2^29(n+1/3)/(125*3^8)<655(n+1/3). Since h≤floor(log2(2^29*3^(q-8))), the exact h maxima for q=0..8 are
```
16,17,19,21,22,24,25,27,29.
```
Therefore 4h+16-7q≤80, and h+4≤33. We have
```
M(n) ≤ M(2000i)+80; tau(2000i) ≤ tau(n)+33.
```
For a general positive n, undo even factors and A until canonical c. The literal identities M(2^a c)=max(0,M(c)-4a) and M(A^j c)=max(3,M(c)-8j) for odd c (j≥1) show M(n)≤max(3,M(c)); c=1 is already settled. Thus finiteness of the actual credit for every 2000i forces finiteness for every positive n with this finite linear-height, additive-budget transport. No assertion of a uniform global finite bound (indeed all-odd prefixes force unbounded credit). This connects the 7/4 debt to the same physical index used by the density criterion, not just a residue histogram.

For any population of roots with prescribed lower bounds on tau or M, the exact route identities also permit a finite-deadline/credit transport counting each source cutoff and each route separately. Since every root that truly fails also fails at any finite deadline, a liminf miss fraction on 2000i of at most (1-rho)^2 implies delta_1≥rho under the reported source density limit. A sequence of miss bounds decreasing to zero would force delta_1=1. The actual asymptotic miss bound remains to prove; the weighted Principia parent-price result [7/4 excursion tail](https://github.com/eliottcassidy2000/each-problem/commit/84dc29fbfe791b2da82100d040074b98b49b41fb) does not itself provide a physical pointwise lower payment.

## 3. Replay

All counts are unsigned integers with overflow checks on F. Scaled weights are integer powers of 2 times powers of 3; maximum accumulated weight at H32 is 450960140597013 < 2^53 and each increment nonnegative. The slope comparator was checked against exact BigInt on all 98596 ordered possible cut pairs. A direct BigInt comparator is equally suitable. The largest F entry at H32 is 90.

```js
function bank(Q,J,H){
 const M=125*3**Q, D=Array.from({length:Q+1},(_,q)=>125*3**q);
 const cuts=[],rows=[];let ops=0,maxF=0;
 let f=[new Uint16Array(125)];f[0][0]=1;
 for(let q=0;q<=Q;q++){
   const d=D[q],maxE=H+Math.floor(q*Math.log2(3))-Q+q;
   if(q){const prev=f;f=[new Uint16Array(d)];for(let E=1;E<=maxE;E++){
      let ar=new Uint16Array(d),last=f[E-1],p=prev[E-1];
      for(let v=0;v<d;v++){let w=2*v;if(w>=d)w-=d;let x=last[w];if(p&&w%3===1)x+=p[(w-1)/3];if(x>65535)throw Error("overflow");ar[v]=x;maxF=Math.max(maxF,x);}
      ops+=d;f.push(ar);
   }}
   for(let h=Q-q;h<=H+Math.floor(q*Math.log2(3));h++){
     let ar=new Uint32Array(d),nonzero=false;
     for(let j=0;j<=J;j++){let E=h-Q+q-2*j;if(E<0||E>=f.length)continue;let ff=f[E];let a=4**j%d,b=((4**j-1)/3)%d;
       for(let v=0,w=b;v<d;v++,w=(w+a)%d){ar[v]+=ff[w];if(ff[w])nonzero=true;}
       ops+=d;
     }
     if(nonzero) cuts.push({h,q,ar});
   }
 }
 cuts.sort((a,b)=>Math.sign(2**a.h*3**b.q-2**b.h*3**a.q));
 const cum=new Uint32Array(M);let prev=0,S=0n;const W=H+Math.floor(Q*Math.log2(3)),mass=new Float64Array(M);
 for(let {h,q,ar} of cuts){let mn=Infinity,mx=0,weight=3**q*2**(W-h),d=ar.length;
    for(let r=0,v=0;r<M;r++){let x=ar[v];cum[r]+=x;mass[r]+=x*weight;mn=Math.min(mn,cum[r]);mx=Math.max(mx,cum[r]);if(++v===d)v=0;}
    ops+=M;
    if(mn>prev){S+=BigInt(mn-prev)*3n**BigInt(q)*2n**BigInt(W-h);rows.push([h,q,mn-prev,mn]);prev=mn;}
 }
 let minW=Infinity,maxW=0;for(let w of mass){if(!Number.isSafeInteger(w))throw Error("mass");minW=Math.min(minW,w);maxW=Math.max(maxW,w);}
 return {Q,J,H,ops,maxF,rows,S:S.toString(),W,lambda:375*Number(S)/8/2**W,eta:375*minW/8/2**W,minW,maxW,minRoutes:prev};
}
const result=bank(8,5,32);
if(result.S!=="1253328078" || result.minW!==1672331535 || result.minRoutes!==640)throw Error("bank");
console.log(result);
```

Historical parallels: [power-of-four center budgets](https://github.com/eliottcassidy2000/math/commit/9a8c89279ccfd645ff309718a51ae05a6e6af5c9) use stable residue cells; [Witt commutator digit tariff](https://github.com/eliottcassidy2000/math/commit/5896ac22a79d20edb11b35c57b70d3732ebf6c56) keeps local depth through composition; [killer-offset binding](https://github.com/eliottcassidy2000/math/commit/818221eed823e92c9bf1a38a3759b14e9c9bb06d) keeps the actual active endpoint rather than an unmarked average. These are structural parallels, not imports of their broader conjectures.
