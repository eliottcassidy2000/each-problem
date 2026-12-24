# No chiral endpoint-balanced module through order nine

This tests the [half-slot criterion](https://github.com/eliottcassidy2000/each-problem/commit/307edc662c98494797191454092bf5a82252a748) on every regular tournament of order seven and nine, up to relabeling only the neighborhood of one fixed vertex. At these orders the single slot q=1 already implies full endpoint balance, and every endpoint-balanced board is self-converse. This does not settle orders 11 through 19.

| order | regular normalized boards | D(1)=0 | all D=0 | all D=0 but not self-converse |
|---:|---:|---:|---:|---:|
| 7 | 132 | 48 | 48 | 0 |
| 9 | 46,144 | 1,216 | 1,216 | 0 |

The regularity constraint comes from the leading coefficient in the peer's criterion. The sizes below seven have unique regular isomorphism types at odd orders 1,3,5 (at order 5 the two in- and two out-neighbors of a fixed vertex each have a prescribed internal orientation, after which margins determine the cross block). Each is a cyclic tournament, hence self-converse by negation.

For n=2m+1 relabel the fixed vertex 0 to beat 1,…,m. Enumerate every orientation of the remaining pairs, discarding a branch only when a degree has exceeded m or cannot reach m with its unused pairs. The counts can be multiplied by binom(n−1,m) for the fully labeled totals 2,640 and 3,230,080. Compute start/end counts on every support using subset recursion. To evaluate D(q) multiply the start-minus-end count on each named support by the count of (q−1)-slot covers of its complement, including empty slots. Check q=1 through m−1. For each remaining board test all vertex bijections consistent with reversing every previously placed arc.

## Exact replay (JavaScript)
```js
for(const n of [7,9]){
 const m=(n-1)/2,N=1<<n,A=new Int32Array(n),d=new Int32Array(n),pairs=[];
 for(let i=1;i<n;i++)if(i<=m){A[0]|=1<<i;d[0]++}else{A[i]|=1;d[i]++}
 for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 const rem=new Int32Array(n).fill(n-2);
 const e=new Int32Array(N*n),s=new Int32Array(N*n),ha=new Int32Array(N),
       prev=new Int32Array(N),cur=new Int32Array(N);
 let cnt=0,pass=0,full=0,nsc=0;
 function sc(){
   let used=0,p=[];
   function f(i){
     if(i===n)return true;
     for(let j=0;j<n;j++)if(!(used>>j&1)){
       let ok=true;
       for(let k=0;k<i;k++)if(((A[k]>>i)&1)===((A[p[k]]>>j)&1)){ok=false;break}
       if(ok){used|=1<<j;p[i]=j;if(f(i+1))return true;used^=1<<j}
     }return false;
   }return f(0);
 }
 function check(){
   cnt++;e.fill(0);s.fill(0);ha.fill(0);
   for(let mask=1;mask<N;mask++)for(let b=mask;b;b&=b-1){
     let i=31-Math.clz32(b&-b),B=mask^(1<<i),idx=mask*n+i;
     if(!B){e[idx]=s[idx]=1;ha[mask]++;continue}
     let es=0,ss=0;
     for(let t=B;t;t&=t-1){
       let j=31-Math.clz32(t&-t);
       if(A[j]>>i&1)es+=e[B*n+j];else ss+=s[B*n+j];
     }
     e[idx]=es;s[idx]=ss;ha[mask]+=es;
   }
   for(let i=0;i<n;i++)if(e[(N-1)*n+i]!==s[(N-1)*n+i])return;
   pass++;prev.fill(0);prev[0]=1;
   for(let q=2;q<=m-1;q++){
     cur.set(prev);
     for(let b=1;b<N;b++)for(let t=b;t;t=(t-1)&b)cur[b]+=ha[t]*prev[b^t];
     for(let i=0;i<n;i++){
       let v=0;
       for(let t=1;t<N;t++)if(t>>i&1)v+=(s[t*n+i]-e[t*n+i])*cur[(N-1)^t];
       if(v)return;
     }prev.set(cur);
   }
   full++;if(!sc())nsc++;
 }
 function visit(k){
   if(k===pairs.length){check();return}
   let [i,j]=pairs[k];rem[i]--;rem[j]--;
   for(let a=0;a<2;a++){
     let x=a?i:j,y=a?j:i;d[x]++;
     if(d[x]<=m&&d[x]+rem[x]>=m&&d[y]+rem[y]>=m){
       A[x]|=1<<y;visit(k+1);A[x]^=1<<y;
     }
     d[x]--;
   }
   rem[i]++;rem[j]++;
 }
 visit(0);console.log({n,cnt,pass,full,nsc});
}
```

Archive lenses: [small regular Paley cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) organizes regular boards rather than arbitrary examples; [ordered-cover seam](https://github.com/eliottcassidy2000/math/commit/e07f05b9fee231e59ba7c474fd52c59bc63d3980) keeps a named endpoint when summing over the other slots; [skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) warns that an observed spectral balance does not identify the physical orientation. Here both full balance and self-converse are checked independently.
