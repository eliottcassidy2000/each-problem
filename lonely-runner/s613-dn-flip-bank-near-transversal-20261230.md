# The D/N free-flip bank is almost a transversal for all units

Use the [literal S613 gates](https://github.com/eliottcassidy2000/math/blob/10a25f484b885cfaf010fb3b8352817baa7048a0/04-computation/lrc_dimension_descent_salience_s613.py) and the [free-bank construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798669469475089). Odd C=2K+1, n=K+1, m=⌊K/2⌋. Pick the upper representative in all odd lower shells, giving precisely the speeds 2j with K/2<j≤K. The largest multiple of any q∈[2,K] in [1,K] lies there, witnessing D. If n is odd also fix the even lower shell K to its upper representative n. In both parities n itself is present, witnessing every N frequency. Let F be the set of the f=m−1_{n odd} remaining free antipodal shells. The 2^f rows constitute a Boolean subcube B. No assumption that the full unit group preserves D/N globally is needed.

**Claim.** A fraction at least 1−2φ(C)·2^(−C/80) of B are the only rows in B in their full unit orbit and have trivial stabilizer. In particular the number of full-unit orbits met is (1−O(C·2^(−C/80)))2^f, not merely ≥2^f/φ(C). This is a residue statement, not a physical runner-equivalence action.

For a unit a, B∩aB is empty if any fixed choice clashes, or else has exactly 2^|F∩aF| rows: all choices outside the intersection are forced. For a=−1 there is a clash on every fixed shell. For a∉{±1}, we show |F∖aF|≥C/80−1.

The free shell set before the possible single deletion is the quotient by sign of the doubled interval 2·{±1,…,±m}; multiplication by 2 commutes with all units, so ignore it. Adjoin the common zero, writing I={−m,…,m} in Z/C. Its Fourier transform at frequency h≠0 is sin((2m+1)πh/C)/sin(πh/C). At h=1 its magnitude is cos(π/(2C))/sin(π/C)>3C/10 for C≥5 (use sin x≤x, cos x≥1−x²/2). At h∉{0,±1} its magnitude is at most 1/sin(2π/C)≤C/4. Multiplication by a sends the first Fourier coefficient to the a-th, and the difference of Fourier coefficients is at most |I△aI|. Thus |I△aI|>C/20. Since zero is common and both sets are symmetric and equally large, the number of sign shells on just one specified side of the difference is |I△aI|/4>C/80. Removing one shell lowers this by at most one. The union over a≠1 of the intersections B∩aB has size at most 2^f·2φ(C)2^(−C/80). A row outside the union cannot either be fixed by a nonidentity unit or be identified with another member of B. This proves the claim.

Exact finite checks of the underlying core and support separation (all odd C through 401):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const shell=(x,C)=>Math.min(x,C-x);
for(let C=5;C<=401;C+=2){
 const K=(C-1)/2,n=K+1,m=Math.floor(K/2);
 const F=Array.from({length:m},(_,j)=>2*(j+1)).filter(x=>n%2===0||x!==K);
 const bank=new Set(F), fixed=new Set();
 for(let a=1;a<=K;a++)if(!bank.has(a))fixed.add(C-a);
 for(let q=2;q<=K;q++)if(![...fixed].some(x=>x%q===0))throw Error("D");
 if(!fixed.has(n))throw Error("N");
 for(let a=2;a<C-1;a++)if(gcd(a,C)===1){
  const G=new Set(F.map(x=>shell((a*x)%C,C)));
  const loss=F.filter(x=>!G.has(x)).length;
  if(80*(loss+1)<C)throw Error("loss");
 }
}
```

Three comparisons: [signed speed-test harmonics](https://github.com/eliottcassidy2000/math/commit/b6e6a1e1f65b323fa0141d86af4305278a6f1633), [arc-overlap Fourier law](https://github.com/eliottcassidy2000/math/commit/b51782c3add10aedaf3d834196c586a154e9bdf2), [graded tournament arc-flip spectrum](https://github.com/eliottcassidy2000/math/commit/0f303b84a5dd6c4c2194c8b3e7dc0cc5bf62f125). Here the first harmonic detects movement of the *free positions*, even when the forced signs have no clash. The pinch/maximin gate is still separate.
