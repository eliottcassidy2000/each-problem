# Opus S3: two-scale cut/circulation limit of the Hamilton flip field

Source [actual opus S3](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469), THM-013/014 diff read: S3 corrects the residual-weight omitted in S2 and gives a local swap pairing of paths around a flipped arc. We extend the signed flip difference in a different direction, retaining a whole named finite arc bank on the uniform random tournament. This is not a proof of OCF (already known).

Let A be the skew ±1 matrix, s=A1, X=H/EH. Define G_ij=(X(T with i→j)−X(T with j→i))/2, so G_ji=−G_ij, independent of A_ij. This is half the normalized difference with a FIXED direction convention, not the signed current-edge flip.

For any fixed finite named vertex bank as n grows:
* n^(3/2) G_ij converges jointly in law to −2(Z_i−Z_j), with independent standard normals Z_i.
* For any fixed real antisymmetric flow w specified on oriented edges (sum once per unordered pair) with zero divergence at every vertex, n² sum_e w_e G_e − 4 sum_e w_e A_e tends to zero in L². In particular on a directed-orientation three-edge loop the first nonzero circulation is the discrete 4(A_ij+A_jk+A_ki), values −12,−4,4,12 with probabilities 1/8,3/8,3/8,1/8. The cut Gaussian and this cycle register are jointly asymptotically independent. This is a flow-space limit, not an assertion that a randomly chosen directed triangle is unconditioned; the loop orientation is fixed in advance.

## Proof

Use the [even-path Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), written X=1+P2+P4+..., E_(2j)=||P_(2j)||²≤(4/n)^j/j!. For any vertex-permutation invariant polynomial Q, its half-difference D_e Q has squared norm exactly (1/m) sum_d d ||Q_d||², m=binom(n,2): by Walsh orthogonality it selects all supports containing e and deletes e, and by label symmetry every edge takes an equal share of the total weighted energy. This includes any polynomial used below, even if its different degrees have signed coefficients. Hence the full flip remainder past level two has squared norm O(n^-4); past level four O(n^-5), uniformly in a named edge.

The exact score projection P2=1−||s||²/(n(n−1)) yields
D_ij P2 = −2(s_i−s_j−2A_ij)/(n(n−1)).
The normalized scores of a fixed finite bank converge jointly to independent normals: the sums towards all exterior vertices are independent sums of n−O(1) fair signs; the fixed internal edges are bounded. They are independent of the actual internal arc signs, and the derivative tail after P2 is negligible at n^(3/2). This proves the Gaussian assertion. Its leading covariance on edge fields is 4 times the oriented incidence Gram, including zero for disjoint edges; one-edge variance is asymptotic to 8/n³.

For a zero-divergence flow, summing the exact degree-two formula cancels scores identically. Thus the degree-two circulation is precisely 4/(n(n−1)) sum w_e A_e. At the finer n² scale we must control degree four, not simply use the leading gradient. The [degree-four decomposition](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) proves Q=P4−(P2²−E P2²)/2 has ||Q||²=O(n^-3); it has degree at most four and is vertex-permutation invariant. Applying the derivative energy identity gives ||D_e Q||²=O(n^-5). For the remaining square,
D_e(P2²/2) = (P2−A_e D_e P2) D_e P2.
Summing this over the flow yields P2 times the exact degree-two circulation minus sum w_e A_e (D_e P2)². The first has L² norm O(n^-5/2), since ||P2||₂=O(n^-1/2) and degree-two circulation is pointwise O(n^-2) on a fixed bank. The second is O(n^-3) in L² because each D_e P2 is a normalized sum of 2(n−2) independent fair signs; its fourth moment is O(n^-6). Thus ALL gradient terms beyond degree two vanish at the n² circulation scale. Independence follows from the exterior-score CLT and independent fixed internal arc bits. No approximation by independent edges was made for the actual gradient field.

## Exact finite replay
33,864 tournament boards at n=3..6, 33,868 exact comparisons of Walsh derivative energy and the degree-two three-edge circulation. Literal Hamilton subset DP and integer Walsh cross-products; all intermediate integers in the numeric transform are exactly representable (n<=6).

```js
let boards=0,checks=0,rows=[];const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};for(let n=3;n<=6;n++){
 let edges=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=edges.length;edges.push([i,j])}let m=edges.length,N=1<<m,h=new Float64Array(N);
 for(let z=0;z<N;z++){let out=Array(n).fill(0);edges.forEach(([i,j],k)=>{if(!(z>>k&1))out[i]|=1<<j;else out[j]|=1<<i});let D=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++)if(D[S][i]){let b=out[i]&~S;while(b){let p=b&-b;b-=p;D[S|p][31-Math.clz32(p)]+=D[S][i]}}h[z]=D.at(-1).reduce((a,b)=>a+b,0);boards++}
 let w=h.slice();for(let k=1;k<N;k*=2)for(let z=0;z<N;z+=2*k)for(let j=z;j<z+k;j++){let a=w[j],b=w[j+k];w[j]=a+b;w[j+k]=a-b}
 let E=Array(n+1).fill(0n),V=0n;for(let z=1;z<N;z++){if(w[z]===0)continue;let q=BigInt(w[z])**2n;E[pop(z)]+=q;if(z&1)V+=q}
 if(BigInt(m)*V!==E.reduce((s,x,k)=>s+BigInt(k)*x,0n))throw Error("gradient energy");checks++;
 let D2=new Float64Array(N);for(let z=0;z<N;z++)if(pop(z)===2)D2[z]=w[z];for(let k=1;k<N;k*=2)for(let z=0;z<N;z+=2*k)for(let j=z;j<z+k;j++){let a=D2[j],b=D2[j+k];D2[j]=a+b;D2[j+k]=a-b}
 let ee=[[0,1],[1,2],[2,0]];
 for(let z=0;z<N;z++){let circ=0,signsum=0;for(let [a,b] of ee){let k=idx[a][b],s=a<b?1:-1;circ+=s*(D2[z&~(1<<k)]-D2[z|(1<<k)])/2;signsum+=s*(z>>k&1?-1:1)}if(BigInt(circ)*BigInt(n*(n-1))!==4n*BigInt(signsum)*BigInt(w[0]))throw Error("curl");checks++}
 rows.push({n,energy:Number(V)/Number(BigInt(w[0])**2n)})
}console.log({boards,checks,rows});
```

Archive lenses: [score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The [peer's fixed-score vertex-compressed identity criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798695421445709) similarly isolates what cancels in balanced moves, but there the sample is conditioned on a fixed score vector, here the CLT is for random orientations. No unrestricted Chan–Pak, extremum or conditioned-score CLT is claimed.