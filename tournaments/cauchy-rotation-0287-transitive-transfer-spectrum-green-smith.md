# Rotation 287 — S25b: transitive transfer exact spectrum, Green kernel and Smith torsion

Pinned [S25b](https://github.com/eliottcassidy2000/math/commit/f278136069cb2bae4cbd3dcc820c2359a84a9f48) finds Fibonacci determinant for the alternating tridiagonal transfer matrix, but conflates left multiplication with similarity and thus gives incorrect Chebyshev-node eigenvalues. The later archive determinant script already notices this distinction. We derive the actual symmetric spectrum as well as full inverse and modular kernel. This is a transfer-specific exact Fibonacci dictionary, not a numerical echo.

Let n≥1 and T_n transitive, its unique Hamilton path in natural order. In one-based coordinates M_ii=(−1)^(i−1), M_(i,i+1)=M_(i+1,i)=(−1)^(i−1), all other entries zero. Write D=diag((−1)^(i−1)), U the upper unit shift. Left multiplication gives DM=I+U−Uᵀ, not DMD. Thus a real skew tridiagonal plus identity is not similar to the real symmetric M.

## Actual spectral law

Squaring M cancels every adjacent-index offdiagonal entry; distance-two entries are −1; diagonal is 3 internally and 2 at ends (n=1 is 1). Thus M² splits by index parity.

* n=2m+1: one block of size m+1 with both end diagonals 2, the other size m with all diagonals 3. Their spectra are respectively 3−2cos(kπ/(m+1)) for k=0..m and k=1..m. Use the Neumann cosine vectors cos((j−1/2)kπ/(m+1)) and Dirichlet sine vectors sin(jkπ/(m+1)). The k=0 eigenvalue1 is supported on odd indices and M acts there by +1. For each k≥1 the paired two-dimensional eigenspace has M diagonal +1 and −1 on its parity basis, hence trace zero and eigenvalues ±√(3−2cos(kπ/(m+1))).
* n=2m: both blocks size m, with one end 2, remaining diagonal 3 (reflections of each other). Mixed Neumann/Dirichlet gives eigenvalues 3−2cos((2k−1)π/(2m+1)), k=1..m. Again each paired eigenspace splits into ±√ of that value.

All eigenvalues have absolute value between 1 and √5 (upper strict), so this transfer is uniformly well-conditioned, contrary to a putative cosine node tending to zero. For odd n trace1, even n trace0. The determinant is (−1)^(n(n−1)/2)F_(n+1), follows equivalently from DM's tridiagonal continuant with diagonal1, upper1, lower−1.

## Green inverse and integral Smith layer

For i≤j one has

  (M⁻¹)_ij = (−1)^(i−1) F_i F_(n−j+1) / F_(n+1),

and symmetric extension. Proof: cofactor for (DM)⁻¹ has factors F_i and F_(n−j+1) from the leading/trailing continuants, times (−1)^(i+j); right multiplication by D supplies (−1)^(j−1). Or check directly using Fibonacci recurrence, including both boundary equations. This gives exponential off-diagonal decay |M⁻¹_ij|≤φ^(−|i−j|) using elementary Fibonacci bounds.

There is a unit (n−1)-minor (first n−1 rows, last n−1 columns), triangular with signed unit diagonal, so all first n−1 Smith factors are one. The sole residual factor is F_(n+1). Over Z/q, the exact kernel size is gcd(q,F_(n+1)), with every vector x parameterized by its first coordinate t:

  x_i=(−1)^(i−1)F_i t,    F_(n+1)t=0 mod q.

Indeed DM x=0 gives x_2=−x_1 and recurrence x_(i+1)=x_(i−1)−x_i, followed by final boundary equation. This resolves the entire modular torsion observer with one named coordinate; if F_(n+1) is a unit, no ambiguity. The number of modulus residues lost is exactly gcd(q,F_(n+1)), not a loss of real conditioning. This links Zeckendorf/Fibonacci growth, modular multiplication and the resource-count point of view with the actual transfer matrix.

## Replay

676,700 exact BigInt checks through n=100 verify M² block entries and every numerator of the Green matrix identity. The determinant proof and Smith argument cover all n, no asymptotic assumptions.

Three roots: S25b determinant, archive Fibonacci determinant correction, S23 endpoint alternation. Peer Wilson composite torsion observer makes the distinction between uniform real spectral conditioning and finite cyclic kernel concrete; each hidden modular state here is detected by one named coordinate. This concerns transitive transfer M, not the interval circulant tournament's different representation profile Q or unrestricted H-count realization.

```js
function test(N){let fib=[0n,1n];for(let i=2;i<=N+1;i++)fib.push(fib[i-1]+fib[i-2]);let fail=0,checks=0;for(let n=1;n<=N;n++){let a=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j||Math.abs(i-j)===1?(Math.min(i,j)%2?-1n:1n):0n));let num=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{let lo=Math.min(i,j),hi=Math.max(i,j);return (lo%2?-1n:1n)*fib[lo+1]*fib[n-hi]}));for(let i=0;i<n;i++)for(let j=0;j<n;j++){let v=a[i][i]*num[i][j];if(i>0)v+=a[i][i-1]*num[i-1][j];if(i+1<n)v+=a[i][i+1]*num[i+1][j];if(v!==(i===j?fib[n+1]:0n))fail++;checks++;let s=a[i].reduce((z,v,k)=>z+v*a[k][j],0n),expect=i===j?BigInt(1+(i>0?1:0)+(i+1<n?1:0)):Math.abs(i-j)===2?-1n:0n;if(s!==expect)fail++;checks++}}return {N,checks,fail}}
console.log(test(100));
```
