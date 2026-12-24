# Paley-19 triangle flips first separate at Walsh degree eight

The [all-flip DRT spectrum and sixth-shell formulas](https://github.com/eliottcassidy2000/each-problem/commit/612a348955bfe14b235eaa925cb2c130c612189d), also independently checked in [the mixed-column proof](https://github.com/eliottcassidy2000/each-problem/commit/e75e98ceeb461fdd332017f4555bfbad7035514a), do not imply identical Hamilton counts. Use Paley-19 with arc i→j when j−i is a nonzero quadratic residue. Compare the flips a={0,1,2} and b={0,1,8}. They retain all named scores and have the same skew spectrum, largest deletion Pfaffian magnitudes, and regular Walsh coefficients through degree six. They first differ at degree eight.

Let F_T(t)=sum over permutations of prod_i (1+t S_(pi_i,pi_(i+1))), without the n! normalizer. Permutation reversal gives an even polynomial in t of degree at most 18. Evaluate F_b−F_a at t=0,...,9 modulo 101, obtaining

    0, 13, 35, 58, 95, 45, 94, 15, 10, 54.

The ten distinct squared nodes make this Vandermonde invertible. Its coefficients for degrees 0,2,...,18, modulo 101, are

    0, 0, 0, 0, 35, 51, 40, 89, 0, 0.

In particular the exact eighth coefficient is nonzero. Its lower predecessors vanish exactly, not merely modulo 101, by the previous DRT uniformity theorem (constant term equal by size, degree two/four by regularity, degree six by the theorem). The normalized Walsh difference is also nonzero because 19! is a unit modulo 101. Zeros at degrees sixteen and eighteen here are modular only.

Exact Hamilton counts are 1,171,760,187,603 and 1,171,762,637,181 respectively, difference 2,449,578. The third affine orbit representative {0,1,12} is paired with b by x→1−x, which takes the converse; the Hamilton count and F_T agree. Explicit affine orbit sizes under square multipliers and translations are 171,57,57, exhausting 285 cyclic triples. A named local clue already distinguishes the first two representatives: the homogeneous cone banks around a have source/sink sizes (2,2), while those around b have (1,3). This is not a reduction of the degree-eight coefficient to that statistic.

Exact replay below uses `dp[S,j]=sum_i dp[S\{j},i] weight(i,j)`. In the modular code each stored sum has at most 18 summands less than 101, so Uint16 accumulation is exact. In the integer code each state with fixed endpoint is bounded by 18! < 2^53, and the final sums fit safely as well.

```js
const n=19,N=1<<n,p=101,mod=x=>(x%p+p)%p;
const Q=new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n));
const arc=(i,j)=>Q.has((j-i+n)%n);
const a=[0,1,2],b=[0,1,8],d=[0,1,12];
function calc(T,t,exact=false){
 const weight=(i,j)=>{
   let sign=arc(i,j)!==(T.includes(i)&&T.includes(j))?1:-1;
   return exact?+(sign>0):mod(1+t*sign);
 };
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>weight(i,j)));
 const dp=exact?new Float64Array(N*n):new Uint16Array(N*n);
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<N;s++)for(let a=s;a;a&=a-1){
   const i=31-Math.clz32(a&-a),x=dp[s*n+i],v=exact?x:x%p;
   if(!v)continue;
   for(let b=(N-1)^s;b;b&=b-1){
     const j=31-Math.clz32(b&-b),r=v*A[i][j];
     dp[(s|1<<j)*n+j]+=exact?r:r%p;
   }
 }
 let total=0;
 for(let i=0;i<n;i++)total+=dp[(N-1)*n+i];
 if(!Number.isSafeInteger(total))throw Error("unsafe");
 return exact?total:mod(total);
}
console.log([a,b,d].map(T=>calc(T,1,true)));
const y=[0];for(let t=1;t<=9;t++)y.push(mod(calc(b,t)-calc(a,t)));
console.log(y);
function inv(x){for(let j=1;j<p;j++)if(mod(x*j)===1)return j;throw Error(x)}
let M=y.map((v,t)=>[...Array.from({length:10},(_,i)=>Number(BigInt(t)**BigInt(2*i)%BigInt(p))),v]);
for(let k=0;k<10;k++){
 let i=k;while(!M[i][k])i++;
 [M[i],M[k]]=[M[k],M[i]];
 const u=inv(M[k][k]);M[k]=M[k].map(x=>mod(x*u));
 for(let j=0;j<10;j++)if(j!==k){
   const u=M[j][k];M[j]=M[j].map((x,h)=>mod(x-u*M[k][h]));
 }
}
console.log(M.map(x=>x.at(-1)));
```

Archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) distinguish low-order score terms from the full count; [degree-six signed motifs](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) set the fixed-rank baseline; [small-order spectrum constraints](https://github.com/eliottcassidy2000/math/commit/a05c38394147464a29f4686b7da20b77c750506c) keep exact witnessed counts separate from coverage beyond the checked order. This is an explicit separator, not an all-DRT degree-eight formula or a Hamilton extremality claim.
