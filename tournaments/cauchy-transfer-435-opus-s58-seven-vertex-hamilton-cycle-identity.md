# Opus S58 transfer: exact seven-vertex H–Hamilton cycle relation, and a trace-formula counterexample

Historical source https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4. THM-133 gives H=(462−tr(A⁴))/2 for Z7 circulant tournaments. We derive a different universal identity on **all** tournaments of order seven and show why the circulant trace rule must not be extended even to regular noncirculant boards.

Let C=c3, K=c5−2ov1−2ov2 as in transferred S60, and C7 number of directed Hamilton cycles. The odd-cycle collection formula H=I(Ω,2) gives, on seven vertices,
    H=1+2(C+c5+C7)+4D,
where only disjoint triangle pairs can contribute beyond one cycle. Since D=binom(C,2)−ov1−ov2, this becomes exactly
    H=1+2C²+2K+2C7.
Combining with the nonregular correction https://github.com/eliottcassidy2000/each-problem/commit/6e83eb4cc90cc13599833df8b29ce3f67dcf64e9 yields a complete score/transport correction to H−2C7. For regular order seven C=14, K=−126, so **H=141+2C7**, with no spectral flatness assumption. Thus among regular seven-vertex tournaments the Hamilton-path maximizer is exactly the Hamilton-cycle maximizer.

**Exact census:** all 2640 labeled regular 7-tournaments have the following triples (H,C7,tr A⁴) with multiplicity:
{
  "175,17,112": {
    "count": 720,
    "witness": 232512
  },
  "171,15,96": {
    "count": 1680,
    "witness": 625984
  },
  "189,24,84": {
    "count": 240,
    "witness": 628304
  }
}
The middle regular class (mask 625984; arc bit i+j(j−1)/2, j>i) has H=171, C7=15, trace4=96. The circulation-only affine prediction yields 183 rather than 171. Moreover it has smaller trace4 than the interval's 112 but also smaller H than interval 175. Thus even in the regular stratum trace concentration alone is not a monotone objective; the circulant formula remains valid on its two orbit classes.

## Reproducible exact census
```javascript
let n=7,edges=[];for(let j=1;j<n;j++)for(let i=0;i<j;i++)edges.push([i,j]);let d=new Int8Array(n),rem=new Int8Array(n);rem.fill(n-1);let hist={},count=0;
function calc(m){let A=(i,j)=>i===j?0:i<j?m>>>(j*(j-1)/2+i)&1:1-(m>>>(i*(i-1)/2+j)&1);let f=new Int32Array(128*n);for(let i=0;i<n;i++)f[(1<<i)*n+i]=1;for(let s=1;s<128;s++)for(let i=0;i<n;i++)if(f[s*n+i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A(i,j))f[(s|1<<j)*n+j]+=f[s*n+i];let H=f.slice(-n).reduce((a,b)=>a+b,0);f.fill(0);f[n]=1;for(let s=1;s<128;s++)for(let i=0;i<n;i++)if(f[s*n+i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A(i,j))f[(s|1<<j)*n+j]+=f[s*n+i];let C=0;for(let j=0;j<n;j++)C+=f[127*n+j]*A(j,0);let tr=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){let a=0,b=0;for(let k=0;k<n;k++){a+=A(i,k)*A(k,j);b+=A(j,k)*A(k,i)}tr+=a*b}let key=[H,C,tr].join(",");if(!hist[key])hist[key]={count:0,witness:m};hist[key].count++;count++}
function rec(k,m){if(k===edges.length){calc(m);return}let[i,j]=edges[k];rem[i]--;rem[j]--;for(let bit=0;bit<=1;bit++){let v=bit?i:j;d[v]++;if(d[i]<=3&&d[j]<=3&&d[i]+rem[i]>=3&&d[j]+rem[j]>=3)rec(k+1,m|bit<<k);d[v]--}rem[i]++;rem[j]++}
rec(0,0);console.log(count,hist);
```

The same OCF cancellation works at orders 5 and 6 with C7=0. At order 8 the first new term is a disjoint 3+5 pair, and at 9 a triple of triangles and C9 enter. Thus the 7→8 threshold is a literal first new support type, not a continuous spectral fit. The S58 Paley19 crossover was independently reproduced in earlier transfer 424, now known from the later archive at 19; the unrestricted large-order Hamilton extremum remains open.
