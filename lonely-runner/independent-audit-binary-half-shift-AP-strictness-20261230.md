# Independent audit: arbitrary binary half-shifts on the twice-prime AP

30 December 2026. Reviewed [complete theorem](https://github.com/eliottcassidy2000/each-problem/commit/13b27b954cccde27bff6041c9b95bddb2335c385) and [grid-sector theorem](https://github.com/eliottcassidy2000/each-problem/commit/9071cebd528d3d11d12f0c7896c204fbd46f1d96). **Pass.** Priority remains with the original theorem authors. This concerns only speeds 1,...,2q−1 with binary half-shifts, q odd prime, and the stated scalar CRT transfer; no unrestricted Lonely Runner claim.

## 1. Grid reduction and residual guard

Write n=2q. At grid times r/n, shifted floor phases are qe_j+rj modulo n. Requiring all such residues to be in {1,...,n−2} gives a rightward strict perturbation (take less than the smallest distance to the next wall). Reduction modulo q is ui; choosing the parity of r separately from u by CRT, the center label q forces r odd when e_q=0. When u=0, all outputs are 0 or q, so all are allowed iff e_j=1−j mod2. When u≠0, only the paired labels with uj=−1 mod q can reach the excluded n−1; both must be even outputs, equivalently both have unchanged index parity. This reproves the grid criterion in the needed c=0 case, not assuming a strict claim at the upper endpoint. For e_q=1 translate by 1/2 and toggle each odd label to make e_q=0.

So a nonzero unresolved mask with center even has no pair of unchanged index parities, and whenever an even label is unshifted its odd partner at displacement q is unshifted. If all evens were unshifted every odd partner and the center would be unshifted too; thus a least shifted even i=2b exists. All earlier evens and their odd partners are unshifted. Toggling time/odd shifts preserves even parities and actual distances.

## 2. Small/large and middle lemma

At τ=1/(2b) with e_b=0 and e_i=1, labels b and i have phase 1/2. Nonmultiples of b clear ≥1/(2b)>1/n for either half-shift. If b>2q/3 there are no other multiples before n. If 3b<q+1, the lower ε=1/(6bq) is strictly less than both upper bounds in the theorem, precisely by 3(q−b)>2q−1. Every larger multiple moves by >1/n and all moves are bounded by 1/(2b)−1/n≤1/2−1/n, while nonmultiples stay strictly clear. This also handles b=1, avoiding an unsupported assertion that 1/(4bq) alone suffices. For q>3 prime the middle range is n/3<i<2n/3. The boundary q=3,i=4 is handled explicitly below.

At τ=a/i+ε, gcd(a,i)=1 and 2/(3ni)<ε<1/(ni), every motion is <1/i≤1/4. Labels b,i remain strict; later multiples move >1/n and remain safe from the opposite boundary. All other baseline shifted residues are nonzero modulo i. Only residue i−1 can become too close to zero under positive motion; the exact conditions are aj≡−1 if unshifted and aj≡b−1 if shifted. For such a dangerous label j, strictness is equivalent to jε<1/i−1/n. Its cutoff at the lower limit ε=2/(3ni) is j<M=3(n−i)/2. Taking ε sufficiently close above that limit handles all finitely many danger labels below M. Equality at j=M must be excluded using actual parity, not an epsilon convention.

## 3. Middle constructions

**i divisible by four.** Write i=2^k o, k≥2, o odd. Since b even, e_b=0 already. With J0=n−i+o and aJ0≡−1 mod i, J0 is an odd unit: a common odd prime divides o and n, impossible since o<i<n and o≤i/4<q. J0 is the largest first-class index (J0+i>n). Its companion J1=J0+b=n−i/2+o is the largest second-class index (i/2>o); earlier members <M. Check J0<M because 2o≤i/2<n−i. Moreover J1<M iff i+o<q, guaranteed by i<2n/5. If i>2n/5 and J1≥M, then J1>q since M>q, and J1<q+i because o≤i/4<1.5i−q. J1 is odd, so its even partner J1−q is below i and unshifted; the guard forces J1 itself unshifted. Thus it cannot be the shifted danger label. Equality i=2n/5 requires q=5,i=4 and gives J0=7,M=J1=9. If e9=0 the prior logic already works; otherwise use X=nτ=199/90. Direct floors give (2,4,6,8,11,13,15,17,19) mod10 = (2,4,6,8,1,3,5,7,9). Only label9 requires shift and labels2,7 require no shift. Those labels are forced by the guard, and all floors strictly interior. No other bit is constrained.

**i≡2 mod4.** Here b odd. J0=n−b is an odd unit modulo i (any common odd prime divides b and n; b<q). With aJ0≡−1, largest second-class index is J1=n−i, and earlier first-class indices ≤n−3b<M. J1<M always. J0<M iff i<q, in which case toggle to e_b=0 and apply the middle lemma. If i>q then J0>q and its even partner q−b<i is originally unshifted. Thus J0 originally unshifted, and toggling makes it shifted. When e_b originally1 this single toggle gives both required parities and the lemma works. When e_b originally0, toggle to 1 and use τ=1/b. Since q/2<b<2q/3 the only multiples before n are b,2b,3b; all three are shifted: first by toggle, second by the least-even condition, third because its originally unshifted even partner 3b−q lies below i. All nonmultiples clear at least 1/(2b)>1/n since b odd. The boundary i=q is impossible.

For q=3,i=4, scaled X=29/20 has floor vector modulo6 equal (1,2,4,5,1). Only label4 is required shifted and label2 unshifted. Exact floor positions are interior. This closes the endpoint. Consequently every nonzero residual and every grid-certified mask has strict clearance.

The zero and alternating masks are *exactly* the tight ones: for zero, n points 0,t,...,(n−1)t on a circle force two within circular distance≤1/n and their difference uses one of the specified speeds. A unit grid time attains 1/n. Alternating is precisely the same system translated by 1/2. No bare finite absence is used.

## 4. Independent complete mask-union replay

The following code does not use the constructive middle lemma or the original 3-state mask census. It enumerates distinct walls in X=nτ, tests the exact rational interior midpoint of every chamber, and records the entire parity subcube where all runners are strictly safe. A shift is allowed precisely when the corresponding floor sector lies in {1,...,n−2}; since midpoints are interior, this is exact strictness, not merely closed clearance. The union of all such cubes covers every mask except zero and alternating. The two excluded masks have a separate analytic proof above.

```js
console.log((()=>{function test(q){const n=2*q,L=n-1, all=(1<<L)-1, gcd=(a,b)=>b?gcd(b,a%b):a, cmp=(u,v)=>u[0]*v[1]-v[0]*u[1], wall=new Map;
for(let j=1;j<n;j++)for(let a=0;a<=n*j;a++){let g=gcd(a,j);wall.set((a/g)+"/"+(j/g),[a/g,j/g])}
let W=[...wall.values()].sort(cmp),cubes=new Map;for(let k=1;k<W.length;k++){let [a,b]=W[k-1],[c,d]=W[k],num=a*d+b*c,den=2*b*d,need0=0,need1=0;
for(let j=1;j<n;j++){let r=Math.floor(num*j/den)%n, r1=(r+q)%n,s0=r>0&&r<n-1,s1=r1>0&&r1<n-1;if(!s0&&!s1)throw Error('no parity');if(!s0)need1|=1<<(j-1);if(!s1)need0|=1<<(j-1)}
let free=all^(need0|need1),key=need1+":"+free;cubes.set(key,{need1,free,pop:free.toString(2).replace(/0/g,'').length});}
let arr=[...cubes.values()].sort((u,v)=>v.pop-u.pop),seen=new Uint8Array(1<<L),hits=0,used=0,visits=0;
for(let {need1,free} of arr){used++;for(let sub=free;;sub=(sub-1)&free){let m=need1|sub;visits++;if(!seen[m]){seen[m]=1;hits++}if(!sub)break}
if(hits===seen.length-2)break}
let missing=[];for(let m=0;m<seen.length;m++)if(!seen[m])missing.push(m);
let alt=0;for(let j=1;j<n;j+=2)alt|=1<<(j-1);if(missing.length!==2||missing[0]!==0||missing[1]!==alt)throw Error('wrong exact coverage '+q+' '+missing.length);
return {q,wallCount:W.length,cubes:arr.length,used,visits,hits,missing}
}
return [3,5,7,11,13].map(test);})());
```

Results:

| q | distinct walls | distinct mask cubes | strict masks | missing masks (binary integer encoding) |
|---:|---:|---:|---:|---|
|3|61|23|30|0,21|
|5|281|69|510|0,341|
|7|813|145|8190|0,5461|
|11|3081|366|2097150|0,1398101|
|13|5201|513|33554430|0,22369621|

The q=13 code directly covers all but two of 2^25 masks; q=13 used 222 cubes and 989855744 finite mask visits. This is independent finite confirmation of the all-prime mathematical argument.

## 5. Scalar CRT properness bound and exceptions

The actual time t=1/2+r/P realizes phases e_i/2+i r/P since u_i≡i mod P and parity(u_i)=e_i. Distinct wall fractions a/(ni),b/(nj) have difference ≥1/(nij) if i≠j, and ≥1/(ni) if i=j. Hence adjacent distinct walls differ by at least 1/[n(n−1)(n−2)] for n≥6. Any open strict chamber therefore has an interior grid point r/P when P>n(n−1)(n−2). If an original strict witness happens to be a wall, continuity gives an adjacent strict chamber. Strictness for every nonexceptional mask then transfers exactly.

For all-zero parity, gcd(n,u_1,...,u_(n−1))≥2; for c=0 it is ≥q. These are finite-checking gcd clauses, not strict witness arguments. For alternating parity and c≠0, CRT gives u_i≡λi mod n with λ the odd representative of c modulo q, a unit. Then the direct rational time λ^{-1}/n has phases i/n, satisfying the required **closed** bound. Thus the finite properness statement is valid as scoped; it does not assert strictness for the alternating case or solve arbitrary shifted APs.
