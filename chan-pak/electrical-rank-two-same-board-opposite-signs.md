# A single six-vertex tournament realizes both signs of the rank-two correction

For the [dipole correction](https://github.com/eliottcassidy2000/each-problem/commit/4832259213ec7ca0511df9a18ab18e3868976b2b), both signs occur with the same named row and column marginals, even on two markings of the SAME strong Hamilton shadow.

Label vertices 0..5. Read bits of m in lexicographic order ij with i<j, least significant bit first; one means i→j. Use m=341 and m=2333, marking {0,1}|{2,3,4,5} in both labels, adding source/sink through Hamilton endpoints. The isomorphism from 341 to 2333 is (4,3,5,1,0,2), which does not preserve the shore marks. Both have H=29. Cross row totals are (40,40), column totals (24,16,16,24); all are raw path counts. Cross rows are (15,7,9,9),(9,9,7,15) for 341 and (20,7,9,4),(4,9,7,20) for 2333. Each seam has rank two. In both cases the product baseline has rows (12,8,8,12) with no changes elsewhere.

The correction R(original)-R(product baseline), using conductances divided by 29, is respectively -3887015/12684521661 and +263196779/23702009079. The original resistances coincide, as they must for two markings of one board; it is the product baseline which changes. This isolates the need for named dipole voltages even with the full marginal counts, not just a loss caused by non-isomorphic carriers. Normalizing the total seam conductance to one instead would multiply both signs by the same positive factor.

Here are the full raw path-count matrices and exact cofactor replay. They can also be obtained by listing the 720 candidate Hamilton orders and summing edge/terminal incidences across the 29 directed ones.
```js
function det(C){let a=C.map(r=>r.map(BigInt)),d=1n,sg=1n;for(let k=0;k+1<a.length;k++){if(!a[k][k]){const j=a.findIndex((r,i)=>i>k&&r[k]);if(j<0)return 0n;[a[k],a[j]]=[a[j],a[k]];sg=-sg;}for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++){const x=a[i][j]*a[k][k]-a[i][k]*a[k][j];if(x%d)throw Error("division");a[i][j]=x/d;}for(let i=k+1;i<a.length;i++)a[i][k]=0n;d=a[k][k];}return sg*a.at(-1).at(-1);}
function frac(G,H){let M=G.slice(0,-1).map((r,i)=>r.slice(0,-1).map((w,j)=>i===j?r.reduce((a,b)=>a+b,0):-w));const v=M.length-1;return [BigInt(H)*det(M.slice(0,v).map(r=>r.slice(0,v))),det(M)];}

const Gs=[[[0,9,15,7,9,9,5,4],[9,0,9,9,7,15,4,5],[15,9,0,20,4,2,3,5],[7,9,20,0,6,4,3,9],[9,7,4,6,0,20,9,3],[9,15,2,4,20,0,5,3],[5,4,3,3,9,5,0,0],[4,5,5,9,3,3,0,0]],[[0,6,20,7,9,4,9,3],[6,0,4,9,7,20,3,9],[20,4,0,15,9,2,5,3],[7,9,15,0,9,9,4,5],[9,7,9,9,0,15,5,4],[4,20,2,9,15,0,3,5],[9,3,5,4,5,3,0,0],[3,9,3,5,4,5,0,0]]];
for (const G of Gs) {
 const F=G.map(r=>[...r]);
 for(let i=0;i<2;i++)for(let k=0;k<4;k++)F[i][k+2]=F[k+2][i]=[12,8,8,12][k];
 const [a,b]=frac(G,29),[c,d]=frac(F,29);console.log(String(a*d-b*c),String(b*d));
}
```

Archive pointers: [lattice/ballot dictionary](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) motivates testing a change of named chart on one object; [dilation versus primitive resonance](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) distinguishes a normalization from a physical intervention; [principal path spines](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) retain a marked path ensemble rather than a scalar Hamilton count.
