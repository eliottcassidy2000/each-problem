# Transfer 591 — Hamilton log-variance does not retain a persistent bulk scale

Source: [S108b](https://github.com/eliottcassidy2000/math/commit/a667680ea7a5c2bb949d96dd67de75d79ea17458), both delve_warnings.py and its output. The archived variance-energy formula omits mixed path-block terms. Its Monte Carlo log-variance trend is not a proof of a new limiting scale. Use the [corrected even-block energy and score CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) and the [marked/scalar mesoscopic separation](https://github.com/eliottcassidy2000/abstract-structures/commit/c68f56e8dc572782056ec604e6185b354c02620c).

**Theorem.** For independent fair tournament arcs, H the Hamilton-path count, μ=n!/2^(n−1), Z=H/μ−1, L=log(H/μ), one has
- P(|Z|>a)=O_{a,A}(n^(−A)) for every fixed a>0 and A>0;
- E[(L−Z)^2]=O(n^(−2));
- Var(log H)=2/n+O(n^(−3/2)), E[L]=−1/n+O(n^(−3/2)), and sqrt(n/2)L converges to a standard normal. In particular the archive's ratio Var(log H)/log(1+CV²) tends to 1, not a persistent larger scale.

Proof. The corrected bound on the Walsh energy E_{2k} is at most (4/n)^k/k!. Let U be the sum of levels 2,...,2K, V=Z−U. Then ||U||₂=O(n^(−1/2)), ||V||₂²=O_K(n^(−K−1)). For fixed K and any fixed p≥2, Boolean-cube hypercontractivity gives ||U||_p≤(p−1)^K||U||₂. Choosing K≥A and p≥2A, Markov at a/2 gives the first bound. This argument does not bound high p uniformly in n.

On G={|Z|≤1/2}, |L−Z|≤C Z². On G∩{|V|≤1}, Z⁴≤8(U⁴+V⁴)≤8(U⁴+V²); on G∩{|V|>1}, use Z⁴≤1≤V². Thus E[1_G(L−Z)²]=O(n^(−2)), taking K≥2. Every tournament has a Hamilton path, so 1≤H≤n!, giving |L|≤O(n log n) deterministically. On G^c, E[1_Gc L²]=O(n^(-A+2) log²n). Also E[1_Gc Z²]≤2(E[U⁴]P(G^c))^(1/2)+2E[V²]=O(n^(−2)) for large fixed A,K. Combine. The variance claim follows from Var(Z)=2/n+O(n^(−3)) and Cauchy–Schwarz. The distribution claim follows from the score CLT and the L² approximation.

For the mean, Taylor on G gives L=Z−Z²/2+O(|Z|³). E[1_G |Z|³]=O(n^(−3/2)) by splitting at |V|=1 and applying ||U||₃, E[V²]. E[1_Gc |Z|] and E[1_Gc Z²] are O(n^(−2)) by taking K and A large, and the deterministic log bound handles L on G^c. Thus E[L]=−Var(Z)/2+O(n^(−3/2)).

**Corrected exact variance dip.** For n≥3 the fraction E₂/Var(Z) has global minimum 120/131, attained precisely at n=7 and n=8. In particular the old claimed strict dip to 54/59 at 8 fails. With x=n−2k the exact numerator of E₂k over falling factorial (n)₂k is Σ_c 2^c C(k−1,c−1)C(x,c). The following integer replay verifies 3≤n≤23. For n≥24, R=(Var−E₂)/E₂ satisfies E₂≥1/n and E₄/E₂≤1/(n−3), so
R≤1/(n−3)+64/[6n²(1−4/n)]<11/120.
This follows by summing the exponential-series energy bound over k≥3 using k!≥6 and (4/n)<1. Hence equality occurs nowhere else.

```js
let f=[1n];for(let n=1;n<=24;n++)f.push(f[n-1]*BigInt(n));
let C=(n,k)=>k>n||k<0?0n:f[n]/f[k]/f[n-k];
let eq=[];
for(let n=3;n<24;n++){
 let e=0n,total=0n;
 for(let k=1;2*k<n;k++){
  let v=0n;
  for(let c=1;c<=Math.min(k,n-2*k);c++)v+=2n**BigInt(c)*C(k-1,c-1)*C(n-2*k,c);
  v*=f[n-2*k];if(k===1)e=v;total+=v;
 }
 if(131n*e<120n*total)throw Error("failed");
 if(131n*e===120n*total)eq.push(n);
}
console.log(eq); // [7,8]
```

Scope: all random fair tournaments, not deterministic P5/Walsh high-degree tails of fixed regular founders. Neither the first tail bound nor the log approximation controls extremal H.
