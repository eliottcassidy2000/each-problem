# Uniform terminal concentration below 6.371 via multi-rail carry and recursive excess bounds

Strengthens [constant 34](https://github.com/eliottcassidy2000/each-problem/commit/284dc38ab5cf3007f353a538296fcf6df27247b6) and the [fixed-excess carry](https://github.com/eliottcassidy2000/each-problem/commit/146e5a1b96bd4718a902b8d839c14a54875295f0) independently. For every odd multiplier p≥3 (including composite), either sign, every r and every named terminal residue, the probability under independent geometric halving counts is <6.371·2^(−r). Neither the global ghost maximizer nor deterministic Collatz is claimed.

## Multi-rail finite machine
For e extra halvings, the pairwise carry update remains 2(c+Δ)/p with divisibility by p; this follows from the same extra-unit expansion with denominator p−2, a unit mod p^r (the common affine sign cancels). For k distinct words sharing one endpoint and cost, arrange them in strictly increasing lexicographic order when read backwards. Record k allocated-extra counts, k−1 adjacent carries and k−1 flags indicating whether the two neighbors have already differed. At each site require weak order of the newly allocated extras when the flag is zero; turn the flag on at a strict inequality. Check all adjacent divisibility transitions. Acceptance requires every rail has allocated e and all k−1 flags are on. The pair congruence equivalence proves soundness and completeness for arbitrary depth. Finite state space follows from |carry|≤2(2^e−1)/(p−2). For p>2^e−1, a first nonzero Δ (previous carry zero and counts equal) cannot be divisible by p; so no collision at all.

Exact reachability for every odd p=3,5,…,63 proves the following universal per-excess maxima:
    b_0,b_1,b_2,b_3,b_4,b_5,b_6 = 1,1,1,1,2,2,4.
Here positivity and parity give b_1=1 by the fixed-cost endpoint window. To certify the other five entries, exclude acceptance with k respectively 2,2,3,3,5. Across the 31 multipliers the complete reachable-state counts are 95,130,196,310,3989; largest single bank 3581. p>63 is automatically collision-free there. The four-rail upper bound at e=6 is attained for p=3 at r=6, precise words (1,5,2,2,1,1), (4,1,1,4,1,1), (1,2,2,3,3,1), (1,1,1,2,2,5) all hit y=692 mod729 with K=12. For p=3, e=5 has capacity two at all depths and attains two at depth three; the same universal upper cap suffices in the bound.

```js
function multi(e,k,p,cap=2e6){let s=Array(3*k-2).fill(0),Q=[s],seen=new Set([s.join()]),pred=new Map(),accept=null;for(let st of Q){let a=st.slice(0,k),c=st.slice(k,2*k-1),d=st.slice(2*k-1);if(a.every(x=>x===e)&&d.every(Boolean)){accept=st;break}let add=[];function rec(i){if(i===k){let na=a.map((x,j)=>x+add[j]),nc=c.map((x,j)=>2*(x+2**(e-a[j])-2**(e-na[j])-2**(e-a[j+1])+2**(e-na[j+1]))/p),nd=d.map((x,j)=>x||+(add[j]<add[j+1])),ns=na.concat(nc,nd),key=ns.join();if(!seen.has(key)&&seen.size<cap){seen.add(key);pred.set(key,[st.join(),add.slice()]);Q.push(ns)}return}for(let x=0;x<=e-a[i];x++){if(i){if(!d[i-1]&&add[i-1]>x)continue;let D=c[i-1]+2**(e-a[i-1])-2**(e-a[i-1]-add[i-1])-2**(e-a[i])+2**(e-a[i]-x);if(D%p)continue}add.push(x);rec(i+1);add.pop()}}rec(0);if(seen.size>=cap)break}let path=[];if(accept){let key=accept.join();while(pred.has(key)){let [prev,x]=pred.get(key);path.push(x);key=prev}path.reverse()}return {e,k,states:seen.size,accept:!!accept,path,complete:seen.size<cap}}
for(let [e,k] of [[2,2],[3,2],[4,3],[5,3],[6,5]]){
 let total=0,max=0;
 for(let p=3;p<=63;p+=2){let x=multi(e,k,p,100000);if(x.accept||!x.complete)throw Error("failed cap");total+=x.states;max=Math.max(max,x.states)}
 console.log(e,total,max)
}
```

## Recursive universal excess bound
Let B_j bound the number of words at *every* length and starting representative at excess j. Initialize by the previous caps through 6 and default B_j≤2^(j−1) for j>0 from the odd-endpoint inverse window. Let h≥1, L between 1 and j. For r≥h split the reverse word into r−h steps and h suffix steps. If the prefix spends ≥L excess, the endpoint window length is less than 2^j W with
    W=(2/3)^h+2^(−L)(1−(2/3)^h),
by the unsigned inverse expansion and p≥3. Odd integral endpoints thus give at most floor(2^(j−1)W)+1 words. If prefix excess e<L, the previous B_e bounds the number of prefixes. The suffix has at most binom(j−e+h−1,h−1) compositions and, if e>0, the already obtained all-length B_(j−e) also bounds its admissible words. For e=0 use only the composition cap to avoid circularity. Sum these products. If r<h, the total number of compositions is already ≤binom(j+h−1,h−1), the e=0 term in the low-prefix sum. Thus the bound is truly all-length and no Chernoff split is needed for high total costs.

Minimize over 1≤h≤ceil(j/2), 1≤L≤j, including default odd-window cap:
    B_j ≤ min[floor(2^(j−1)W)+1 + Σ_(0≤e<L)B_e min(binom(j−e+h−1,h−1),B_(j−e))],
with stated e=0 exception.

```js
const J=160,bc=[1n,1n,1n,1n,2n,2n,4n],C=Array.from({length:2*J+1},()=>Array(2*J+1).fill(0n));
for(let n=0;n<C.length;n++){C[n][0]=C[n][n]=1n;for(let k=1;k<n;k++)C[n][k]=C[n-1][k-1]+C[n-1][k]}
const Q=Array.from({length:J+3},(_,i)=>1n<<BigInt(i)),R=Array.from({length:Math.ceil(J/2)+1},(_,i)=>3n**BigInt(i));
let V=bc.slice();
for(let j=7;j<=J;j++){let best=Q[j-1];
 for(let h=1;h<=Math.ceil(j/2);h++){let low=0n;
  for(let L=1;L<=j;L++){let e=L-1,n=C[j-e+h-1][h-1];if(e>0&&V[j-e]<n)n=V[j-e];low+=V[e]*n;
   let D=R[h]*Q[L],N=Q[j-1]*(Q[h]*Q[L]+R[h]-Q[h]),v=N/D+1n+low;if(v<best)best=v;
  }
 }V.push(best)
}
let sum=V.reduce((s,x,j)=>s+x*Q[J-j],0n);
if(sum*100000n>=636671n*Q[J])throw Error("partial bound");
console.log(String(sum))
```
The exact partial sum Σ_{j≤160} B_j/2^j is
    9304951847600018954958445656411248362341761185850/2^160 <6.36671.
For j≥161, use h=floor(j/8), L=floor(j/4), the original elementary composition bound binom(j+h,h)≤2^(5j/8) from the constant-34 proof, and the odd high-window count. The remaining sum in normalized units, also valid when r<h by the unrestricted-composition bound, is at most
    12(2/3)^20+4·2^-40+2^-160+13(12/13)^161 <0.00365.
(The low-tail estimate uses 2^(−1/8)<12/13.) Consequently the total is <6.37036, in particular <6.371 or 7. The tail comparison can be done using common denominator 3^20·2^160·13^161. No reliance on a maximum attained by the ghost, or on asymptotic limits of the data.

## Three useful prior carriers
- [Fixed-excess carry](https://github.com/eliottcassidy2000/each-problem/commit/146e5a1b96bd4718a902b8d839c14a54875295f0) becomes an adjacent-rail equality bank rather than a pair-only census, yielding genuinely quantitative global feedback.
- [Inverse-budget entropy](https://github.com/eliottcassidy2000/math/commit/5b262fab246d4d8ba12cfe464156ed2080afd503) distinguishes prefix spending from suffix capacity; here both use the physical window and established smaller excesses.
- [Golden periodic/transient count](https://github.com/eliottcassidy2000/proven-conjectures/commit/55053b0e30db1a4637cdfe1851fd346435594212) keeps directional divisibility and carry; this multi-rail machine includes the lexicographic marks making every member of a large fiber genuinely distinct.
- [Defected resonance ladder](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2) is the related distinction between a fixed number of departures and their locations.

This is a complete quantified bound on a formal valuation cylinder law. It strengthens the constant only, not deterministic orbit convergence or identification of its extremal residue.
