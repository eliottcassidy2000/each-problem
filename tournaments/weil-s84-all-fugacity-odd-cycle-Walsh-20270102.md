# All-fugacity Fourier formula for odd directed-cycle packing polynomials

AI-assisted extension of [S84 fundamentality](https://github.com/eliottcassidy2000/math/commit/536be738d2c2c230866d83d152056b25f966cae2), actual program, output and broadcast read. The archived argument makes path reversal a separate necessary generator, but the odd-cycle identity already implies it: reversal bijects every named pack with the reversed pack. The two directions do not coexist as directed cycles in a tournament; the expansion sums over orientations of the underlying complete graph. Parity alone does not imply the claimed energy split or entropy rates. The following gives the actual Fourier coefficients for every fugacity, not just 2.

For a labeled n-site tournament let Z_T(z)=sum_P z^|P|, where P is an unordered pack of vertex-disjoint simple directed odd cycles of length >=3. Let X_ij=+1 for i→j (i<j), -1 otherwise. Define the formal Walsh coefficient c_F(z)=E[Z_T(z) prod_(ij in F) X_ij], uniform independent edges. Write F as an undirected graph including all isolated vertices.

**Theorem.** Unless every nontrivial component of F is a path of positive even edge length, c_F=0. In the surviving case let r be the number of nontrivial paths, s the number of isolated vertices, e=|F|=n-r-s, and sigma the sign product of ascending (+) and descending (-) edges along any chosen traversal of each path. Its value is independent of traversal reversal. Then
```
c_F(z) = sigma * 2^(r-n) * r! * s!
         * [x^r y^s] exp((2-z)y) ((1+x+y)/(1-x-y))^(z/2).
```
Formal powers are expanded at x=y=0. In particular at z=2 this reduces to sigma*2^(r-n+1)*(r+s)! whenever r+s>=1, the usual Hamilton Walsh coefficient by the odd-cycle formula. For every z>0 the displayed support is exact (all surviving entries have nonzero magnitude); for arbitrary complex z the surviving entries may have additional roots. For n>=3 and z!=0 the exact degree is 2 floor((n-1)/2), with no appeal to H at z=2.

Proof: expand indicators of every directed odd-cycle pack as products (1 +/- X_ij)/2. A support with a degree>=3 cannot occur. Reversing an individual directed odd cycle changes its selected sign by (-1)^b if b selected edges lie in that cycle; hence odd b terms cancel, including every full selected cycle. What remains has selected path fragments, which may be reversed independently within each cyclic word, using arbitrary connecting arcs of the complete graph; an odd-length fragment has opposite sign and cancels. For even fragments all signs agree and every marked path has two orientations. Collapse each marked path to one atom, keeping s unmarked singletons. The original cycle length is odd iff its atom count is odd, since all selected path lengths are even. Admissible contracted cycles have odd size >=3 or singleton marked atom (whose path closes by its endpoint edge). A singleton unmarked atom is not a cycle. All marked atoms must lie in cycles; unused singles are allowed, and each gives a factor 2 after factoring out 2^-n. The weight of each directed contracted cycle is z; its cyclic order count on j named atoms is (j-1)!. We thus obtain the labeled set EGF
exp(2y + zx + z*sum_(odd j>=3)(x+y)^j/j)
= exp((2-z)y) ((1+x+y)/(1-x-y))^(z/2).
Multiply by 2^r for fragment orientations and by sigma, giving the result. For z>0 every marked path can close separately, certifying positivity. The top degree is bounded because each nontrivial path consumes one extra vertex; a single even-length path on the largest odd number of vertices has coefficient sigma*z/2^e (for n even one unused singleton doubles the atom weight). This proves nonvanishing for all z!=0.

## Exact mixed covariance
Let a=e/2>=1. The number of surviving supports with r paths and s=n-2a-r>=0 isolated vertices is
n!/(s! r! 2^r) * binom(a-1,r-1).
Choose the ordered path lengths by composing a into r positive parts, divide by component order and path reversal, and arrange vertices. Define W(r,s;z)=r!s![x^r y^s]E(x,y,z) for the EGF above. Uniform tournament bilinear covariance (no complex conjugation) is exactly
```
Cov(Z(z),Z(w)) =
sum_(a>=1,1<=r<=min(a,n-2a))
 n!/(s! r! 2^r) binom(a-1,r-1) 2^(2r-2n)
 W(r,s;z) W(r,s;w).
```
For Hermitian covariance replace w by its conjugate. Each individual odd-cycle packing-count covariance is extracted as a coefficient in z,w. The mean is 2^-n W(0,n;z). This differs from the archived scalar energy extrapolation and retains the full cycle-count covariance; it follows from orthogonality of all literal named Walsh rows.

## Replay (JavaScript)
Exact integer comparisons for all supports and all labeled boards on n=1..6 at z=-1,0,1,2,3: 169335 coefficients. For n<=6 there are at most two mutually disjoint cycles, so explicit packs suffice. All intermediary values are exact small integers or binary rationals in JS. This code reproduces the actual test:
```js
let checked=0;
for(let n=1;n<=6;n++){
 const edges=[],E=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){E[i][j]=E[j][i]=edges.length;edges.push([i,j])}
 const m=edges.length,N=1<<m,cy=[];
 function dfs(a,used,p){
  if(p.length>=3&&p.length%2===1){
   let mask=0,req=0;
   for(let i=0;i<p.length;i++){let x=p[i],y=p[(i+1)%p.length];mask|=1<<E[x][y];if(x<y)req|=1<<E[x][y]}
   cy.push({used,mask,req})
  }
  for(let b=a+1;b<n;b++)if(!(used>>b&1))dfs(a,used|1<<b,p.concat(b))
 }
 for(let a=0;a<n;a++)dfs(a,1<<a,[a]);
 let pairs=[];
 for(let i=0;i<cy.length;i++)for(let j=i+1;j<cy.length;j++)
   if(!(cy[i].used&cy[j].used))pairs.push([cy[i].mask|cy[j].mask,cy[i].req|cy[j].req]);
 let c1=new Int32Array(N),c2=new Int32Array(N);
 for(let t=0;t<N;t++){
  for(let c of cy)if((t&c.mask)===c.req)c1[t]++;
  for(let [mask,req] of pairs)if((t&mask)===req)c2[t]++
 }
 function forest(f){
  let adj=Array.from({length:n},()=>[]);
  for(let i=0;i<m;i++)if(f>>i&1){let [a,b]=edges[i];adj[a].push(b);adj[b].push(a)}
  if(adj.some(a=>a.length>2))return null;
  let seen=Array(n).fill(false),r=0,s=0,sign=1;
  for(let a=0;a<n;a++)if(adj[a].length<=1&&!seen[a]){
   seen[a]=true;if(!adj[a].length){s++;continue}
   let len=0,p=-1,v=a;
   while(true){let w=adj[v].find(x=>x!==p);if(w===undefined)break;if(w<v)sign=-sign;len++;seen[w]=true;p=v;v=w}
   if(len%2)return null;r++
  }
  return seen.every(Boolean)?{r,s,sign}:null
 }
 let fs=Array.from({length:N},(_,f)=>forest(f)),fac=[1,1,2,6,24,120,720];
 for(let z of [-1,0,1,2,3]){
  let arr=Float64Array.from(c1,(c,i)=>1+z*c+z*z*c2[i]);
  for(let k=1;k<N;k*=2)for(let i=0;i<N;i+=2*k)for(let j=0;j<k;j++){
   let a=arr[i+j],b=arr[i+j+k];arr[i+j]=a+b;arr[i+j+k]=a-b
  }
  let memo=new Map;
  function W(r,s){
   let k=r+":"+s;if(memo.has(k))return memo.get(k);if(!r&&!s)return 1;
   let mark=r>0,R=r-(mark?1:0),S=s-(mark?0:1),out=(mark?z:2)*W(R,S);
   function choose(a,b){return fac[a]/fac[b]/fac[a-b]}
   for(let a=0;a<=R;a++)for(let b=0;b<=S;b++)
    if(a+b>=2&&(a+b)%2===0)out+=z*choose(R,a)*choose(S,b)*fac[a+b]*W(R-a,S-b);
   memo.set(k,out);return out
  }
  for(let f=0;f<N;f++){
   let x=fs[f],expect=x?x.sign*2**(m+x.r-n)*W(x.r,x.s):0;
   let parity=0,v=f;while(v){v&=v-1;parity^=1}
   let actual=arr[f]*(parity?-1:1);
   if(actual!==expect)throw Error(JSON.stringify({n,z,f,actual,expect,x}));checked++
  }
 }
}
if(checked!==169335)throw Error("count");
```
Archive bridges: [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). Peer contact-forest positivity and the connected-block expansion motivate the odd-cycle contraction, not claimed as new. No global Chan–Pak conclusion.
