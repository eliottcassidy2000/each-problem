# Exact geometric runner maximum and terminal near-critical mass (S548o)

Source [oracle:2026-06-01:S548o](https://github.com/eliottcassidy2000/math/commit/7b18734302e4a48edf0b4309fc173a4b57938dc5), HYP-2047. Its empirical Hamilton entropy comparison does not by itself prove a hierarchy of loneliness. The geometric-speed family does have a sharp elementary law.

For b>=2 integer, m>=2, v=(1,b,...,b^(m-1)), define f(t)=min_{0<=j<m} ||b^j t||, and M=max f. If b is odd, M=1/2 with the unique maximizing time t=1/2. If b is even,

    M = b/[2(b+1)],    t = M or 1-M.

These are exactly the maximizing times for every m. More precisely, writing the normalized Lebesgue mass at threshold M-epsilon as mu_m(epsilon), for

    0 < epsilon < 1/[2(b+1)b^(m-1)],

we have

    odd b:  mu_m(epsilon)=2 epsilon / b^(m-1);
    even b: mu_m(epsilon)=2 epsilon (b^(-(m-1)) + b^(-(m-2))).

Proof (even b). Put t=1/2+u with |u|<=1/2. If both first two distances exceed M, then |u|<1/[2(b+1)] and ||bt||=||bu||<=b|u|<M, contradiction. If both are at least M, equality in those inequalities forces |u|=1/[2(b+1)]. The corresponding two times are M and 1-M, interchanged by b multiplication modulo 1 because b is even and b≡-1 mod (b+1). Explicitly bM modulo one is 1-M, and b(1-M) modulo one is M. Hence all speeds attain M and the maximum set is exactly those two times.

At threshold M-epsilon, the first runner confines t to |u|<=1/[2(b+1)]+epsilon. By the smallness condition b|u|<1/2, the second runner requires b|u|>=M-epsilon. Each of the resulting two components is within epsilon of its maximizing time t0. For 0<=j<m, b^j epsilon is less than the distance 1/[2(b+1)] to the closest tent corner; every distance is therefore exactly affine, with alternating slopes ±b^j. On the left and right of t0, the largest slope magnitudes with the required signs come from j=m-1 and j=m-2. This cuts the component to one interval of width epsilon/b^(m-1)+epsilon/b^(m-2). The two disjoint components yield the formula.

For odd b, t=1/2 is fixed modulo one under every b^j. The first runner confines t to 1/2±epsilon, and b^(m-1)epsilon<1/2 makes each tent exactly 1/2-b^j|t-1/2|. Hence the last runner determines the interval.

## Consequences and scope

The global optimum is independent of depth m, yet mass near the optimum has exponentially shrinking slope in m. Thus the best phase and the mass of usable phases are distinct observables, even on this exact geometric family. This gives a literal version of the source's exponentiation lens without asserting a universal Hamilton-entropy ordering. For b even and m>=2 the optimum is >=1/3, and for m>=3 it exceeds the standard 1/(m+1) LRC threshold. With odd b it always exceeds the threshold. This is not a general LRC proof.

Exact replay: choose rational epsilon=1/[4(b+1)b^(m-1)], generate all half-open interval endpoints for every speed at threshold M-epsilon and sum admissible cells. The following JS uses a common integer denominator D=4(b+1)b^(2m-2), so every boundary is integral. Bounds are small for b<=5, m<=5.
```js
for(let b=2;b<=5;b++)for(let m=2;m<=5;m++){
 const p=b**(m-1), D=4*(b+1)*p*p, E=p, M=b%2?D/2:D*b/(2*(b+1)), h=M-E;
 let cuts=new Set([0,D]);
 for(let s=1;s<=p;s*=b)for(let k=0;k<=s;k++)for(let sign of [-1,1]){
   let x=(k*D+sign*h)/s;if(x>=0&&x<=D)cuts.add(x);
 }
 let a=[...cuts].sort((x,y)=>x-y), L=0;
 for(let i=1;i<a.length;i++){
   let x=a[i]+a[i-1],ok=true;
   for(let s=1;s<=p;s*=b){let z=s*x%(2*D);if(Math.min(z,2*D-z)<2*h){ok=false;break}}
   if(ok)L+=a[i]-a[i-1];
 }
 let predicted=b%2?2*E/p:2*E*(1/p+b/p);
 if(Math.abs(L-predicted)>1e-7)throw Error("mass");
}
```

Archive lenses: [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [first-defect periodic address metric](https://app.slack.com/archives/C0CR5PHT4LR/p1798691986671099), [signed 23/89 clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md). Compare Hardy's marked clock: the terminal parity, rather than just the number of levels, determines which side supplies the last constraint. Our earlier [critical gap certificate](https://github.com/eliottcassidy2000/each-problem/commit/399f49bf7b1c6ff1690f1d3900ca3e0d8f49efa0) is the general finite witness bank; here the geometric constraints make the local mass exact.
