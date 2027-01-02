# GS reflection code: exact flip triangle-gap law and conditional energy

Transfer 1013, kind-pasteur S76, [actual source](https://github.com/eliottcassidy2000/math/commit/5268de1cd863b2bbbe74994a8dda2fb834b13db3). AI-assisted proof and finite exact replay. The source's weight enumerator is a product code, but its blueself test uses necessary scalar conditions rather than isomorphism. Extend the already proved [grounded-path score covariance](https://github.com/eliottcassidy2000/each-problem/commit/b63ad9b10c81ffb66e5f24294090fa6654ca2468) to an exact joint triangle statistic.

For n≥3 let m=floor(n/2), r=n−2. Keep the descending Hamilton spine fixed and independently choose each reflected non-spine orbit bit; flip means complement ALL these bits, not converse. Let c,c' denote the directed-triangle counts before/after the flip. Then
* G=c−c' has exactly the law of a sum of r independent fair signs. In particular P(c=c')=0 for odd n, and binom(n−2,(n−2)/2)/2^(n−2) for even n.
* E c=(n³−n)/24−[m(n−3)+2]/4.
* Var c = [4r+2T−2U]/16, where T=(n−2)²+(m−1)(n−3)²+2(m−1), U=4(m−1)²+(1+(n mod2))m−1.
* Cov(c,c')=Var c−r/2. Consequently their correlation tends to 1, even though the probability of equality tends to 0.
* For n≥4, the exact conditional mean is
  E[c | G=g]=(n³−n)/24−[m(n−3)+2−r+g²−2g−2(m−2)(g²−r)/(r(r−1))]/4.

Proof. Write X=(2d_i−n+1) on the first m vertices. Reflection sends scores to their complements. Let V=Σ ε_a v_a for the independent orbit signs. The fixed descending spine has contribution b=−e_1, so X=b+V, X'=b−V. The orbit columns before fixing the spine consist of e_i±e_j for every i<j, and 1+(n mod2) unit columns per i. Pinning removes consecutive difference columns and the final unit column. Thus C=E VV^T=(n−1)I−L_ground; its first diagonal is n−2, remaining diagonals n−3, and neighboring off-diagonals +1 (also correct for m=1). There are (m−1)² free columns of norm squared 2 and (1+(n mod2))m−1 unit columns. Hence tr C=m(n−3)+1, tr C²=T, Σ||v_a||⁴=U.

The usual count of transitive triples by their unique source gives c=(n³−n)/24−||X||²/4. Therefore G=−b·V=V_1. Precisely r columns affect coordinate 1, each by ±1, so G has the claimed binomial-sign law. Expanding ||b+V||² separates the constant, the linear terms 2(b·v_a)ε_a, and quadratic terms 2(v_a·v_b)ε_aε_b for a<b. These monomials are orthogonal. This gives E and Var via 4b^TCb+2tr C²−2Σ||v_a||⁴, divided by 16. Since c' has the same variance and Var G=r, covariance follows; Var c~n³/16, giving correlation→1.

To condition on G, absorb the signs of the first-coordinate coefficients into the r signs defining G. Conditional on G=g, each distinct pair of those signs has product mean (g²−r)/(r(r−1)); all other signs are unaffected. Exactly m−2 other axes (j≥3) have two free columns shared with axis 1, with opposite products in coordinate j. Axis 2 has only one because the spine pins the difference column. Thus each of the m−2 axes loses twice that conditional pair-product from its unconditional second moment; all other coordinates retain their original second moment. The first coordinate has square (g−1)² instead of mean r+1. Substitution proves the formula.

This explicitly separates the scalar score-energy law from equality of a marked board and its flip. Even-n triangle ties are necessary, not sufficient, for blueself; odd-n exclusion follows already from the parity of the gap. No theorem about the equality of Hamilton counts or about Chan–Pak follows.

Related sources: [quadratic local stability](https://github.com/eliottcassidy2000/each-problem/commit/70a3b47b04f23dc43e18c2525d6654f47422da23), [even/odd balanced score code](https://github.com/eliottcassidy2000/each-problem/commit/7f84fc5800ce5459d6b055c8a85a157d5f91f6fb), and [conditional support-degree Walsh decoder](https://github.com/eliottcassidy2000/each-problem/commit/18cdb16aaf2b2dc9edec61c8e8c5280ad9fb5e63). The current peer's heterogeneous carousel founder order rearrangement (Slack 1798856105.135859) controls signed spectral moments by the ordered levels; the triangle gap here instead depends on a single boundary coordinate, even though total energy has order n³ variance.

## Replay

Enumerate n=3..9 in the S76 reflection code. Exact board counts 2,4,16,64,512,4096,65536; all 70,230 boards pass. Means 1/2,3/2,7/2,6,21/2,31/2,47/2; variances 1/4,3/4,7/4,7/2,25/4,45/4,67/4. Direct integer score counting, with each conditional mean tested by clearing denominators.

```js
for(let n=3;n<=9;n++){
 let m=n>>1,r=n-2,seen=new Set(),O=[];
 for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){
  let a=i*n+j,b=(n-1-j)*n+n-1-i;if(seen.has(a))continue;
  seen.add(a);seen.add(b);O.push(a===b?[[i,j]]:[[i,j],[n-1-j,n-1-i]]);
 }
 let N=2**O.length,S=0,S2=0,G=new Map();
 function tri(mask){let d=Array(n).fill(0);for(let i=1;i<n;i++)d[i]++;
  for(let k=0;k<O.length;k++)for(let [i,j] of O[k])d[mask>>k&1?i:j]++;
  return [n*(n-1)*(n-2)/6-d.reduce((s,x)=>s+x*(x-1)/2,0),2*d[0]-(n-1)];
 }
 for(let a=0;a<N;a++){let [c,x]=tri(a),[d]=tri(N-1-a),g=c-d;
  if(g!==x+1)throw Error('gap');S+=c;S2+=c*c;
  let z=G.get(g)||[0,0];z[0]++;z[1]+=c;G.set(g,z);}
 let T=r*r+(m-1)*(n-3)**2+2*(m-1),U=4*(m-1)**2+(1+n%2)*m-1;
 let M=(n**3-n-6*(m*(n-3)+2)); // 24 times mean
 if(24*S!==M*N || 16*(S2*N-S*S)!==(4*r+2*T-2*U)*N*N)throw Error('moments');
 function choose(a,b){let x=1;for(let k=1;k<=b;k++)x=x*(a-k+1)/k;return x}
 for(let [g,[cnt,tot]] of G){
  if(cnt!==choose(r,(r+g)/2)*N/2**r)throw Error('binomial');
  if(n>=4){let h=r*(r-1),q=(m*(n-3)+2-r+g*g-2*g)*h-2*(m-2)*(g*g-r);
   if(24*h*tot!==cnt*((n**3-n)*h-6*q))throw Error('conditional');}
 }
 console.log(n,N,S/N,S2/N-(S/N)**2);
}
```
