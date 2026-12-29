# S140 transfer: exact k-nacci root winding and cubic slow-tail scale
Source https://github.com/eliottcassidy2000/math/commit/56cda80471798bb216bcc9f2036b4cfa7c3ef881 .
Let g_p(z)=z^p−z^(p−1)−…−1 for p≥2. The identities g_p(2)=1 and g_(p+1)(rho_p)=−1 are algebraic (g_(p+1)=z g_p−1), not covering maps. The earlier transfer https://github.com/eliottcassidy2000/each-problem/commit/f3ec243ddaca7bac8d53e5a6a285b014dd189283 proved 2−rho_p~2^−p with a convergent Lagrange expansion. The full root geometry has a different, polynomial boundary scale.

## All-order root and winding proof
F_p(z)=(z−1)g_p(z)=z^p(z−2)+1. For radius r>1 sufficiently close to 1, r^p(2−r)>1 (derivative at1 is p−1>0). Thus Rouché gives p roots of F_p inside |z|=r, counting multiplicity, as for z^p(z−2). One is z=1. If |z|=1 and F_p(z)=0 then |2−z|=1, forcing z=1. By letting r↓1 all p−1 other interior roots lie strictly inside the unit disk, and the unique exterior root is the positive rho_p∈(1,2). All roots simple: F' has possible repeated nonzero root only at z=2p/(p+1), where r^p(2−r) attains its interior maximum >1, so F≠0. g_p is irreducible over Q because any monic integral factor not containing rho_p has nonzero integer constant term with absolute value <1. The correct winding number of g_p(R e^{it}) is p−1 for 1≤R<rho_p and p for R>rho_p; at R=rho_p it is undefined, as the image crosses zero.

## Angular labels and radial boundary layer
For an inside root z=r e^{iθ}, F=0 is exactly r^p|2−re^{iθ}|=1 and pθ+arg(2−re^{iθ})=2πk. Since |arg(2−z)|<arcsin(1/2)=π/6, every root has a phase index with |pθ−2πk|<π/6. For every θ∈(0,2π), r^p|2−re^{iθ}| strictly increases for 0<r≤1 (log derivative ≥p/r−1/(2−r)>0), starts at 0 and ends >1, so there is a unique continuous r=r(θ)∈(0,1). Its phase expression crosses 2πk between θ=(2πk±π/6)/p by continuity, for k=1,...,p−1. Those disjoint sectors contain p−1 roots, hence exactly one each; the interior root multiset is asymptotically uniform in argument, with individual angular error <π/(6p).
The modulus lies in (3^(−1/p),1), and uniformly
p log r = −log|2−e^{iθ}|+O(1/p),
because r=1+O(1/p) and the logarithm of distance from 2 is uniformly Lipschitz on the unit disk. Thus the radial boundary layer p(1−r) is governed by log|2−e^{iθ}|, not by the binary gap 2−rho_p.

## Sharp slowest interior mode
The largest inside modulus is at the root(s) closest in argument to positive real axis. Indeed r(θ) decreases on (0,π) since |2−re^{iθ}| increases with θ. Let z_p=r_p e^{iθ_p} be the k=1 root; θ_p=2π/p+O(1/p²), as arg(2−z)=O(θ) for small θ. Since |2−re^{iθ}|≥2−r and log distance expands near (1,0) as (1−r)+θ²+O((1−r)²+(1−r)θ²+θ⁴), the implicit equation first gives 1−r_p=O(θ_p²/p): from r^p |2−re^{iθ}|=1, put δ=1−r, use −p log(1−δ)≥pδ and log distance≤δ+O(δ²+θ²), with δ=O(1/p) already. Substituting the sharpened scale yields (p−1)δ=θ_p²+O(pδ²+δθ_p²+θ_p⁴).
Therefore
1−max_{z≠rho_p:g_p(z)=0}|z| ~ 4π²/p³.
The binary tightening of the dominant-root gap and the cubic tightening of the slowest interior mode are different clocks. Higher k-nacci recurrences can have slowly decaying hidden modes even as rho_p becomes exponentially close to 2. This is an actual spectral statement, not a curvature law for {p,q} tessellations.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3 (Lucas transfer resonance), https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac (separate returns), https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033 (degree-dependent moment). Peer https://github.com/eliottcassidy2000/each-problem/commit/e9bc0cf4c62a61bc44194bc677b478e51f03109c separates resummed fixed-degree correction from deterministic high-degree tails; these exact interior root rates illustrate the analogous nonuniformity.
