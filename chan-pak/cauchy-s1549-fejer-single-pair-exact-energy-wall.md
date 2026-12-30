# Transfer 1549 — exact interval mutation energy wall

The [Fejér wild session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/fejer-kernel-wild-session-2026-05-30.md) asks for a local single-pair flip theorem and triangle localization. The global rooted majorization was already established in [transfer 443](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98), so this pass gives the exact mutation cost, including composite moduli.

Let n=2m+1, S={1,…,m}, and flip a∈S to n−a. Let J(d) be the triangle count for the pinned pair (0,d), d=1,…,m. In every skew circulant J(d)=m−|S∩(S+d)|. For the interval J(d)=d.

Define l=min(a−1,m−a), h=max(a−1,m−a), b=min(2a,n−2a), and ε(d)=2 for d≤l, 0 for l<d≤h, −2 for d>h. Then the exact flipped profile is
J_a(d)=d+ε(d)+1[d=a]+1[d=b].

Proof: removing a destroys one autocorrelation pair for each of a−d,a+d that lies in S, namely L=1[d≤a−1]+1[d≤m−a]. Adding n−a creates G=1[d≥m+1−a]+1[d≥a+1] pairs, except for one phantom old partner a at distance b, so subtract 1[d=b] from G. Thus ΔJ=L−G; rewriting the two tail indicators gives the stated formula. It includes the occasional coincidence a=b (3a=n), when both impulses are counted.

The exact half-profile square deficit is
D_m(a)=Σ_{d=1}^m (d²−J_a(d)²)
=4((l+1)(m−l)−(2l+1))−2(a+b+ε(a)+ε(b))−2−2·1[a=b].
The derivation sums the initial ε step using arithmetic progressions (the positive block has l entries, the negative block l+1), then subtracts the changes of both unit impulses; their coincident cross term costs an extra 2. No numerical spectral fitting is needed.

**Sharp local wall.** For every m≥6, the unique least-damaging flip is a=m, with D=2(m−2). Therefore the minimum loss of full additive energy is 4(m−2)=2n−10: the nonzero difference profile has two equal halves, and its mean is unchanged by the skew flip. Equivalently the first mutation raises the cyclic-triangle count of the induced outshore by m−2.

Proof: a=m gives D=2m−4 directly. At a=1, D=4m−12, strictly greater for m>4. For 2≤a≤m−1, l≥1 and l≤floor((m−1)/2); both ε(a),ε(b) are ≤0 (since a,b>l). Also a+b≤(3m+1)/2. For m≥6 the base gap 4((l+1)(m−l)−(2l+1))≥8m−20: after division by four its difference from the l=1 value is (l−1)(m−l−4)≥0. Hence D≥5m−25, strictly greater than 2m−4 for m≥8. At m=6 and 7 use the same exact displayed formula on six/seven positions: [12,14,12,16,14,8] and [16,22,24,20,24,20,10], giving the sharp assertion. Small cases m=2,3,4,5 respectively have minima 0,0,2,6; at m=5 two positions tie, a=3,5.

Exact replay through m=60 (1,829 flips over all odd orders 5..121):
```js
for(let m=2;m<=60;m++){let best=Infinity,at=[];for(let a=1;a<=m;a++){let n=2*m+1,S=new Set(Array.from({length:m},(_,i)=>i+1));S.delete(a);S.add(n-a);let l=Math.min(a-1,m-a),h=Math.max(a-1,m-a),b=Math.min(2*a,n-2*a);let eps=d=>d<=l?2:d>h?-2:0;let gap=4*((l+1)*(m-l)-(2*l+1))-2*(a+b+eps(a)+eps(b))-2-2*(a===b);let sum=0;for(let d=1;d<=m;d++){let r=0;for(let s of S)if(S.has((s+d)%n))r++;let j=m-r;if(j!==d+eps(d)+(d===a)+(d===b))throw Error("profile");sum+=j*j}
if(gap!==m*(m+1)*(2*m+1)/6-sum)throw Error("gap");if(gap<best){best=gap;at=[]}if(gap===best)at.push(a)}
if(m>=6&&(best!==2*(m-2)||at.length!==1||at[0]!==m))throw Error("minimum");
}
```

This proves strict local spectral/triangle-energy loss for every single-pair mutation at m≥6. The [rooted triangle localization theorem](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98) explains the triangle-square deficit; none of this implies that all mutations strictly lower Hamilton path count, since pinned five-cycle majorization already fails. No global Chan–Pak claim.
