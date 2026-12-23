# March 6 opus S25: the first scalar trace collision that hides the packing polynomial

[Historical S25](https://github.com/eliottcassidy2000/math/commit/b462ec8532a0686f1076f6dd33457f8a42184498) asks whether the whole one-parameter Hamilton trace recovers the odd-cycle packing polynomial. It does not, even at order six.

Take outgoing masks A=(38,8,2,5,15,30), B=(32,1,3,7,15,30). Their raw signed path polynomial from [S25f](archive-mar06-s25f-signed-forest-trace.md) is identical:

    W_A(r)=W_B(r)=720r^5−192r³+16r.

Yet I_A(x)=1+6x+x², and I_B(x)=1+8x. Both specialize at x=2 to 17, but their pair coefficients differ. The former has five triangles, one five-cycle and a disjoint triangle pair; the latter has five triangles, three five-cycles and no pair. Their total triangle counts agree, as forced by the leading nontrivial trace coefficient. At order five or less no two disjoint odd cycles fit: I(x)=1+α₁x, with α₁ recoverable from H=W(1)/2^(n−1). Thus order six is sharp with no need for a global search below it.

The reason is explicit in [the four-edge trace coefficient](archive-mar06-s25g-four-edge-closed-coefficient.md): c₅ and a₃₃ enter through c₅+2a₃₃. From A to B that mixed statistic stays at 3 while its summands are exchanged. [The marked two-deletion defect](archive-mar06-opus-s5-pair-deletion-design-defect.md) is another case where an independent named measurement is needed to separate them. This is about the entire scalar polynomial W, not all transfer entries or all induced cards. It echoes the collision-energy peer result only in distinguishing scalar fibers from underlying multiplicities.

Exact replay (the search stops on the first lexicographic collision in this encoding):
```javascript
function seek(n){const F=(1<<n)-1,E=Array.from({length:n},(_,i)=>i),pairs=[];for(let i of E)for(let j=i+1;j<n;j++)pairs.push([i,j]);const D=new Int32Array((F+1)*n*n),seen=new Map;
function W(A){D.fill(0);for(let i of E)D[((1<<i)*n+i)*n]=1;for(let m=1;m<F;m++)for(let i of E)if(m>>i&1)for(let j of E)if(!(m>>j&1)){let a=(m*n+i)*n,b=((m|1<<j)*n+j)*n,s=A[i]>>j&1?1:-1;for(let k=0;k<n-1;k++){D[b+k]+=s*D[a+k];D[b+k+1]+=D[a+k]}}return E.map(k=>E.reduce((a,i)=>a+D[(F*n+i)*n+k],0)).join(",")}
function I(A){let C=[];for(let f of E){function walk(u,m,l){if(l>=3&&l%2&&(A[u]>>f&1))C.push(m);for(let j=f+1;j<n;j++)if(!(m>>j&1)&&(A[u]>>j&1))walk(j,m|1<<j,l+1)}walk(f,1<<f,1)}let v=[1,C.length,0,0];for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(!(C[i]&C[j])){v[2]++;for(let k=j+1;k<C.length;k++)if(!((C[i]|C[j])&C[k]))v[3]++}return v.join(",")}
for(let x=0;x<2**pairs.length;x++){let A=Array(n).fill(0);pairs.forEach(([i,j],k)=>{if(x>>k&1)A[i]|=1<<j;else A[j]|=1<<i});let w=W(A),i=I(A);if(seen.has(w)&&i!==seen.get(w).i)return {w,A,i,other:seen.get(w),x};if(!seen.has(w))seen.set(w,{A,i,x})}return {n,seen:seen.size}
}
console.log(seek(6));
```
