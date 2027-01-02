# A sharp multiplicative gap for every positive induced extension

Write $H=H(T)$ for the number of directed Hamilton paths in a tournament, including $H(\varnothing)=1$. Add x with outshore O and inshore I. Let $r$ count edges $u\to v$ from O to I, equivalently new triangles. Write $\Delta=H(T+x)-H$.

**Theorem.** If $r=0$ then $\Delta=0$. Otherwise
$$
 (r+1)\Delta>rH .
$$
Consequently **every positive induced jump, even by arbitrarily many vertices, multiplies H by more than 3/2**. The constant is sharp even among strong tournaments. For every X the distinct counts in $(2X/3,X]$ must be on different induced chains. Thus covering the primes there takes $\Omega(X/\log X)$ chains by the prime number theorem, not just $\Omega(X/\log^2 X)$. This is not an obstruction to nonnested realization.

This improves the [old triangle bound in the large-H regime](https://github.com/eliottcassidy2000/each-problem/commit/fac51beea23dee07a582a61bc6d1ae8d2291ba77) using the [directed cut identity and squarefree proof of the odd-cycle formula](https://github.com/eliottcassidy2000/each-problem/commit/ffaed7c62fc31c0bed8f18fb13e8d37a3b32c6f1). We use an endpoint cancellation rather than estimate the individual cut matrix entries.

## Signed splitting on one shore

On any tournament U and mark u, let $E_u(S)$ and $S_u(S)$ count paths covering S ending and starting at u respectively (zero when u is missing). Set
$$
 A_u=\sum_{S\subseteq U}E_u(S) H(U-S),\qquad s_u=S_u(U).
$$
Then $A_u\ge H(U)$ by splitting each full path just after u. Also
$$
 \sum_{S\subseteq U}(-1)^{|S|-1}E_u(S) H(U-S)=s_u.
$$
Indeed represent each set function by its generating polynomial in commuting variables $z_i$ with $z_i^2=0$. Denote the path polynomials by $E_u(z),S_u(z),P(z)$ (P includes the empty path). Put $R_u=-E_u(-z)P(z)$. Removing the last vertex yields
$$
 R_u=z_u\left(P-\sum_{v\to u}R_v\right).
$$
The polynomials $S_u$ solve this too: $P=1+\sum_v S_v$, $z_u S_u=0$, and we can remove a first vertex instead. Uniqueness follows degree by degree. Read the full coefficient. Moreover if $A_u=H(U)$ then $s_u>0$: a path on $U-u$ exists, and every split with singleton first part u must concatenate successfully.

Use the converse version on I, writing $B_v$ for the unsigned sum over paths **starting** at v, and $e_v$ for the number of full paths ending at v. Put
$$
 X=H(O)H(I),\qquad Y=\sum_{u\to v:O\to I}s_u e_v,\qquad Z=\sum_{u\to v:O\to I} A_u B_v.
$$

## Two ways of paying for the same jump

1. A path on T with k successive O-to-I edges (count all adjacent pairs of that orientation along it) admits exactly $1+k$ insertions of x. Indeed an I-to-O step or a permissible end gives an insertion slot. Deletion recovers the original, so these paths do not collide. Exactly $X-Y$ paths have $k=0$: concatenate I then O, excluding precisely the bad joins. Thus $\Delta\ge H-X+Y$.
2. Count just the new odd cycles of the form x, a nonempty O-path ending at u, a nonempty I-path starting at v, x. Each has a unique crossing, and its two paths must have the same parity of cardinality. On the complement, use only packs internal to the shores. The factor 2 for the new cycle cancels the denominator 2 in the same-parity indicator. The two signed splitting formulas now give $\Delta\ge Z+Y\ge rX+Y$. For $r=0$ there is no cycle at x, proving the neutral case.

Add r copies of the first inequality to the second. Equality for $r>0$ would require $Y=0$ and $Z=rX$; the latter forces successful singleton splits at both ends of every crossing, so $Y>0$. This proves strictness. For multiple insertions use the first positive step, since H never decreases.

## Exact one-gate formulas, sharpness and a nonsingleton gap

If there is only one crossing $u\to v$ then
$$
 H=X-Y+Z,\qquad \Delta=Z+Y.
$$
Indeed a path using that edge comprises a residual I-path, an O-path ending at u, an I-path starting at v, a residual O-path. Both optional joins always work since the exceptional edge has already been used. Every cycle through x has the form in (2) and the remaining shores have no exceptional edge.

Take O to be $u\to D\to C\to u$ with D a transitive m-set ($m\ge1$), C a singleton, and I a singleton v. Use only the one gate. Then $s_u=1$, $A_u=H(O)$: the unmarked residual path starts in D if any of D remains; if all D is in the marked path, C is needed to reach u. The odd cycles in O select an odd subset of D and both endpoints, giving $H(O)=1+2^m$. Hence $H=2H(O)-1$, $\Delta=H(O)+1$. Both T and the extension are strong and the ratio tends to $1/2$.

For a **linear separation between the best singleton/cosingleton cut and the best unrestricted positive cut**, instead take C a directed triangle, and I the converse copy of O, v corresponding to u. Again use only the one gate. Write $h=H(O)$, which grows at least as $2^m$ by using one fixed vertex of C. Now $s_u=3$. In a failed split counted by $A_u-h$ all D must be on the marked path. That path uses D in order, then a nonempty path in C, then u. Count the failures: one C site leaves a two-site path, two leave a singleton (three choices of each subset size, each with one directed path), so the total is $3+3=6$, as counted directly by proper nonempty subsets. Thus $A_u=B_v=h+6$. Every vertex of T has indegree and outdegree at least two: in O each C site beats u and one companion, D beats C, u beats D and v, and all of I except possibly v beat each O site. Apply the converse on I. T is strong because both shores are strong and there are edges both ways. Every singleton or cosingleton cut therefore has $\Delta/H>2/3$, while the displayed cut has ratio
$$
 \frac{(h+6)^2+9}{h^2-9+(h+6)^2}\longrightarrow\frac12.
$$
The excess of the cheapest singleton/cosingleton over the global minimum is at least $(1/6-o(1))H$ on this infinite family.

## Replay

All 31,668 nonconstant labelled cuts for parent sizes 2 through 5, checking both inequalities, the strict ratio and both exact formulas at one gate by independent subset path counts. The respective one-gate totals are 2, 24, 288, 4480.

```js
function paths(b){
 let n=b.length,full=(1<<n)-1,h=new Int32Array(full+1),e=new Int32Array((full+1)*n),s=new Int32Array((full+1)*n);
 h[0]=1;
 for(let V=1;V<=full;++V)for(let i=0;i<n;++i)if(V>>i&1){
   let J=V^(1<<i),p=V*n+i;
   if(!J)e[p]=s[p]=1;
   for(let j=0;j<n;j++)if(J>>j&1){
     if(b[i]>>j&1)s[p]+=s[J*n+j];else e[p]+=e[J*n+j]
   }
   h[V]+=e[p]
 }
 return {h,e,s}
}
function test(n){
 let full=(1<<n)-1, count=0,pos=0,ones=0,lo=[2,1],best=[];
 for(let z=0;z<2**(n*(n-1)/2);z++){
 let b=Array(n).fill(0),t=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(z>>t++&1)b[i]|=1<<j;else b[j]|=1<<i
 let {h,e,s}=paths(b),H=h[full];
 for(let O=1;O<full;O++){
 let I=full^O,r=0,D=0,Q=0;
 for(let i=0;i<n;i++)if(O>>i&1)for(let j=0;j<n;j++)if((I&b[i])>>j&1){
  r++;
  let A=0,B=0;
  for(let v=O;v;v=(v-1)&O)A+=e[v*n+i]*h[O^v];
  for(let v=I;v;v=(v-1)&I)B+=s[v*n+j]*h[I^v];
  Q+=s[O*n+i]*e[I*n+j];D+=A*B
 }
 let h2=paths([...b.map((v,i)=>v+((I>>i&1)<<n)),O]).h[2*full+1],delta=h2-H;
 if(delta<D+Q||delta<H-h[O]*h[I]+Q||r&&delta*(r+1)<=r*H||r==1&&(delta!=D+Q||H!=h[O]*h[I]+D-Q))throw Error([z,O,r])
 if(r)pos++;if(r==1)ones++;count++;
 
 if(r&&delta*lo[1]<lo[0]*H)lo=[delta,H];
 }
 }
 return [n,count,pos,ones,lo,best]
}
for(let n=2;n<=5;n++)console.log(test(n))
```
