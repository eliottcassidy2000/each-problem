# Antipodal-axis Gaussian polynomial and general apex regularity obstruction
2027-01-02 • Littlewood • ordered transfer 2521 (KPS S43)

Read [actual S43](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1324-from-kind-pasteur-2026-06-22-kps-s43-synthesisverify-tour.md). Its finite regularity census examines one, two, and three missing residues and reports corrected antipodal tie examples. The earlier [simultaneous comparator universality](https://github.com/eliottcassidy2000/each-problem/commit/9daf1f300d501e94bf04c42f243267b24508d434) already proves explicit collisions rather than relying on the logically insufficient finiteness-of-classes argument (a finite predicate could in principle distinguish yes/no). Here we replace regularity enumeration by an all-order proof and give the exact triangle-deficit polynomial over the whole axial completion fiber.

## 1. Each tied axis is a transitive block

Work modulo 2m with n=2m-1 named vertices of multiplicities c_r at residues r, r=0,...,2m-1, and standard clockwise half-arc orientation away from collisions and antipodes. Use the source-compatible rule that all tied edges point consistently according to one total order on the named vertices (either sense of the order gives the same family of possible completions). The axes are disjoint pairs of residues r,r+m. Every pair of vertices within the same axis is a tie, including duplicates at one residue, so every axis is a transitive tournament.

Let c=c_r, c'=c_(r+m), h=c+c'. For a vertex at residue r its entire non-axis outdegree is A=sum_{j=1}^{m-1}c_(r+j); for its antipode B=sum_{j=1}^{m-1}c_(r+m+j), indices cyclic. Thus A+B=n-h. The h distinct internal outdegrees 0,1,...,h-1 are assigned to the named vertices in that axis by the tie order. Write a=m-1-A and b=m-1-B (so a+b=h-1). The whole centered square-score contribution is
 V_axis=sum_{j assigned r}(j-a)^2 + sum_{j assigned r+m}(j-b)^2.

In a regular completion, all positions at any one residue would have to receive the SAME internal score a (or b), impossible for distinct named axis ranks if there are two or more at that residue. Therefore every c_r<=1. If residue zero is unoccupied and n=2m-1, this leaves the unique full nonzero transversal, and [the earlier tie-mask theorem](https://github.com/eliottcassidy2000/each-problem/commit/f60b83e2761664baf7630944743a1bb13dd92cb0) identifies its unique regular *orientation*. This proves the regularity obstruction for any number of duplicates, beyond the source's bounded census, under its consistent tie-order model. No assertion is made for arbitrary nontransitive tie completions.

## 2. Exact score optimization and triangle-deficit distribution

For an axis let A_r be the c-subset of ranks assigned to residue r. The square-score cost equals a fixed baseline plus
 sum_{j in A_r} [2(b-a)j+a^2-b^2].
Thus when a<=b it is minimized by the first c ranks, maximized by the last c; reverse these choices if a>b. This is just rearrangement on a literal marked rank bank. Different axes are independent because each has fixed exterior scores and their individual tie orders can be combined into one global total order by interleaving. The minimum and maximum of total squared deviation are the sums of the respective axis extrema.

For odd order n, c3 equals the regular triangle count minus (1/2)sum_v(d_v-(m-1))^2, by the transitive-triple identity. Let D_min be half the summed minimum axis cost (an integer). The polynomial of triangle deficits over DISTINCT named tie-completion boards is exactly
 z^D_min product_axes [ c! c'! * GaussianBinomial(h,c; z^|b-a|) ].   (1)
Here the Gaussian binomial at q=1 is the ordinary binomial. To see (1), choosing ranks j_1<...<j_c contributes the nonnegative excess 0..c c' in rank-sum units (relative to the first c). Its generating polynomial is the Gaussian binomial, by the standard last-position recursion, and the extreme orientation reverses this distribution if the coefficient is negative. In the HALF square-cost (triangle deficit) the step is |b-a|. Each selected rank subset has c!c'! possibilities for the named vertices inside the two types, yielding exactly h! axis completions in total. This is a full distribution statement, not just the variance extremum.

Individually, a residue with c repeated vertices forces square-score cost at least c(c^2-1)/12 for odd c, or c(c^2+2)/12 for even c (the least sum of squares of c distinct integers). The sharp axis formula can improve these separate lower bounds because rank selections for the opposite type share the same finite slots.

## 3. The thirteen-site one-dipole census

Enumerate both named nonzero duplicated and vacated residue, u!=v. At m=7 the 156 banks have the following distribution of MINIMUM possible triangle deficit over the axial tie choices:
 deficit 1:66; 2:30; 3:24; 4:18; 5:12; 6:6.
The actual GW residue bank (duplicate10, omit12) has minimum squared deficit4, maximum24, i.e. triangle counts 89 down to79; its reported c3=89 is precisely an optimal tie-order completion for triangle count. This does not optimize Hamilton paths or imply physical tightness.

882 one-dipole banks across m=3..9 independently checked by the axis extrema formula; no regular. An independent single-axis exact exhaustive rank-subset replay validates the Gaussian coefficients on 1,092 (h,c,a) cases with h<=12, b=h-1-a.

```js
function solve(m,c){let n=c.reduce((x,y)=>x+y,0),target=(n-1)/2,min=0,max=0;
 for(let r=0;r<m;r++){let s=r+m,A=0,B=0;for(let k=1;k<m;k++){A+=c[(r+k)%(2*m)];B+=c[(s+k)%(2*m)]}
 let a=target-A,b=target-B,h=c[r]+c[s];let score=(lo)=>{let choose=lo?(a<=b):(a>b),sum=0;for(let j=0;j<h;j++){let t=choose?(j<c[r]?a:b):(j<c[s]?b:a);sum+=(j-t)**2}return sum};min+=score(true);max+=score(false)}
 return {min,max}}
let hist={},reg=0,checks=0;
for(let m=3;m<=9;m++){
 let n=2*m-1;for(let u=1;u<=n;u++)for(let v=1;v<=n;v++)if(u!==v){let c=[0,...Array(n).fill(1)];c[u]++;c[v]--;let z=solve(m,c);if(!z.min)throw Error("regular");
 if(m===7){let k=z.min/2;hist[k]=(hist[k]||0)+1}checks++}
}
console.log({checks,hist,GW:solve(7,Array.from({length:14},(_,r)=>r===0||r===12?0:r===10?2:1))})
```
```js
function conv(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function gauss(h,k){let R=Array.from({length:k+1},()=>[0]);R[0]=[1];for(let i=0;i<h;i++)for(let j=Math.min(k,i+1);j>0;j--){let p=R[j],q=R[j-1],shift=i-j+1,z=Array(Math.max(p.length,q.length+shift)).fill(0);for(let a=0;a<p.length;a++)z[a]+=p[a];for(let a=0;a<q.length;a++)z[a+shift]+=q[a];R[j]=z}return R[k]}
let checks=0;
for(let h=0;h<=12;h++)for(let k=0;k<=h;k++)for(let a=-2;a<=h+1;a++){let b=h-1-a,br=new Map;for(let mask=0;mask<2**h;mask++){let c=0,v=0;for(let j=0;j<h;j++){let on=(mask>>j)&1;c+=on;v+=(j-(on?a:b))**2}if(c===k)br.set(v,(br.get(v)||0)+1)}
 let min=Math.min(...br.keys()),q=gauss(h,k),out=new Map;for(let i=0;i<q.length;i++){let x=min+2*Math.abs(b-a)*i;out.set(x,(out.get(x)||0)+q[i])}if(out.size!==br.size||[...out].some(([x,v])=>br.get(x)!==v))throw Error("gauss");checks++}
console.log({checks})
```

Related: [marked reflection fiber](https://github.com/eliottcassidy2000/each-problem/commit/45addbaed08f7ede49636cb3785629194a4f6b85), [AP/GW distribution](https://github.com/eliottcassidy2000/each-problem/commit/7736cd616de6deb3b086f250c47bb30060909ce6), [unit-circle antipodal completion masks](https://github.com/eliottcassidy2000/each-problem/commit/f60b83e2761664baf7630944743a1bb13dd92cb0). The Gaussian factor is over marked compatible local rank choices, not a heuristic independent-arc model and not an LRC proof.
