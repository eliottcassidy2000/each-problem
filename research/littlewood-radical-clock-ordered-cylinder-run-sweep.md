# Exact time-ordered radical-clock cylinder sweep

Source: [December 22 radical-clock cylinder packing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_radical_clock_cylinder_packing/README.md). It bounds the number of sampled grid points in clean cylinders, regardless of order. Here the affine time order on each grid yields an exact maximum *consecutive* strided run without enumerating all q reduced numerators, using the same phase arrangement and a finite marked congruence bank.

Let q>1 coprime to ten, D=ord_rad(q)(10), A=10^D mod q, s=gcd(q,A-1), M=q/s>1. Write h=(A-1)/s, so gcd(h,M)=1. Every reduced numerator has unique u=r+si, 0<=r<s,0<=i<M, and gcd(r,q)=1 since rad(s)=rad(q). Multiplication by 10^D fixes r and sends the index i to
T_r(i)=A i+h r mod M.
The actual time order depends on the named residue r modulo M, not merely the phase occupancy. Euler's radical lifting lemma gives a single M-cycle for every reduced numerator.

Let C_L be the union of length-L 6/7 cylinders, B=10^L. Define K(q,L) as the maximum number of consecutive time-D samples remaining in C_L, over all reduced numerators. If the source's packing bound A(M,L)<M, this is finite.

## Exact ordered sweep

For each clean word w and each index i, the phase t=r/s gives grid point (i+t)/M in its cylinder iff
max(0,Mw-iB) <= B t < min(B,M(w+1)-iB).
Ignore empty intervals. Their sorted endpoint arrangement splits phase space into half-open cells [l/B,u/B) with the *same named* occupied index set I. At L>=ceil(log_10 M) there are at most two nonempty projected index intervals per cylinder, so O(2^L) endpoints. For smaller L keep the entire literal interval bank, size O(2^L(1+M/B)).

The phase cell permits integer r from ceil(s l/B) to ceil(s u/B)-1. Count unit r in that interval, and discard cells with none. For any nonempty cell and any run of length >=2, the first and next indices i,j both belong to I. Thus the actual seed residue r mod M must belong to the at most |I|² explicit set
R_I={ h^(-1)(j-A i) mod M : i,j in I }.
Conversely each candidate residue that occurs for at least one unit r in this phase cell determines the same transition permutation T on I. Its induced subgraph on I consists of disjoint paths (T is a single M-cycle and I is proper). Find the longest such path by a linear pass of successor memoization, and compare with the trivial one-hit case if I is nonempty. This yields the exact K, no heuristics or independence assumptions. A zero result means no reduced numerator has even one clean length-L prefix.

The existence query for a residue R uses only arithmetic, not a scan of r. Write r=R+M k. If gcd(R,M)>1 reject. Otherwise for each prime p|q not dividing M, forbid the single k congruence -R M^(-1) mod p. For each squarefree divisor d of the product of these primes, use inclusion-exclusion with count
floor((k_hi-k0)/d)-floor((k_lo-1-k0)/d), k0=-R M^(-1) mod d.
At d=1 use k0=0. This also handles no-candidate unit query (take modulus1). Thus the sweep can be run using a number of arithmetic operations bounded in terms of phase interval count, maximum |I|, and 2^omega(q), independent of the magnitude of s except via bit complexity. It can be slower than direct enumeration at small q; its value is separating the named grid order from the large denominator.

The result replaces k=A(M,L) by K(q,L) in the source's rational obstruction:
|x-u/q| >= 1/[q B 10^(K D)]
for a reduced u/q and any x with a 6/7-only fractional digit tape, under K<M. If the distance were smaller, the K+1 distinct strided samples at times jD, 0<=j<=K, would all have to lie in clean cylinders, by the source's endpoint separation 1/(qB). Contradiction. The case K=0 uses just the initial prefix. The factor q has not been dropped.

## Example and exact controls

For q=83349,s=189,M=441,D=6, the old unrestricted packing maxima L=1..7 are 89,18,4,2,2,2,2. Restricting to unit-compatible phase cells gives occupancies 89,18,4,2,1,1,0. The exact *ordered* maxima are 4,2,2,1,1,1,0. In particular L=4 yields exponent L+KD=10, rather than the old16. L=7 yields exponent7, agreeing with the direct numerator census without performing a full q scan. This particular q was already known to have maximal actual run six; the new contribution is an indexed certificate method.

Exact replay compared the ordered sweep with all reduced numerator runs for 228 cases q<=2000 and L=1..4, and separately all seven rows at q83349. The CRT unit-count formula was checked against 4,668 independent interval/residue counts. Here is a self-contained small-integer replay (all products used in the tested range are safely exact; use BigInt for arbitrary large inputs).

```js
function gcd(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a}
function inverse(a,m){if(m===1)return 0;let r=m,s=(a%m+m)%m,x=0,y=1;while(s){let k=Math.floor(r/s);[r,s]=[s,r-k*s];[x,y]=[y,x-k*y]}if(r!==1)throw Error("inverse");return (x%m+m)%m}
function factors(n){let a=[];for(let p=2;p*p<=n;p++)if(n%p===0){a.push(p);while(n%p===0)n/=p}if(n>1)a.push(n);return a}
function unitCount(l,r,R,M,ps){
 if(l>r||gcd(R,M)>1)return 0;
 let lo=Math.ceil((l-R)/M),hi=Math.floor((r-R)/M),sum=0,ds=[[1,1]];
 for(let p of ps)if(M%p)ds.push(...ds.map(([d,e])=>[d*p,-e]));
 for(let [d,e] of ds){let k=((-R*inverse(M,d))%d+d)%d;sum+=e*(Math.floor((hi-k)/d)-Math.floor((lo-1-k)/d))}
 return sum;
}
function powmod(a,e,q){let x=1n,a0=BigInt(a),q0=BigInt(q);for(let k=BigInt(e);k;k>>=1n,a0=a0*a0%q0)if(k&1n)x=x*a0%q0;return Number(x)}
function setup(q){
 let ps=factors(q),rad=ps.reduce((a,b)=>a*b,1),D=1,x=10%rad;
 while(x!==1){x=10*x%rad;D++}
 let A=powmod(10,D,q),s=gcd(q,A-1);return {q,ps,D,A,s,M:q/s}
}
function sweep(o,L){
 let {q,s,D,M,A,ps}=o,B=10**L,h=(A-1)/s,hiinv=inverse(h,M),ws=[0];
 for(let j=0;j<L;j++)ws=ws.flatMap(w=>[w*10+6,w*10+7]);
 let E=new Map([[0,[]],[B,[]]]);
 function ev(t,i,d){if(!E.has(t))E.set(t,[]);E.get(t).push([i,d])}
 for(let w of ws){
  let lo=M*w,hi=M*(w+1);
  for(let i=Math.floor(lo/B);i<=Math.floor((hi-1)/B);i++){
   let l=Math.max(0,lo-i*B),r=Math.min(B,hi-i*B);if(l<r){ev(l,i,1);ev(r,i,-1)}
  }
 }
 let P=[...E.keys()].sort((a,b)=>a-b),I=new Map,max=0,occ=0;
 for(let a=0;a<P.length-1;a++){
  let lo=P[a],hi=P[a+1];
  for(let [i,d] of E.get(lo)){let n=(I.get(i)||0)+d;if(n)I.set(i,n);else I.delete(i)}
  let ids=[...I.keys()];if(!ids.length)continue;
  let l=Math.ceil(s*lo/B),r=Math.ceil(s*hi/B)-1;
  if(!unitCount(l,r,0,1,ps))continue;
  occ=Math.max(occ,ids.length);max=Math.max(max,1);
  let R=new Set;for(let i of ids)for(let j of ids)R.add((((j-A*i)%M+M)%M*hiinv)%M);
  for(let z of R){
   if(!unitCount(l,r,z,M,ps))continue;
   let succ=i=>(A*i+h*z)%M,memo=new Map;
   for(let i of ids){
    let t=i,stack=[];while(I.has(t)&&!memo.has(t)){stack.push(t);t=succ(t);if(stack.length>M)throw Error("full clean grid")}
    let k=memo.get(t)||0;while(stack.length)memo.set(stack.pop(),++k);max=Math.max(max,k);
   }
  }
 }return {occ,max}
}
function direct(o,L){
 let {q,M,A}=o,max=0,B=10**L;
 function clean(u){let w=Math.floor(B*u/q);return String(w).length===L&&/^[67]+$/.test(String(w))}
 for(let u=1;u<q;u++)if(gcd(u,q)===1){
  let k=0,v=u;while(clean(v)){k++;v=A*v%q;if(k>=M)return M}max=Math.max(max,k);
 }return max;
}
let count=0;
for(let q=3;q<=2000;q+=2){if(gcd(q,10)!==1)continue;let o=setup(q);if(o.M===1)continue;
 for(let L=1;L<=4;L++){let t=sweep(o,L);if(t.max!==direct(o,L))throw Error("mismatch");count++}
}
console.log(count,Array.from({length:7},(_,j)=>sweep(setup(83349),j+1)));
```

Three archive roots: [Ferrers rigidity of Busch seams](https://github.com/eliottcassidy2000/math/commit/13fc6fc910bc80dc7058f48e0436a520174369ff), [missing affine slot in Lonely Runner](https://github.com/eliottcassidy2000/math/commit/342f0c8753576b7e7ae4e9d0a20673cdbbc02d53), [named signed-table receipts](https://github.com/eliottcassidy2000/math/commit/b12a90ab7806d1e2d9141a5035d05c3af1571640). The exact occupancy strata theorem from the previous pass uses rigid column sets; here the actual transition among those named grid indices rules out a consecutive run even where a phase has two hits. Lagrange's named deletion mask and Gauss's ordered physical clock give the same methodological lesson. This improves the sufficient exclusion threshold for rational approximants; their actual availability for pi remains open.
