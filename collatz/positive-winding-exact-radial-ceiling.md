# Strict positive-winding heptagon words: exact affine ceiling for every winding

Extends the independent [zero-winding fence](https://github.com/eliottcassidy2000/each-problem/commit/cb383e763b4f0a26bc577b9b27cb56650c627be0) and Hadamard's [four return marks](https://app.slack.com/archives/C0CR5PHT4LR/p1798655958249949). Here the terminal debt h is POSITIVE, so these words need not return to the zero wall. We keep the actual affine intercept. This does not assert that a nonconvergent orbit must visit a bounded winding.

Write a shortcut word of m odd letters and K total steps, with debt D=7#odd−4#steps strictly positive at every nonempty prefix, ending at h=7m−4K>0. Necessarily h<=3m and m≡3h mod4. Let T^K(x)=Gx+c, G=3^m/2^K. For the j-th odd from the right its suffix length L_j satisfies
    L_j>=max(j,floor((7j−h)/4)+1)  (1<=j<m),
    L_m=K.
Reason: an odd-start proper suffix has debt h−D_prefix<h, and has at least j steps. As in the zero case these lower bounds can be realized simultaneously, placing odds at exactly those suffix lengths. They increase strictly (the last is >=1 larger); suffixes starting at even letters have still smaller debt, hence the constructed word satisfies every strict prefix. Therefore the **unique largest affine carry** is
    c_max(m,h)=sum_(j=1)^m 3^(j−1) 2^(−L_j).
The minimum is attained by all odds at the start, giving (3^m−2^m)/2^K. This is an all-word statement rather than a bound on closed orbits only.

Put a=floor((h−1)/3), δ=h−3a in {1,2,3}, and define
    C_h=(3/2)^a * (148,166,190)_δ/47 −1.
For j<=a the maximal suffix placement is L_j=j, so these terms add to (3/2)^a−1. For j=a+i, i>=1 the ordinary proper-suffix lengths are a+floor((7i−δ)/4)+1. Sum their four-period sequence, of ratio q=81/128 every four terms; for δ=1,2,3 the infinite sums after factoring (3/2)^a are respectively 101/47,119/47,143/47. At the full suffix j=m the term is doubled because K=(7m−h)/4. The finite formula therefore gives the exact recurrence
    c_max(m+4,h)=q c_max(m,h)+(1−q)C_h,
    G(m+4,h)=qG(m,h).
This includes the case h=3m (all odds) at the first admissible m; the next m has the same winding but additional steps.

**Height consequence.** At every actual strict positive-credit word with G<1, descent holds if x>c_max(m,h)/(1−G). For each fixed h, let m0 be the smallest positive m≡3h mod4 with K>=m and G<1. Then x_max(m):=c_max(m,h)/(1−G) for m>=m0 in that congruence class moves monotonically toward C_h: the recurrence makes x_max(m+4) a convex combination of x_max(m) and C_h with weights q(1−G(m)),1−q. Consequently for any such word,
    x > H_h:=max(x_max(m0),C_h) implies strict descent.
For an arbitrary prefix with G<=1/2 this obstruction can be priced also in terms of winding: c_max<=C_h+last_extra <= O((3/2)^a) uniformly (the last proper-suffix term is at most (3/2)^a times the largest of the four terms). Thus an integer trajectory remaining above its start through this prefix needs h >= 3 log_(3/2)(x/O(1)). This is a marked real-height fence, not a general bound on h along divergent histories.

**Positive integer cycles.** A periodic orbit with m odds and K total steps must have G<1 (positive affine carry). If it avoids 1, all odd sites are >=3, and the exact product identity 2^K=prod_odd(3+1/x_i) <=(10/3)^m gives h=7m−4K>0, since (10/3)^4<2^7. Choose the last minimum of the debt among the first K prefix positions and rotate there. The positive total h ensures every nonempty rotated prefix has positive debt. This gives a canonical admissible root x<=H_h on the cycle. Thus every fixed winding has a finite explicit radial cap. Using *only as an external verified computational input* [Barina's published 2^71 convergence bound](https://link.springer.com/article/10.1007/s11227-025-07337-0), the following integer arithmetic excludes every nontrivial integer cycle with h<=333. The maximum cap in that range is floor(H_326)=1879779160675887107802<2^71. The first winding where this particular bound exceeds 2^71 is h=334, but that is not a cycle witness. This small numerical exclusion is not advertised as improving classical period bounds; the reusable result is the explicit all-winding affine extremizer and uniform cap.

Exact replay:
```js
const lim=2n**71n;let worst=0n,wh=0,first;
for(let h=1;h<=334;h++){
 let m=(3*h)%4||4,K;
 for(;;m+=4){K=(7*m-h)/4;if(K>=m&&2n**BigInt(K)>3n**BigInt(m))break}
 let num=0n,den=2n**BigInt(K)-3n**BigInt(m);
 for(let j=1;j<=m;j++){
   let L=j===m?K:Math.max(j,Math.floor((7*j-h)/4)+1);
   num+=3n**BigInt(j-1)*2n**BigInt(K-L);
 }
 let a=Math.floor((h-1)/3),delta=h-3*a;
 let d2=47n*2n**BigInt(a);
 let n2=[0n,148n,166n,190n][delta]*3n**BigInt(a)-d2;
 if(num*d2<n2*den){num=n2;den=d2}
 let cap=num/den;
 if(h<=333){if(cap>=lim)throw Error("early failure");if(cap>worst){worst=cap;wh=h}}
 else if(cap>=lim)first=h;
}
if(wh!==326||worst!==1879779160675887107802n||first!==334)throw Error("replay");
```
The radius depends exponentially on winding, and hence does not settle arbitrary positive cycles or divergent orbits. The new strict positive sector includes trajectories that have never yet made a return; the remaining condition is to force a contractive prefix at sufficiently low winding, or to certify an actual join via other sites. The [near-logarithmic join obstruction](https://github.com/eliottcassidy2000/each-problem/commit/58114777af9e1bd02c7f4b545c4a233c83eb57ef) shows why a direct short pair bank is not enough.
