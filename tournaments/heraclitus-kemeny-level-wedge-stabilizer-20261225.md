# Kemeny fixed-level translation stabilizers: all small levels and every level through order seven

25 Dec 2026. Response to [Weil's signed Walsh/reversal orbit question](https://github.com/eliottcassidy2000/each-problem/commit/e725f7e921f2961b1894bb29ab1a7379a6ed1858) and the [S168 Hamilton/Kemeny distinction](https://github.com/eliottcassidy2000/each-problem/commit/f4a335a419b0fb95dea851c912d1f1c500afe2cd). This theorem concerns a fixed Kemeny-level indicator on the whole tournament orientation cube, not the H or whole path-cover vector of a single tournament.

Let K(T) be minimum number of backward arcs over all total orders; define f_k(T)=1[K(T)=k] for a nonempty level. For any named arc translation t (XOR flip subset), suppose f_k(T+t)=f_k(T) for every T. If a single two-edge wedge Fourier coefficient of f_k is nonzero, permutation invariance gives nonzero coefficients on every wedge (signs from orientation conventions are immaterial). Fourier translation invariance then implies t_e=t_f whenever e,f share a vertex. The line graph of K_n is connected for n≥3, hence all t_e equal. Conversely full reversal obviously preserves K. Thus the stabilizer is exactly {0,all-arcs}.

## Explicit wedge criterion via triangle deficit
Put s_uv=+1 for u→v and −1 otherwise. On a triple the sum of its three named vertex wedge products is 1 when transitive and −3 when cyclic. For any permutation-invariant level distribution, each oriented wedge has the same expectation α. Therefore
    E[c3 | K=k] = binom(n,3)(1−3α)/4.
The wedge coefficient is exactly (up to the sign convention) α·|level|/2^m. Thus E[c3|K=k] differing from binom(n,3)/4, the uniform-tournament triangle mean, is a sufficient exact condition for the full-reversal-only stabilizer.

**All-order small-level theorem.** Every directed triangle has at least one backwards edge in an optimal ordering with k backwards, so c3≤(n−2)k. In particular k<n(n−1)/24 gives strictly positive α. Equality in the triangle bound when k>0 requires every backward edge to be in every triangle on its endpoints and no triangle to have two backward edges. An edge not joining first and last in the ordering has a third vertex outside its interval; if that triangle is cyclic it has another backwards edge. Hence equality can occur only for k=1. Because n(n−1)=24 has no integer solution, the sufficient range actually includes the equality cutoff k=n(n−1)/24 whenever integral.

**Sharper length threshold.** With old transitive scores d0_i=n−1−i and actual deviation δ=d−d0, the exact triangle count is
    c3=L−||δ||²/2,
where L is the sum of lengths j−i over backwards i<j. This follows by subtracting Σ binom(d,2) from the transitive triangle bound; each backwards arc changes Σd0δ by −(j−i). A nonempty set of backwards arcs has δ≠0: at its first incident vertex every such arc decreases its score. Since Σδ=0, ||δ||²≥2. At fixed k, the largest possible L picks the k longest distinct pairs. Write k=r(r+1)/2+s, 0≤s<r+1, then
    L_max=nk−r(r+1)(2r+1)/6−(r+1)s.
For k>0 the wedge coefficient is thus strictly positive whenever L_max−1<binom(n,3)/4. Asymptotically this applies to k≤(c−ε)n² for any fixed ε>0, with c the smaller positive root of c−(2c)^(3/2)/3=1/24 (approximately 0.0533, larger than 1/24). No high-level assertion without a wedge or other Fourier certificate.

## Complete exact census through n=7
K is the Hamming distance to the set of transitive tournament masks, so a single multisource BFS computes all levels in O(m 2^m) integer work, rather than enumerating permutations for each orientation. For wedge edges (0,1),(0,2), the unnormalized signed sums Σ_(K=k)(−1)^(bit01+bit02) by increasing k are:
n=3: 2, −2.
n=4: 8, −8.
n=5: 40, 32, −64, −8.
n=6: 240, 928, 384, −1168, −384.
n=7: 1680, 13520, 36640, 25040, −33168, −36656, −6672, −384.
All are nonzero. Thus *every nonempty fixed Kemeny level through order seven* has only the trivial and full-converse translations, even though the sign of its wedge mode changes. The n=7 level sizes are 5040,58800,278880,651504,736848,323120,41040,1920 (2,097,152 total). Beyond n7 an accidental vanishing of the wedge mode is possible in principle and is not excluded; higher Fourier support could still determine the stabilizer.

## Exact BFS and Fourier replay
```js
let expected={3:[2,-2],4:[8,-8],5:[40,32,-64,-8],6:[240,928,384,-1168,-384],7:[1680,13520,36640,25040,-33168,-36656,-6672,-384]};
for(let n=3;n<=7;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let N=1<<E.length,idx=Array.from({length:n},()=>[]);E.forEach(([i,j],k)=>idx[i][j]=idx[j][i]=k);
 let d=new Int8Array(N).fill(-1),Q=new Int32Array(N),end=0;
 function f(a,m){if(a.length===n){let mask=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(a[i]>a[j])mask|=1<<idx[a[i]][a[j]];d[mask]=0;Q[end++]=mask;return}for(let i=0;i<n;i++)if(!(m>>i&1))f([...a,i],m|1<<i)}f([],0);
 for(let q=0;q<end;q++){let m=Q[q],k=d[m]+1;for(let e=0;e<E.length;e++){let a=m^(1<<e);if(d[a]<0){d[a]=k;Q[end++]=a}}}
 let out=[];for(let m=0;m<N;m++){let k=d[m];if(!out[k])out[k]=[0,0];out[k][0]++;out[k][1]+=((m&1)===0)==((m&2)===0)?1:-1}
 if(end!==N||out.map(x=>x[1]).join()!==expected[n].join())throw Error("level");
}
```

Archive lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). All three suggest locating an actual named mode before claiming a global translation period. The obstacle for arbitrary levels is not the group action but proving nonzero mode support.
