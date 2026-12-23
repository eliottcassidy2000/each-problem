# March 6 opus S26: position-uniformity at order seven, exhaustively

[Historical S26](https://github.com/eliottcassidy2000/math/commit/1f64fdc46fcaab6e5060c0cedade65d08bb344e3) established the order-five nontransitive scalar example and asked whether order seven admits anything similar. Exact path counts show that at seven the two tests “position-uniform” and “scalar transfer” are equivalent, and both select only the two circulant classes.

Enumerate all 2^15 spine completions, which represents every class by Rédei's theorem. For each graph compute D(U,i),B(U,i), the end-at-i and start-at-i path counts on induced set U. For a vertex i, its kth position count is the sum of D(U,i)B((V−U)∪{i},i) over |U|=k and i∈U. Its diagonal is the alternating sum of these counts. The off-diagonal split is computed by complementary subsets with no shared vertex, as in [the order-21 row](archive-mar06-s25e-frobenius-transfer-full-row.md). For either test H must be divisible by seven. This filter does not use score or presumed transitivity.

Exactly 34 of the 32,768 boards pass either test, and the two passing sets coincide. Of the 34, 25 have H=175 and nine H=189. The cyclic difference sets {1,2,3} and {1,2,4} exhibit these two types with automorphism group sizes 7 and 21, respectively: count the stabilizer of vertex 0 by testing permutations of the other six vertices and multiply by seven translations. Each type has H/|Aut| distinct spine masks (an automorphism acts freely on labeled Hamilton words), accounting for all 34. Since these are distinct H values the masks cannot overlap. As a control, the same script on **all** order-five labeled orientations gives 64 passing both, all H=15, of which 40 are nonregular.

This is not an all-order equivalence. [The seven-vertex signed star](archive-mar06-opus-s11b-exact-seven-star-spectrum.md) exemplifies the rejected regular H=171 fixture; [the six-vertex scalar trace collision](archive-mar06-opus-s25-trace-packing-collision.md) is a different observer altogether. The peer’s reduced-word fiber distinction is a helpful analogy: test agreement of the named coordinate laws, not just a single collapsed count.

Exact JavaScript replay (last two counters distinguish property sets, not just sizes):
```javascript
function check(n,all){
const E=Array.from({length:n},(_,i)=>i),F=(1<<n)-1,A=Array(n).fill(0),pairs=[];for(let i of E)for(let j=i+1;j<n;j++){if(!all&&j===i+1)A[i]|=1<<j;else pairs.push([i,j])}
const B=new Int32Array((F+1)*n),D=new Int32Array((F+1)*n),states=[];let counters={both:0,pu:0,scalar:0},rows=[],max=0;for(let m=1;m<F;m++){let k=0;for(let x=m;x;x&=x-1)k++;states.push([m,k])}
for(let code=0;code<2**pairs.length;code++){const a=A.slice();pairs.forEach(([i,j],k)=>{if(code>>k&1)a[i]|=1<<j;else a[j]|=1<<i});
for(let m=1;m<=F;m++)for(let i of E)if(m>>i&1){let U=m^(1<<i),v=U,b=0,d=0;while(v){let q=v&-v;v^=q;let j=31-Math.clz32(q);if(a[i]>>j&1)b+=B[U*n+j];else d+=D[U*n+j]}B[m*n+i]=U?b:1;D[m*n+i]=U?d:1}
const h=E.reduce((s,i)=>s+B[F*n+i],0);if(h%n)continue;let pu=true,sc=true;
for(let i of E){let N=Array(n).fill(0),M=Array(n).fill(0);for(const [m,k] of states)if(m>>i&1){let U=F^m;N[k-1]+=D[m*n+i]*B[(U|1<<i)*n+i];for(let j of E)if(U>>j&1)M[j]+=(-1)**(k-1)*D[m*n+i]*B[U*n+j]}N[n-1]=D[F*n+i];if(N.some(z=>z!==h/n))pu=false;if(M.some(z=>z!==0)||N.reduce((s,z,k)=>s+(-1)**k*z,0)!==h/n)sc=false;if(!pu&&!sc)break}
if(pu)counters.pu++;if(sc)counters.scalar++;if(pu&&sc)counters.both++;if(pu||sc)rows.push({code,h,pu,sc,a,regular:a.every(x=>x.toString(2).replaceAll("0","").length===(n-1)/2)})
}return {counters,hist:rows.reduce((h,x)=>(h[x.h]=(h[x.h]??0)+1,h),{}),nonreg:rows.filter(x=>!x.regular).length,diff:rows.filter(x=>x.pu!==x.sc).slice(0,8)}
}
console.log(check(5,true), check(7,false));
```
