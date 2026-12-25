# Transfer 413 — Sharp signed-path valuation on strong tournaments and SF-zero counterexamples

Source [Opus S35c10](https://github.com/eliottcassidy2000/math/commit/43fc93060744978157d656d0fddb2dc17af5e6e1). The archive conjectures a lower 2-adic divisibility of the signed Hamilton permanent and asks whether an odd-order self-flip board always has nonzero signed read. The Mersenne tangent theorem now gives a *sharp* minimum for every odd order, even requiring strongness. The SF-zero assertion fails at the next odd order where zero is arithmetically possible.

Let S(T)=2^(n-1)W(0) be the signed Hamilton permanent, n=2m-1. From [Transfer 400](https://github.com/eliottcassidy2000/each-problem/commit/6e1afae6a4a7ac04f0a700f8368d5b4b3a148671), if m=2^a then v2(S)=n-1-a universally. If m=2^a+s, 0<s<2^a, then v2(S)>=n-a, with equality precisely when
 c_(2s+1)(T)+1[s=2^(a-1)] is odd.
Here we prove the latter lower value is attained by a strong tournament at every non-Mersenne odd n>=5.

## Strong parity steering
Put l=2s+1. Choose an arbitrary (n-2)-site founder A. Add two singleton sites x,y with A->x->y->A (cyclic suspension). This is strong for every A. Every mixed directed l-cycle has a unique path segment of l-2 old vertices followed by x,y, because x,y each occur at most once and the cross arcs force their ordering. Thus the number of mixed l-cycles is sum_{S subset V(A), |S|=l-2} H(A[S]). Rédei parity makes this sum congruent to binom(n-2,l-2) mod2. The internal cycles contribute c_l(A), giving
  c_l(C3[A,x,y]) = c_l(A)+binom(n-2,l-2) mod2.

Both values of c_l(A) mod2 are realizable: take A transitive (zero), or one strong l-site extreme-return core, plus ordinal singleton padding (one spanning l-cycle). This is possible since l<=n-2 for every admissible a,s. Hence both parities of c_l on the entire strong suspension are realized. Select the one satisfying the sharp tangent test. Therefore
  min_{strong T of order n} v2(S(T)) =
   n-1-a if m=2^a,
   n-a if 2^a<m<2^(a+1).
Identical bounds hold without strongness. At even order S is identically zero by path reversal. At Mersenne order the minimum is universal; at other odd orders there are strong witnesses attaining it and strong witnesses with strictly higher valuation (zero allowed). No complete higher-valuation spectrum claimed.

## Odd self-flip zeros
At order nine the exact 3408 SF tilings from [Transfer 397](https://github.com/eliottcassidy2000/each-problem/commit/cd1e486b3385738a835db4717a566149ca90a6d0) contain 176 tilings with S=0 in 84 distinct isomorphism classes, none of them self-converse. Thus the archived conjecture that all odd SF boards have nonzero signed permanent is false.

Example anchored nonpath bit mask 37379267 (lex pairs i<j-1; bit 1 means backward; consecutive path arcs forward). Its adjacency is
  010011110
  001011000
  100110110
  110011000
  000001111
  001000101
  010100011
  010101001
  111100000
It has H=2781 and W(0)=0. The mask is among the exact signed-permutation XOR solutions, not a heuristic class comparison. The stronger SC+SF nonzero conjecture survives at 9 and remains open beyond the tested orders.

A related exact flip identity: in any marked tiling with endpoint outdegrees a,b, c3(flip T)-c3(T)=a-b-1 by the score-square formula. For GS, a+b=n-1, so odd-order GS flip always changes c3 parity. At 9 this crosses the *necessary* zero-parity wall from Transfer 400, but it does not force an actual zero on either side.

## Replay zero count
Use the full SF-mask inverse permutation scan from Transfer 397 and the signed endpoint subset DP:
```js
function w0(A){let n=A.length,N=1<<n,D=new Float64Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(D[s*n+i])for(let j=0;j<n;j++)if(!(s>>j&1))D[(s|1<<j)*n+j]+=D[s*n+i]*(A[i][j]?1:-1);return A.reduce((a,_,i)=>a+D[(N-1)*n+i],0)/2**(n-1)}
function anchored(n,bits){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0n;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=j===i+1?0:Number((bits>>k++)&1n);A[i][j]=1-a;A[j][i]=a}return A}
console.log(w0(anchored(9,37379267n)));
```
Filtering the output mask list by this exact zero and canonicalizing as in Transfer 397 gives the reported 176/84/0 counts.

Archive lenses: [root packet formalization](https://github.com/eliottcassidy2000/math/commit/fb207a8f9e65b2604ac491d9a100f17c6ec8fb30), [4-subset local-transitivity census](https://github.com/eliottcassidy2000/math/commit/ca93390b932d56bd4e81288e75380d6617c99875), [cyclotomic 7/21 echoes](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e). The last is a numerical echo, not a proof of the Hamilton gaps; the present result uses exact cycle lengths and binomial parity. Peer [Parmenides's depth-two H-1 valuation](https://github.com/eliottcassidy2000/each-problem/commit/b388e6ac0cd1dc3b20b467ebb50c3b7644ffd691) uses the same cyclic suspension to steer a different observed integer; here the odd-cycle parity is sufficient to attain the universal signed-read lower bound. No claim that every higher value or zero is realized.
