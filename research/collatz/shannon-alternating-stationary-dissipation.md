# Alternating-mask stationary density: exact dissipation and certified resolved detail energies

Read [Lagrange's actual near-extremizing block proof](https://github.com/eliottcassidy2000/each-problem/commit/db046f1ec2f5fb57610f1121d040f0e323eb79da). It rules out uniform L² contraction for arbitrary incoming detail, not for the physical stationary sequence.

Let X=1+3Z_3, A:x→x/4, B:x→1+3x/2. Stationary law satisfies μ=a A_*μ+(1−a) B_*μ, a=3/4. Write f_n for its normalized depth-n density on residues x≡1 mod3 modulo 3^(n+1), L_n=mean(f_n²), P pullback by x→4x (permutation). For n≥1 define g_n=3 f_(n−1)(2(x−1)/3) on x≡7 mod9 and zero elsewhere. Since B is a bijection onto that third of X, ||g_n||²=3 L_(n−1). The exact stationary equation f_n=aP f_n+(1−a)g_n gives
 3L_(n−1)=L_n+12||f_n−P f_n||².
This is merely expanding the squared norm of g_n=f_n+3(f_n−P f_n), using <f,f−Pf>=||f−Pf||²/2. No independence or torus-phase cancellation premise.

For an equivalent block form, group the cyclic 4-orbit into triples starting at the nonzero g_n site and moving by A. Between injections f_n values decay exactly by a. Normalize the three-site group average to h_n with mean 1 on its 3^(n−1) groups. Then h_n satisfies h_n=r S h_n+(1−r)G_n with r=a³=27/64 and S cyclic shift on groups. The source G_n is a permutation of f_(n−1). The three normalized local weights are proportional to 1,a,a², so
 L_n=(39/37)||h_n||², 
 L_n=(39/37)(L_(n−1)−(1728/1369)||h_n−S h_n||²).
This is a literal energy payment on the known source law. The second form follows from the same squared-norm identity, since r/(1−r)²=1728/1369. In particular the exact compensation for uniform bounded collision energy is the accumulated adjacent-group dissipation, not arbitrary high-frequency norm contraction. If L_n converges to finite L, the first identity forces ||f_n−P f_n||²→L/6. This is a necessary test, not the missing uniform bound.

## Finite, directed-rounding cylinder bank
The following exact integer interval recurrence verifies stationary collision energy through depth 14 (4,782,969 cells in the final layer), rather than simulating generic inputs. Multiply densities by Q=2^40 and use cyclic forward/backward sweeps with floor/ceil. Every interval contains the true stationary solution: stationary maxima ≤(48/37)^n, from the geometric renewal sum on one residue class mod3, so at n≤14 the initial bounds 0,100Q are valid. Each sweep applies monotone interval propagation to the exact equation. The arithmetic before division stays within safe JS integer range; final squared sums use BigInt.

```js
let Q=2**40,lo=new Float64Array([Q]),hi=new Float64Array([Q]);
for(let n=1;n<=14;n++){
 let N=3**n,M=3*N,idx=new Uint32Array(N),
     child=new Int32Array(N).fill(-1),x=1;
 for(let j=0;j<N;j++){
  idx[j]=(x-1)/3;
  if(x%9===7)child[j]=((2*(x-1)/3-1)/3)%(N/3);
  x=4*x%M;
 }
 let l=0,h=100*Q,wl=new Float64Array(N),wh=new Float64Array(N);
 let sweeps=Math.ceil(200/N)+2;
 for(let s=0;s<sweeps;s++)for(let j=N-1;j>=0;j--){
  let i=child[j],cl=i<0?0:lo[i],ch=i<0?0:hi[i];
  l=Math.floor(3*(l+cl)/4);h=Math.ceil(3*(h+ch)/4);
  if(s===sweeps-1){wl[idx[j]]=l;wh[idx[j]]=h;}
 }
 let sl=0n,sh=0n;
 for(let i=0;i<N;i++){sl+=BigInt(wl[i])**2n;sh+=BigInt(wh[i])**2n;}
 let den=BigInt(N)*BigInt(Q)**2n, scale=10n**12n;
 console.log(n, String(sl*scale/den), String((sh*scale+den-1n)/den));
 lo=wl;hi=wh;
}
```

Integer interval endpoints in units 10^(-12):
1: [1054054054049, 1054054054059]
2: [1065956999261, 1065956999278]
3: [1069532097524, 1069532097545]
4: [1070995213744, 1070995213771]
5: [1071514076114, 1071514076147]
6: [1071753995128, 1071753995167]
7: [1071855563732, 1071855563777]
8: [1071898573996, 1071898574046]
9: [1071916813727, 1071916813783]
10: [1071924658216, 1071924658278]
11: [1071928058658, 1071928058726]
12: [1071929515092, 1071929515166]
13: [1071930143036, 1071930143116]
14: [1071930412677, 1071930412763]

From depths 9 through 14 the observed detail-energy ratio ΔL_n/ΔL_(n−1) stays between 0.42 and 0.44 (direct interval comparison; n=9 ratio ≈.424). This is finite evidence of rapid decay for the actual stationary law, contrasting sharply with arbitrary packet norm growth. It gives a certified LOWER bound L_∞≥1.071930412677, not an upper bound. Even the monotone sequence of tight finite intervals does not rule out a late regime change. The remaining task is an all-depth upper bound on the unobserved detail tail or a law-specific argument (the existing arbitrary-input operator route is obstructed).
