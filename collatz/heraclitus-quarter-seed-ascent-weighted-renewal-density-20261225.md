# Quarter-seed splice: exact computable infinite ascent-weighted density

2026-12-25. Extend [Kaczynski's gap-two bounded renewal](https://github.com/eliottcassidy2000/each-problem/commit/ae0e637d53a054dffd7e16a324a08c8c04f5a706) and Euler's eight-step first-hit bank. The ordinary root n=2^a u−1 (u odd, a≥3), central O^a EOE, smaller quarter seed m=(n−3)/4, aligned sites x=9y+1, y=(3^(a−1)u−1)/8. We count ONLY certificates from this named companion and strict all-prefix multiplier ascent guard, not all possible root joins.

Let y be a fair 2-adic address. At paired shortcut time t, write x_t=A z+B and y_t=C z+D on y=r+2^t z. For each next bit b=0,1 put X=Ab+B and Y=Cb+D. Apply the shortcut to X,Y for new offsets, multiplying slopes by 3 precisely on odd branches (the 2 from z=2z'+b cancels the shortcut division). All slopes stay odd. Stop exactly at first affine equality A=C,B=D, which guarantees a join for the entire cylinder, not just the address r. Track k=number of central odd steps in the paired tail, and the least integer a_t≥3 such that for every prefix 0≤j≤t,
    3^(a_t+1+K_j) > 2^(a_t+3+j).
The pre-tail O^a EOE multipliers are also >1 for a≥3. This inequality is exact, and monotonic in a. It implies actual strict height above original n at every positive central step through the join, since the ordinary additive intercepts are nonnegative.

For every first-hit leaf w of depth t with least threshold a_w, the map 3^(a−1)u≡8r+1 mod 2^(t+3) gives exactly one odd u residue, for each a≥a_w. Therefore this leaf contributes natural root density
    Σ_(a≥a_w)2^(−a−t−3) = 2^(−t−a_w−2).
Different first-hit leaves are disjoint and different initial a are disjoint. This weights the physical initial height correctly, instead of counting y-addresses alone. The five-step witness has density 2^-17, as in Kaczynski.

**All-depth theorem.** Let D_H sum those leaf contributions through H and U_H sum the identical tariff on unresolved depth-H nodes (using their prefix a_H). The full infinite union of these certificates has natural density D∞, with
    D_H ≤ D∞ ≤ D_H+U_H,
    U_H ≤ (1/4) sqrt(3/8) ρ^H,  ρ=(1+sqrt(3))/(2 sqrt(2))<1.
Indeed any future valid first-hit leaf of an unresolved node must use a≥a_H; so the entire node's weight bounds all future refinements. The outer finite union (over all a) has density because truncating a leaves probability ≤2^-A of roots with 2^A|n+1. In Haar y, x=9y+1 is also Haar, so K_H~Bin(H,1/2) exactly; no independence of the arms assumed. Write γ=log₂(3/2), q=3^(1+K_H)/2^(3+H). The last multiplier guard forces 2^(-a_H)<q^(1/γ), and a_H≥3. Thus 2^(-a_H)≤sqrt(q) (whether q≤1 or q>1, since 1/γ>1/2). Summing unresolved node weights is at most (1/4)E[2^(-a_H)]≤sqrt(3/8)ρ^H/4. The upper/lower density sandwich converges exponentially, establishing a computable real without Plasma T2 or a global convergence premise. The finite unresolved bound can be much better than the universal exponential estimate.

**Exact replay H=20.** 1,824,947 visited nodes, 8,503 first-hit leaves, 903,971 unresolved. Raw fair-y first-hit mass 0.13790607452392578, but the actual physical root-density lower bound is
    D20=5610946871/2^47 = 0.00003986817539924914,
5.2256 times the original single leaf. U20=1290233992196845/2^59. This is a certified interval for the specific infinite bank, not a claim that most roots are covered. All arithmetic in recurrence and tariff is integer; code below has exact BigInt replay, no floating guard.

```js
const H=20,L=80n;
let D=0n,U=0n,vis=0,hits=0,holes=0;
function minA(a,k,t){
 while(3n**BigInt(a+1+k)<=2n**BigInt(a+3+t))a++;
 return a;
}
function walk(t,A,B,C,D0,k,a){
 vis++;
 if(A===C && B===D0){D+=1n<<(L-BigInt(t+a+2));hits++;return;}
 if(t===H){U+=1n<<(L-BigInt(t+a+2));holes++;return;}
 for(let b of [0n,1n]){
  const X=B+A*b,Y=D0+C*b,ox=X&1n,oy=Y&1n;
  walk(t+1,A*(ox?3n:1n),(ox?3n*X+1n:X)/2n,
           C*(oy?3n:1n),(oy?3n*Y+1n:Y)/2n,
           k+Number(ox),minA(a,k+Number(ox),t+1));
 }
}
walk(0,9n,1n,1n,0n,0,3);
if(D!==5610946871n*(1n<<33n)||U!==1290233992196845n*(1n<<21n))throw Error("density");
console.log({vis,hits,holes});
```

Archive lenses: [capacity-free true first-hit product](https://github.com/eliottcassidy2000/math/commit/663045e9d7c8cadfafcde182b0390b04d4dd05b4) distinguishes actual height from projected trajectories; [binary many-component merger tariff](https://github.com/eliottcassidy2000/math/commit/9ced842eb6d70164ce0f714fa14e0433ba96e1bb) keeps exact prefix cost and limiting correction; [factor-three splice with preserved root profile](https://github.com/eliottcassidy2000/math/commit/2a2ef877a6541c10453ff98eca8e3c0ff73a563f) uses symbolic skeletons and actual named roots. The next arithmetic task is to replace the fixed quarter companion by a finite adaptive bank with a uniform certificate, or prove an obstruction. Ordinary Collatz remains open.
