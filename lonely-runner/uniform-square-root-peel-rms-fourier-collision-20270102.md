# Transfer 2550 — Uniform square-root peel cancellation by Fourier collision multiplicity

Source [mac-mini S29](https://github.com/eliottcassidy2000/math/commit/4e316fbd768afc8a93c8a72768ad48e449a98ea1) asks for a rigorous Parseval RMS bound on the one-far residue correction. The source's Lean module was explicitly build-unverified, and its numerical wide closure is not a proof. [Gauss's exact dilated RMS law](https://github.com/eliottcassidy2000/each-problem/commit/b347e0855574ba2c0d7829f10732715e09075e51) shows that square-root scaling can coexist with rare large resonant residues. Here we prove the uniform RMS bound itself, without assuming endpoint independence or random phases.

## 1. Exact endpoint register

For an anchored integer core B and q≥2 equal sectors, partition the circle into old cells I=(a,b) with a fixed missing-sector set M_I. Let p_I=|M_I|/q, U_I be its sector union, j_I=|M_I|, and β_I=g(j_I−1)−g(j_I) (zero for j_I=0). For any real miss-count functional g, the prior [fixed-mask primitive identity](https://github.com/eliottcassidy2000/each-problem/commit/d9060c6d8e8ca0c658539c777eab9cb0ae79601b) gives

D(w)=w(F_g(B∪{w})−A_g)=Σ_I β_I[H_I(wb)−H_I(wa)],
H_I(u)=∫_0^u (1_{U_I}({v})−p_I)dv.

Here A_g is independent uniform-phase insertion, and a common rational endpoint denominator L gives exact periodicity D(w+L)=D(w). One may retain duplicate clocks as duplicate phases.

Combine all contributions at the same rational circular wall x into P_x=β_left H_left−β_right H_right. Thus D(w)=Σ_x P_x(wx). Each P_x is continuous periodic piecewise linear and its slope is piecewise constant on the fixed sector grid. Let J_x be the sum of absolute slope jumps of P_x around the circle, i.e. total variation of that slope. Define the marked jump charge J²=Σ_x J_x² over distinct rational endpoints mod1.

## 2. Uniform RMS theorem

The exact inequality is

sqrt((1/L)Σ_{w=0}^{L−1}|D(w)|²)
≤ [ζ(3/2)(1−q^(−3/2))/(2π²)] sqrt(Σ_x J_x²).

Proof: the Fourier series of each P_x is absolutely convergent. For n≠0, two integrations by parts (the second in the distributional step-function sense) give

|P̂_x(n)|≤J_x/(4π² n²).

Moreover P̂_x(n)=0 at nonzero multiples of q, because its derivative jumps are on the q-grid and their signed sum is zero. The sum of all constant coefficients of P_x is zero: each original interval primitive occurs at both endpoints with opposite signs, so its mean cancels.

For each n≠0 the n-th contribution to D(w) is Σ_x P̂_x(n)e^(2π i nwx). Since all x lie in the denominator-L lattice, orthogonality for w modulo L gives its squared L2 norm by grouping endpoints with equal nx mod1. **Each group has at most gcd(|n|,L)≤|n| distinct endpoints**, without any independence assumption. Therefore by Cauchy–Schwarz inside the groups,

||(Σ_x P̂_x(n)e(nxw))||_2²
≤ gcd(|n|,L) Σ_x |P̂_x(n)|²
≤ |n| J²/(16π⁴ n⁴).

Sum the L2 norms over all nonzero n with q not dividing n, by Minkowski and absolute convergence. The resulting summable n^(−3/2) weights give the claimed constant. This proves genuine O(√V) RMS for an endpoint bank with bounded jump weights, uniformly in the common denominator and speed height. The bound includes the actual mean of D over residues, so no unjustified centering is required. It can be sharpened by retaining gcd(n,L) in the sum.

## 3. Consequences

If J_I denotes the slope variation of the weighted primitive β_I H_I, triangle inequality gives Σ_x J_x²≤4Σ_I J_I². In the p0 case g(j)=1_{j=0}, only exactly-one-missing labeled arcs matter, and each active interval has J_I=2. Merging adjacent identical active masks and treating inactive cells as zero gives Σ_x J_x²≤16V, where V counts those labeled arcs. Hence

RMS(w[p0(B+w)−A])≤[2ζ(3/2)(1−q^(−3/2))/π²]√V.

For q=7 the multiplier is about 0.5008. This is uniform over *all* fixed anchored integer cores, not just bounded APs. For the normalized archive quartic g=(1,0,0,1/10,0,0,1), each cell has J_I≤2 floor(q/2), since |β_I|≤1 and at most floor(q/2) disjoint missing-sector arcs. Again the squared mean is O(number of old cells), with the stronger marked-jump charge available in practice.

Chebyshev converts the RMS bound to a bound on the fraction of large-error residues. It does NOT bound the supremum over w: the q-power dilation example of Gauss concentrates its error on rare residues while attaining the square-root scaling. Thus the source's typical-residue analytic subclaim is now proved, but the resonant residue classifier and the actual wide cap remain separate.

## 4. Independent exact finite RMS replay

Integer primitive endpoint integration for five cores and two weights (p0 and integer 10·gK8), all residues w mod L. The square sums are exact BigInt. For example B=[0,...,7], L=2940, p0 yields squared jump charge288, actual RMS≈.303717 and general marked-charge bound≈2.124690. For B=[0,...,6] the p0 RMS≈.283989. The numerical comparisons below are supplementary to the proof.

```js
const replay=()=>{
function gcd(a,b){return b?gcd(b,a%b):a}
function check(E,q,g){let L=1;for(let e of E)if(e)L=L/gcd(L,e)*e;L*=q;let C=new Set([0,L]);for(let e of E)if(e)for(let j=0;j<=q*e;j++)C.add(j*(L/(q*e)));C=[...C].sort((a,b)=>a-b);
let cells=[];for(let i=1;i<C.length;i++){let a=C[i-1],b=C[i],x=a+b,M=Array(q).fill(1);for(let e of E)M[Math.floor(q*(e*x%(2*L))/(2*L))]=0;let j=M.reduce((a,b)=>a+b),d=j?g[j-1]-g[j]:0;cells.push({a,b,M,j,d})}
let S=0,active=0;for(let i=0;i<cells.length;i++){let A=cells[(i+cells.length-1)%cells.length],B=cells[i],v=0;for(let j=0;j<q;j++){let jj=(j+q-1)%q;v+=Math.abs(A.d*(A.M[j]-A.M[jj])-B.d*(B.M[j]-B.M[jj]))}S+=v*v;if(v)active++}
function H(r,c){let n=0;for(let j=0;j<q;j++)if(c.M[j])n+=Math.max(0,Math.min(r,(j+1)*L/q)-j*L/q);return q*n-c.j*r}
let ss=0n,sm=0n,vmax=0;for(let w=0;w<L;w++){let z=0;for(let c of cells)if(c.d)z+=c.d*(H(w*c.b%L,c)-H(w*c.a%L,c));ss+=BigInt(z)*BigInt(z);sm+=BigInt(z);vmax=Math.max(vmax,Math.abs(z));}
let rms=Math.sqrt(Number(ss)/L)/(q*L),cap=2.612375348685488*(1-q**-1.5)/(2*Math.PI**2)*Math.sqrt(S);if(rms>cap+1e-10)throw Error("RMS");
return {E,q,g,L,cells:cells.length,active,S,ss:String(ss),sm:String(sm),rms,cap,max:vmax/(q*L)}}
let out=[];for(let E of [[0,1,2,3,4,5,6],[0,1,2,3,4,5,6,7],[0,1,3,4,5,6,8],[0,2,4,6,8,10,12],[0,3,4,6,8,9]])for(let g of [[1,0,0,0,0,0,0],[10,0,0,1,0,0,10]])out.push(check(E,7,g));
return out;
};
console.log(replay());
```

Archive links: [S29](https://github.com/eliottcassidy2000/math/commit/4e316fbd768afc8a93c8a72768ad48e449a98ea1) RMS proposal; [S28](https://github.com/eliottcassidy2000/math/commit/688ce055114b730b3ba57bdbf69cf8ab04bcd915) literal endpoint arc bank; [S22](https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184) absolute norm loses signed phase. Compare [exact one-miss arc slope](https://github.com/eliottcassidy2000/each-problem/commit/a94c4ed964f5ed83e9eb5036dcbb89e16b981712) for the marked complexity scale. The collision multiplicity arises from a true finite cyclic multiplication map, not a probabilistic model. No all-height cap or unrestricted LRC proof is claimed.
