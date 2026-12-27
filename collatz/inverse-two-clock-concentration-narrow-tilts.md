# Physical inverse Collatz concentration with a narrower two-clock window

This replays the initial two-tilt upper banks and narrows the concentration window for the actual root 5. In the set of odd positive units whose first arrival at 5 uses at most h halvings, let r count accelerated odd steps until arrival. The fraction with **r≤0.240h or r≥0.264h** is O((100000/100001)^h). This is a literal inverse-tree count. It does not imply a limiting point mass at 1/4, an exact clock growth rate, or Collatz convergence.

## Tilt certificates

Use P_z v(y)=Σ z^e v((2^e y−1)/3) over e≥1 giving a unit predecessor. On odd positive units this is the physical inverse, not an independent parity model. For m=3^k the row sees y modulo 3m; 2 generates the units of 3m. In power-of-two cyclic order the exact discounted row satisfies H_i=z(H_(i+1)+g_(i+1)), with g_i equal to the predecessor weight at guarded residues 4 and 7 modulo 9 and zero otherwise. If all v≤M=10^6, `ceil((z M+1)/(1−z))` bounds every true H. Starting at that value and rounding every backward update **up** therefore gives an upper certificate on every cyclic row, including on the second sweep. Maximize over the three lifts of each unit modulo m; if the target iteration has not been reached, rescale by the maximum rounded row and floor at scale M. The rounding and construction are integer arithmetic and do not assume a stationary limit.

Here are exact worst-row ratios at the indicated zero-based iterations, with rational upper λ:

| z | depth k | iteration | exact max upper-row ratio | λ |
|---|---:|---:|---:|---:|
| 0.78 | 10 | 10 | 562937/474552 | 1.188 |
| 0.72 | 12 | 24 | 322069/373241 | 0.863 |
| 0.758 | 13 | 27 | 787473/753880 | 1.044561 |
| 0.735 | 13 | 32 | 622071/671981 | 0.925728 |

Every potential is strictly positive, so P_z^r 1(5)≤Cλ^r. Multiplying by z^(−h) counts all r-step paths with halving cost at most h, with no double-counting of starts, as 5 is not periodic. For the long and short odd-step tails, sum the geometric bounds in r (λ<1 and λ>1, respectively). The [exact 41-cutoff lower bank](https://github.com/eliottcassidy2000/each-problem/commit/36e6f5600c4aeccf2b476a49ba4a59782cb1e97f) gives total size at least c q^(−h), q=0.7501, by stopping at h−40. Thus a tail with odd-step threshold a has relative upper rate (q/z)λ^a. For the narrow window choose a=6/25 and 33/125. Both exact comparisons to 100000/100001 are checked below. The argument controls odd steps relative to the stated total budget h, not relative to the individual path's spent halving cost.

The same upper tilt also gives an optional two-dimensional read: the intersection of either odd-step tail with an actual halving cap floor(τh), 0<τ≤1, has relative base at most q z^(−τ) λ^a. This follows from the same geometric sum, without assuming independence between the two clocks.

Archive lenses: [weighted Pollock diagonal cost](https://github.com/eliottcassidy2000/math/commit/0e6648fd7d58c81824b86ab3fb59f7690d7526db) retains the contribution altered by a tilt; [periodic envelope quadrature](https://github.com/eliottcassidy2000/math/commit/fe780326224443bc8df4f5aced1ab27ef1bc1c52) separates a fixed periodic model from a continuous bound; [odd-group minimax from a tilted moment](https://github.com/eliottcassidy2000/math/commit/e2082e7eb73986c4e816f853bfbbd62763056cd4) uses the same one-sided moment budget without pretending the underlying read is uniform.

## Replay
Compile the C++ below and call it with (10000z,k,iteration), using the last row. The first two cases reproduce the original wider-window certificates; the last two are the new narrow tilts. The rational comparison uses the printed numerator and denominator, not its decimal display.

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 int z=stoi(argv[1]),k=stoi(argv[2]),I=stoi(argv[3]),B=10000,m=1;for(int s=0;s<k;s++)m*=3;
 int L=2*m; vector<int> x(L),v(m),w(m),row(L);
 x[0]=1;for(int i=1;i<L;i++)x[i]=(2*x[i-1])%(3*m);
 for(int i=0;i<L;i++){int p=x[(i+1)%L];row[i]=(p%9==4||p%9==7)?(p-1)/3:0;}
 for(int y=1;y<m;y++)if(y%3)v[y]=1000000;
 for(int it=0;it<=I;it++){
   fill(w.begin(),w.end(),0);int H=(z*1000000LL+B+(B-z-1))/(B-z);
   for(int j=0;j<2;j++)for(int i=L-1;i>=0;i--){
    H=(z*(H+1LL*v[row[i]])+B-1)/B;
    if(j){int y=x[i]%m;w[y]=max(w[y],H);}
   }
   int cap=0,yi=1;
   for(int y=1;y<m;y++)if(y%3){cap=max(cap,w[y]);if(1LL*w[y]*v[yi]>1LL*w[yi]*v[y])yi=y;}
   cout<<z<<" "<<k<<" "<<it<<" "<<w[yi]<<"/"<<v[yi]<<" "<<setprecision(15)<<1.0*w[yi]/v[yi]<<endl;
   for(int y=1;y<m;y++)if(y%3)v[y]=(1000000LL*w[y])/cap;
 }
}
```

```js
for(const [z,l,m,d] of [[7580n,1044561n,6n,25n],[7350n,925728n,33n,125n]]){
 if((z*100000n)**d*1000000n**m <= (7501n*100001n)**d*l**m) throw Error('tail threshold failed');
}
```
