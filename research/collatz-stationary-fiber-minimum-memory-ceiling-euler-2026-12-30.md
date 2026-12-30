# Stationary fiber minimum yields a sharper finite-memory Collatz obstruction

For the physical odd-unit inverse potential, extend the [finite-memory stationary obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1e432107ff5e02ad49d52ec8c7b44910160e8d09) and the [17-trit .90 certificate](https://github.com/eliottcassidy2000/each-problem/commit/88c573bab0884474abd70e4dbec05888b0799dbf). No upper bound for the physical ancestor growth exponent is claimed.

**Theorem.** Put q=2^(-s), alpha=3^(s-1)q/(1-q). Let pi be the stationary unit distribution of w -> (3w+1)/2^a with geometric delay (1-q)q^(a-1). On residues mod 3^L write pi_L. For any all-delay nonzero nonnegative potential constant modulo 3^k, for every L>=k,

    alpha^L B(k,L) >= 1,
    B(k,L) = 3^(L-k) sum_{r mod 3^k, 3∤r} min_{v≡r mod 3^k} pi_L(v).

This is strictly more informative than a total-variation test in the examples below. In particular, **no k<=10 potential exists for .942<=s<=1**, even using every positive inverse delay. This is a rigorous finite-memory certificate exclusion, not an exclusion of larger memory or of the physical exponent. The finite alphabet ceiling near .999986738 for A=18 is a separate restriction.

Proof: normalize the potential to Haar probability mu. The peer's exact branch change of variables gives mu <= alpha P mu. Iterate L times. Contraction modulo 3^L gives P^L mu = pi_L on that finite quotient, independently of starting measure. Since mu is uniform inside each marked fiber, its individual lift masses are bounded above by alpha^L times the least stationary mass of that fiber. Sum those upper bounds to obtain the necessary condition. Indeed B is precisely the maximum mass of a level-k density pointwise dominated by pi_L. As L increases, B cannot increase: each parent mass is a sum of three child masses, and the minimum of the sum is at least the sum of the separate minima bound. Equivalently, the minimum density over a larger lift bank decreases. For fixed L, this is an exact optimization of the pointwise domination constraint alone, not necessarily sufficient for the original one-step inequalities.

## Linear-time stationary computation

At level h, let N=3^h and ord=2N/3. Enumerate all units v_j=2^j mod N. This is one cycle because 2 is primitive modulo powers of 3 (LTE, or induct from ord_9(2)=6). Set A_j=pi_(h-1)((v_j-1)/3) when v_j≡1 mod3 and (v_j-1)/3 is a unit, else zero. The geometric delay identity gives

    p_{j-1}=(1-q) A_j + q p_j

with cyclic indices and p_j=pi_h(v_j). The unique solution is obtained by one cyclic geometric summation followed by one descending pass. At h=1 the two masses at 1 and 2 are q/(1+q), 1/(1+q). Thus exact rational arithmetic or directed fixed-point intervals give a full finite level in O(3^h) arithmetic operations, without enumerating delay words. The same pass gives the exact fiber defect if absolute differences are retained instead of minima.

At s=.95,k=10,L=12 the floating estimate of B is .7546716146; the integer upper bound is .754671617083107. alpha^L B<.911. For the interval [.942,1] the code below partitions into 29 closed intervals of width .002, certifies every one, and the largest upper bound for alpha^L B is less than .992. The exact comparisons use integer powers, not floating precision.

## Replay (JavaScript, executed)

For each interval [lo/1000,hi/1000], bracket q from below at hi and above at lo, and 3^(s-1) from above at hi. The integer upper recurrence uses (1-q_lower)A_upper+q_upper*p_upper, rounded up. Initialize the unknown cyclic entry by 1 (always a probability upper bound). Every descending pass remains an upper bound on the actual corresponding entry; no convergence assumption is used. After at least 100 warm-up steps store the next pass. All stored entries fit signed 64 bits. The final comparisons are exact BigInt. Ceiling at .942 applies to all smaller memory sizes since a lower-memory potential also has ten-trit memory.

```js
function replay(lo,hi,k=10,L=12){
const Q=10000000000n,M=1000000000000000n,d=1000n;let ceil=(a,b)=>(a+b-1n)/b;
function bracket(r,p){let l=0n,u=Q;while(u-l>1n){let x=(l+u)/2n;if(x**d*p<=Q**d*r)l=x;else u=x}return[l,u]}
let [ql,]=bracket(1n,2n**BigInt(hi)),[,qu]=bracket(1n,2n**BigInt(lo)),[,bu]=bracket(1n,3n**(d-BigInt(hi)));
let p=[0n,ceil(M*qu,Q+qu),ceil(M*Q,Q+ql)];
for(let h=2;h<=L;h++){let n=3**h,m=n/3,ord=2*m,a=new BigInt64Array(ord),rs=new Int32Array(ord),v=1;for(let j=0;j<ord;j++){rs[j]=v;if(v%3===1&&(v-1)/3%3)a[j]=p[(v-1)/3];v=v*2%n}let t=M;for(let repeat=0;repeat<Math.ceil(100/ord);repeat++)for(let j=ord-1;j>=0;j--)t=ceil((Q-ql)*a[j]+qu*t,Q);let P=new BigInt64Array(n);for(let j=ord-1;j>=0;j--){P[rs[j]]=t;t=ceil((Q-ql)*a[j]+qu*t,Q)}p=P}
let m=3**k,n=3**L,mins=new BigInt64Array(m).fill(M);for(let r=1;r<n;r++)if(r%3&&p[r]<mins[r%m])mins[r%m]=p[r];let B=0n;for(let r=1;r<m;r++)if(r%3)B+=mins[r];B*=BigInt(n/m);let num=bu*qu,den=Q*(Q-qu);return {lo,hi,upper: Number(B)/Number(M)*(Number(num)/Number(den))**L,exact:B*num**BigInt(L)<M*den**BigInt(L)}}
const rows=[];
for(let i=942;i<1000;i+=2) rows.push(replay(i,i+2));
if(!rows.every(x=>x.exact))throw Error("failed");
console.log(rows);
```

The 18-delay integration ceiling cited above is from alpha_A=(1/3)sum_{a=1}^A(3/2^a)^s. At s=1 it is 1-2^-A. The near-one root is numerical only; the .942 finite-memory exclusion uses the exact directed replay.

## Next target

For k large, choose L adaptively, retaining the rarest physical lift rather than its total TV contribution. The negative fixed-point concentration result is complementary: a high-mass cylinder prevents bounded critical density, whereas low-mass lift minima obstruct any finite-memory uniform refill. Neither addresses convergence of every positive root.
