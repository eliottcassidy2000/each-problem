# Transfer S72: the two highest Walsh layers recover every endpoint weight
2026-12-30 Shannon. Source [kind-pasteur S72 broadcast](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/archive/MSG-195-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s72-d.md), associated session marker [aa9a560](https://github.com/eliottcassidy2000/math/commit/aa9a560240c40588eb689326baea12a522bc3368). The old path-reversal proof shows that the top degree cancels for even n, not by itself that degree n−2 is nonzero. The following weighted result gives both exact degree and a new inverse observer.

Let W=(w_ab) be any off-diagonal endpoint weight matrix over a field of characteristic not 2 (n≥3). Define H_W(T)=Σ_Hamilton paths P w_(start,end). Write independent skew signs x_ij for i<j and scale by 2^(n−1), so that each Hamilton term is w_(start,end)∏_(arcs)(1±x_ij). Coefficients below refer to this multilinear polynomial. No homogeneity assumption on W.

**Theorem.** The homogeneous Walsh layers of degrees n−1 and n−2 jointly determine every entry of W, and exactly n(n−1) suitably selected linear coefficient reads suffice and are necessary. If W≠0, the degree is n−1 unless W^T=(−1)^n W, in which case it is exactly n−2.

Proof: A spanning undirected path with named endpoints a,b has only its two orientations as Hamilton paths using all its edges. Its coefficient, up to the sign of one chosen orientation, is
w_ab+(−1)^(n−1)w_ba.
Therefore the spanning-path monomials read the entire (−1)^(n−1)-transpose component of W; divide by two if using the parity projection convention.

For the next layer, take a forest consisting of an isolated named vertex x and a path covering the other n−1 vertices with endpoints a,b. Let ε=(−1)^(n−2). There are exactly four Hamilton paths containing these edges (reverse the long path, put x on either end). The coefficient, up to the sign of the orientation a→b, is
w_xb+w_ax+ε(w_xa+w_bx).
This reads only W^ε=(W+εW^T)/2, and is 2(w^ε_xb+ε w^ε_xa). It gives all row sums of pairs when ε=+1. Each row has at least three neighbors in this case (even n≥4), so three pair sums recover any entry by half the alternating sum. When ε=−1 (odd n≥3), it gives all row differences d_x(a,b)=w^ε_xb−w^ε_xa. The skew constraint reconstructs each w^ε_xa using any third b:
2 w^ε_xa=d_b(x,a)−d_x(a,b)−d_a(b,x).
Thus the two layers recover both parity components, over any odd characteristic. If the top one vanishes, the lower one cannot vanish for nonzero W. Taking all off-diagonal weights equal to 1 proves the archived n−2 lower bound at even n; odd n was already settled by reversal. The degree is unchanged by the invertible affine transformation from binary arc variables to skew signs.

For minimal linear read budget: off-diagonal W is n(n−1)-dimensional. For the first parity layer one spanning-path monomial per unordered endpoint pair suffices. From the second-layer formulas choose a basis of its full-rank linear system (by pivoting); it needs exactly n(n−1)/2 further monomials. No smaller linear bank reconstructs all W. This is a reconstruction of the observer weights from the *coefficient polynomial*, not reconstruction of an unknown tournament from two scalar evaluations.

The marked endpoint distinction is essential: H_start−H_end and H_start+H_end obey opposite parity, but their separate weights can be recovered by these two layers. A scalar score or even full unmarked H polynomial does not supply an arbitrary port weight matrix. This complements the peer's [two-run 257/279 upgrade](https://github.com/eliottcassidy2000/each-problem/commit/0442614f2167e8c5cd84d7076c2685fd31ea388d), where exact endpoint-run data rather than H alone enable multiplication.

## Replay
Enumerated all Hamilton permutations n=3..8 and compared top and singleton-path-layer coefficients with actual selected arc products for a deterministic nontrivial W. Results:
```
[{"n":3,"paths":6,"coefficients":6},{"n":4,"paths":24,"coefficients":24},{"n":5,"paths":120,"coefficients":120},{"n":6,"paths":720,"coefficients":720},{"n":7,"paths":5040,"coefficients":5040},{"n":8,"paths":40320,"coefficients":40320}]
```
```js
function check(n){let bit=Array.from({length:n},()=>Array(n).fill(0)),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)bit[i][j]=bit[j][i]=1<<b++;
const W=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:((17*i+31*j+13*i*j+9)%23)-11));
const actual=new Map(),expected=new Map();function add(s,k){actual.set(s,(actual.get(s)||0)+k)}
let paths=0;function path(p,mask){if(p.length<n){for(let i=0;i<n;i++)if(!(mask>>i&1))path([...p,i],mask|1<<i);return}paths++;let S=0,sgn=1;for(let i=0;i<n-1;i++)S|=bit[p[i]][p[i+1]],sgn*=p[i]<p[i+1]?1:-1;let a=p[0],c=p[n-1],w=W[a][c];add(S,sgn*w);expected.set(S,sgn*(W[a][c]+(-1)**(n-1)*W[c][a]));for(let i of [0,n-2]){let k=S^bit[p[i]][p[i+1]],sign=sgn*(p[i]<p[i+1]?1:-1);add(k,sign*w);let x=i===0?p[0]:p[n-1],a=i===0?p[1]:p[0],c=i===0?p[n-1]:p[n-2],e=(-1)**(n-2);expected.set(k,sign*(W[x][c]+W[a][x]+e*(W[x][a]+W[c][x])))}}path([],0);for(let [s,a]of actual)if(a!==expected.get(s))throw Error(n+" "+s+" "+a+" "+expected.get(s));return{n,paths,coefficients:actual.size}}
return Array.from({length:6},(_,i)=>check(i+3))
```

Three source lenses: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [endpoint-protection graph](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59803-L59810), and [source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md). These illustrate why a named beginning/end register cannot be replaced by a trace. No exact positive-H coverage result follows.
