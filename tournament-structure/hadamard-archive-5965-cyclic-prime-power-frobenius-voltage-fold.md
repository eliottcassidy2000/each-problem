# S5965 — prime-power cyclic symmetry folds the entire path-cover polynomial

Archive source: [ring completion character and circle law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_ring_completion_character_20261209/README.md). Its rotation argument shows that a subgroup of order b stabilizing a board divides H. We strengthen the *polynomial* information, using actual cyclic voltage choices and a Frobenius change of variable.

## Theorem (all sizes, all odd prime powers)

Let a tournament T admit a free cyclic automorphism group of order P=p^a, p odd prime, m=n/P orbits. Put
```
Y = x^P - x^(P/p) = (x^p-x)^(P/p) in F_p[x].
```
Then its ordered path-cover polynomial R_T(x), with empty slots allowed, satisfies
```
R_T(x) mod p = sum_Q Y^(m-sum_{C in Q}(|C|-1)) prod_{C in Q} (2 c_C)
```
where Q ranges over vertex-disjoint **unoriented** odd simple cycles of length >=3 on the m named quotient vertices. For a chosen direction of a cycle C, let A_i be the set of permitted offsets on its i-th directed edge, and h_i=|A_i| mod p. The coefficient is
```
c_C = sum_i prod_{j != i} h_j (mod p).
```
It is independent of the chosen direction (l-1 is even). This is also the number modulo p of total-zero-voltage lifts summed over the two directions. Consequently the folded polynomial is monic in Y, degree m, with only powers of parity m. In particular a cyclic tournament of order p^a has R_T(x)=x^(p^a)-x^(p^(a-1)) mod p, regardless of its orientation; with two orbits R_T(x)=Y^2. This is a polynomial congruence, far stronger than just R_T(j)=0 mod p at integer reads. The polynomial records which quotient cycles overlap and their actual ordered offsets, not an assumption of independent chord residues.

## Proof: successor permutation and two levels of cancellation

Use the odd-cycle packing formula R_T(x)=sum_P 2^|P| x^(number of uncovered vertices + number of cycles). The cyclic group acts on these weighted configurations. All non-fixed packing orbits have cardinality divisible by p, so only packings fixed by the entire cyclic group survive modulo p. A fixed covered set consists of whole vertex fibers. Its directed successor permutation commutes with translation by 1 in Z/P. Therefore it is described exactly by a permutation of the covered fibers and a permitted translation offset on each arrow of that permutation. Conversely any such choices produce an invariant directed packing if all the resulting cycles have odd length >=3. Each quotient cycle uses distinct fibers; if its length is l and its offset sum is d, the lift has g=gcd(d,P) disjoint cycles of length lP/g, with gcd(0,P)=P. All l must be odd, since P is odd. For l=1, only nonzero offsets permitted by the internal tournament occur; these have lift length >=p>=3. No additional invariant packings are omitted by this successor description. The weighted contribution is 2^g x^g ≡2 x^g mod p since g is a p-power.

For a singleton fiber the internal translation tournament permits precisely one offset from each pair {d,-d}, d!=0. The uncovered option contributes x^P. For each g=p^j<P, there are phi(P/g)/2 permitted offsets of gcd g, and the weight 2 makes its term phi(P/g)x^g. Modulo p only g=P/p survives, with coefficient p-1=-1. Hence singleton covered-or-uncovered contribution exactly Y.

For a quotient odd cycle of length l>=3 consider the two orientations. In the group algebra F_p[Z/P] let f_i be the indicator polynomial for A_i, and J the sum of all group elements. Reverse arrows, negate each offset so that net voltage is also negated. The complementary reverse allowed-offset polynomial is J-f_i, since exactly one of two opposite vertex comparisons holds. Summing the forward and reversed counts (with net voltages matched up to sign) gives
```
prod_i f_i + prod_i (J-f_i) = J * sum_i prod_{j != i} h_j
```
because l odd cancels the term with no J, J^2=P J=0, and J f_i=h_i J. Thus the paired direction count is *constant at every exact voltage*, not just its residue class. Group voltages by gcd d,P as for a singleton. With 2^g=2 modulo p the contribution of the pair is
2 c_C [ x^P + sum_{j<a} phi(P/p^j)x^(p^j) ] = 2 c_C Y.
Each uncovered quotient fiber independently contributes Y. Each unoriented quotient cycle in a packing contributes its paired lift weight; disjoint fibers permit independent offsets. This proves the theorem.

In Frobenius language Y is the relative defect of two adjacent p-power levels, and is itself a p^(a-1) power. Retain this polynomial rather than evaluating at x in F_p, which would yield zero and erase the entire quotient. For example p=3,m=3 admits R_T(x)=(x^3-x)^3+2(x^3-x) with coefficient 2 at Y; this has nonzero x coefficient. For the single orbit at order9 it is x^9-x^3. This works independently of Paley assumptions and of whether a spanning ring was pinned. If T is a fixed-ring completion with rotational stabilizer divisible by P, this theorem applies to its actual subgroup. It is not a uniform integer lift over all primes, nor an absolute shtuka construction.

## Exact checks

120 literal p-invariant boards: p=3,m=1,2,3,4 (20,20,20,5 examples), p=5,m=1,2 (20,15), p=7,m=1 (20). Direct odd-cycle counts by vertex subsets, then elementary packing convolution modulo p, agree with the zero-voltage folded polynomial coefficient by coefficient. Independently 3600 group-ring checks across P=3,9,27,5,25,7 and odd l=3,5,7 verify constant voltage counts and the exact prime-power gcd-tier collapse. The tests are finite audits; proof above is for all p^a.

One explicit p3,m3 board has row masks (42,28,49,420,329,210,271,87,167). Its mod3 polynomial is x^9+x^3+x. Second board (274,100,137,35,14,21,189,315,126) has x^9+2x. Hence the quotient polynomial is not generally the path-cover polynomial of an ordinary tournament on m vertices; it is a weighted quotient that remembers allowed offsets.

Standalone JS reproduction of full-board checks (source masks not needed):
```js
let seed=127;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
function gen(p,m){let n=p*m,A=Array(n).fill(0),offset=Array.from({length:m},()=>Array.from({length:m},()=>[]));
 for(let u=0;u<m;u++){
  for(let d=1;d<=(p-1)/2;d++){let e=rand(2)?d:p-d;for(let a=0;a<p;a++)A[u*p+a]|=1<<(u*p+(a+e)%p)}
  for(let v=u+1;v<m;v++)for(let d=0;d<p;d++){
   let sign=rand(2);if(sign)offset[u][v].push(d);else offset[v][u].push((p-d)%p);
   for(let a=0;a<p;a++){let i=u*p+a,j=v*p+(a+d)%p;if(sign)A[i]|=1<<j;else A[j]|=1<<i}
  }
 }return {A,offset}}
function packing(cy,n,p){
 let N=1<<n,poly=Array.from({length:N},()=>new Int32Array(n+1));poly[0][0]=1;
 for(let s=1;s<N;s++){let l=s&-s,rest=s^l;
  for(let j=0;j<n;j++)poly[s][j+1]=poly[rest][j];
  let sub=rest;while(sub){let t=sub|l;if(cy[t])for(let j=0;j<n;j++)poly[s][j+1]=(poly[s][j+1]+2*cy[t]*poly[s^t][j])%p;sub=(sub-1)&rest}
 }return Array.from(poly[N-1]);
}
function direct(A,p){let n=A.length,N=1<<n,cy=new Int32Array(N);
 for(let s=1;s<N;s++){let l=s&-s,u=31-Math.clz32(l),k=s.toString(2).replace(/0/g,"").length;
  if(k<3||k%2===0)continue;
  function dfs(v,t){if(t===s){if(A[v]&l)cy[s]=(cy[s]+1)%p;return}
   let x=A[v]&s&~t;while(x){let b=x&-x;x^=b;dfs(31-Math.clz32(b),t|b)}}dfs(u,l)
 }return packing(cy,n,p);
}
function quotient(offset,p){let m=offset.length,N=1<<m,z=new Int32Array(N);
 for(let s=1;s<N;s++){let l=s&-s,u=31-Math.clz32(l),k=s.toString(2).replace(/0/g,"").length;
  if(k<3||k%2===0)continue;
  let ans=0;function dfs(v,t,r){if(t===s){for(let d of offset[v][u])if((r+d)%p===0)ans++;return}
   let x=s&~t;while(x){let b=x&-x;x^=b;let j=31-Math.clz32(b);for(let d of offset[v][j])dfs(j,t|b,(r+d)%p)}}
  dfs(u,l,0);z[s]=ans%p;
 }let G=packing(z,m,p),R=new Int32Array(m*p+1),cur=new Int32Array(m*p+1);cur[0]=1;
 for(let i=0;i<=m;i++){for(let j=0;j<=m*p;j++)R[j]=(R[j]+G[i]*cur[j])%p;
  let nex=new Int32Array(m*p+1);for(let j=0;j<=m*p;j++){if(j+p<=m*p)nex[j+p]=(nex[j+p]+cur[j])%p;if(j+1<=m*p)nex[j+1]=(nex[j+1]+p-cur[j])%p}cur=nex}
 return Array.from(R);
}
let ct=0;
for(const [p,m,c] of [[3,1,20],[3,2,20],[3,3,20],[3,4,5],[5,1,20],[5,2,15],[7,1,20]])
 for(let k=0;k<c;k++){let {A,offset}=gen(p,m);if(direct(A,p).join()!=quotient(offset,p).join())throw Error("voltage");ct++}
console.log(ct); // 120
seed=9123;
let controls=0;
for(const [p,P] of [[3,3],[3,9],[3,27],[5,5],[5,25],[7,7]])for(const l of [3,5,7])for(let k=0;k<200;k++){
 let f=Array.from({length:l},()=>Array.from({length:P},()=>rand(2)));
 let conv=(a,b)=>Array.from({length:P},(_,t)=>a.reduce((s,x,i)=>(s+x*b[(t-i+P)%P])%p,0));
 let v=Array(P).fill(0),w=v.slice();v[0]=w[0]=1;
 for(let F of f){v=conv(v,F);w=conv(w,F.map(x=>1-x))}
 let h=f.map(F=>F.reduce((s,x)=>s+x,0)%p);
 let c=h.reduce((s,x,i)=>(s+h.reduce((a,y,j)=>j===i?a:a*y%p,1))%p,0);
 if(v.some((x,i)=>(x+w[i])%p!==c))throw Error("conv");
 let G=new Map;for(let d=0;d<P;d++){let z=d,q=P;while(z){let r=q%z;q=z;z=r}G.set(q,((G.get(q)||0)+2*(v[d]+w[d]))%p)}
 for(let [g,x] of G){let e=g===P?2*c%p:g===P/p?(p-2*c%p)%p:0;if(x!==e)throw Error("tiers")}controls++
}
console.log(controls); // 3600
```

## Wider interpretation
- [S5964 sharp third-slot order mark](https://github.com/eliottcassidy2000/each-problem/commit/c0ad81e39d3319b814df0508708103eecda8774f): R_j mod16 at odd j reads order modulo4. Here a prime-power symmetry instead changes the whole variable and retains the actual quotient length budget.
- [S5955 composite conductor bank](https://github.com/eliottcassidy2000/each-problem/commit/fc7fd8480f7281b235657a73c92e75a84601c4ef): tensoring conductors loses an important integral oddness constraint; here reverse-complement is imposed *before* collapsing the group ring, so the actual cross-terms explain cancellation.
- [S5959 alphabet cutoff](https://github.com/eliottcassidy2000/each-problem/commit/c9ffca25ae769482b9f3327a720be0c196a276cb): exact integral amplitude versus visible Fourier sectors. The quotient variable Y similarly vanishes at all residue-field points but stays nonzero as a polynomial; no absolute-height conclusion follows from vanishing at evaluations.
- Hardy's S307 integer prime-power cover ladder retains exact fixed-cover tiers beyond first residue; the present group-algebra pairing sums the nonzero-voltage tiers at first residue. Cauchy's S295 full continuation quotient is a complementary observer question; ours identifies the hidden Frobenius factor in a genuinely symmetric physical graph. Next: retain lower orbit-size tiers modulo p^k and analyze whether a similarly compact quotient polynomial survives with lifts.
