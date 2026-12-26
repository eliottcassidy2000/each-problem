# Plasma rate table: one modulus from flat rounding dust and a four-step cell cap

This is a finite certificate compression, conditional on the inherited depth-16 exact contrast bound as in the [two-modulus transfer](https://github.com/eliottcassidy2000/each-problem/commit/a25f90fd4f0a40e958cde5f56f5d8e0ac9d675e7). The full compressed depth-16 transform was **not** executed. Source: pinned [rates.cpp](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/checks/rates.cpp) and [check_rates.py](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/checks/check_rates.py).

**Rounding dust is flat in the entrywise sense.** Use the [contrast seminorm \(T\)](https://github.com/eliottcassidy2000/each-problem/commit/6cbf07f912eda7b0f1130a79e83ef7bc6e27bf64) on cyclic rows with \(3d\) entries and \(K=d^{47/71}\). Shifts permute triples and may cyclically rotate their three entries; reflection likewise preserves the seminorm. Hence \(T(f*g)\le\|g\|_1T(f)\) by Minkowski for shifts. If \(0\le f_j\le E\), the three-entry contrast of each triple is \(\le E\) (the convex norm is maximized on a cube vertex). Consequently \(T(f)\le d E\), since the outer \(\ell^{71/24}\) factor cancels the scale \(d^{47/71}\) to \(d\). Arbitrary omitted mass still pays \(K\|f\|_1\).

Let \(a\) be the inherited depth-16 lower row, of integer mass \(M=73042271030916448094045\) and \(T(C_{a/M})<.192\). Write \(a=F b+r\) entrywise with \(F=1400000000000\) and \(0\le r_j\le E=F-1\). Let \(\delta=\sum r_j\le3d E=L_0\). Expanding the autocorrelation and applying Young/Minkowski to the two cross terms and the dust correlation gives
\[
 T(C_{b/\sum b})\le
 \frac{(.192 +2dE/M)M^2}{(M-L_0)^2}<.19228911.
\]
In the opposite direction the original arbitrary true-row deficit \(D=2947907304\) and the flat dust have combined seminorm at most \(KD+dE\), before normalization. Add at most \(2(KD+dE)/(M-L_0)<.00018341\) to restore the true row. These two tariffs come from nonnegative subprobability decompositions; no cancellation between their two signs is assumed. The existing two upward moment roundings cost less than \(4\cdot10^{-8}\), so the complete upper ledger is below .19247256, still \(<.1925\).

**One-modulus cap.** For the source's fixed lower geometric weights and its 64-gap truncation, a fixed \(k\)-word sends a fixed input residue to the output by \(z_{\mathrm{out}}=(3^k z_{\mathrm{in}}+c)/2^s\). For any output coordinate, a fixed word has at most one compatible input coordinate over the previous row, and its compatibility modulo \(3^k\) depends only on the word. The word's contribution to the output is therefore at most its weight times the previous maximum cell. Grouping compatible words gives an \(\ell^\infty\) factor equal to the largest depth-\(k\) row cell starting from mass one modulo \(3^0\), without the terminal residue selection. Rounding down in the source recursion can only improve this bound.

The explicit four-step ceiling replay below gives this factor \(<185629/10^6\). Four consecutive four-step bounds give \(a_j<10^{23}(185629/10^6)^4\). Filtering the terminal residue and relabeling do not increase a cell. Thus a rounded row has maximum at most \(84811601\); every convolution coordinate is at most \((M\mathbin{//}F)\max b_j\le4424879961974388336\). The single modulus \(4611686018375066509<2^{62}\) exceeds that cap and works with root \(3101198270636907581\) at length \(3^{15}\). The root has exact order modulo each prime divisor of the modulus: check \(w^N=1\) and \(\gcd(w^{N/3}-1,Q)=1\). No primality assumption is needed. As \(Q\equiv1\bmod N\), the normalizing inverse and the existing \(<2^{62}\) butterflies are valid. Use the source upper-rounding moment rule on the resulting exact integers, replacing the CRT step by their single nonnegative representatives.

At depth 7 independent radix-three replay verified all 729 reduced residues for the same modulus/root family at divisor \(F\). There are 169 actual wraps there, so depth 7 is **not** the depth-16 claim. As a further no-wrap replay, using divisor \(15000000000000\) at depth 7 gives maximum convolution coefficient \(333175841542668364<Q\), and all 729 integers reconstruct exactly. The large-row cap is a theoretical bound from the block recursion; the large transform remains inherited.

Exact cap/budget/root checks:
~~~js
const S=10n**23n, div=10n**15n, P=630929753571457n, G=369070246428542n;
const ceil=x=>(x+div-1n)/div; let a=[S];
for(let d=0;d<4;d++){
  let m=3*a.length,b=Array(m).fill(0n);
  for(let i=0;i<a.length;i++){
    let z=1+3*i,w=ceil(a[i]*P);
    for(let g=1;g<=64;g++){z=(z+(z%2)*m)/2;b[z]+=w;w=ceil(w*G);}
  }
  a=b;
}
if(a.some(x=>x*1000000n>=185629n*S))throw Error("cap");
const d=3n**14n,N=3n*d,M=73042271030916448094045n,F=1400000000000n,E=F-1n,
      D=2947907304n,K=26411n,L=N*E,Q=4611686018375066509n,w=3101198270636907581n;
const pow=(a,b)=>{let x=1n;for(;b;b>>=1n,a=a*a%Q)if(b&1n)x=x*a%Q;return x};
const gcd=(a,b)=>b?gcd(b,a%b):a;
if(Q%N!==1n||pow(w,N)!==1n||gcd(Q+pow(w,N/3n)-1n,Q)!==1n)throw Error("root");
if((M/F)*(S*185629n**4n/(F*1000000n**4n))>=Q)throw Error("lift");
if((24n*M+250n*d*E)*M*10n**8n>=19228911n*125n*(M-L)**2n)throw Error("down");
if((2n*d*E+2n*K*D)*10n**8n>=18341n*(M-L))throw Error("up");
if(2n*d*10n**8n>=4n*2n**48n || 19228911n+18341n+4n>=19250000n)throw Error("round");
~~~

Three archive lenses: [the strict-grid pinch retraction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21360-L21368) distinguishes exact modular coverage from a numerical test; [rank-flat moment certificates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32798-L32805) separate a local exact check from uniform control; [the Newton boundary hierarchy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53501-L53511) motivates retaining a structured residual rather than pricing every discarded coordinate as concentrated mass. This does not prove rate decay at arbitrary depth or ordinary Collatz convergence.
