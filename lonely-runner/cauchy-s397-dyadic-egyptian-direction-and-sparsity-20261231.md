# S397: the two directions of the dyadic Egyptian fraction ledger are different

Source: [S397 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-egyptian-q-bridge-s397.md), [actual stored coordinate table](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lrc_egyptian_q_bridge_s397.out). The reflection compares the forward divisor congruence for k/N to the table of the *reciprocal* 16/c. These are not interchangeable. We classify both at every dyadic precision and quantify why neither is an exact scalar observer for physical endpoint capacity.

## 1. Reciprocal direction: the table generalized

For 1<=c<2^a, the rational 2^a/c is >1. If it is a sum of two unit fractions, one denominator necessarily equals 1 (otherwise the sum is <=1). Thus
[
 2^a/c=1+1/b\quad\Longleftrightarrow\quad b=c/(2^a-c)\in\mathbb N.
]
Equivalently 2^a-c divides 2^a, so precisely c=2^a-2^j for j=0,...,a-1. Each is unique unordered, including two identical units at c=2^(a-1). These are the a split positions, and no others. At a=4 this proves exactly the archived {8,12,14,15} list. The position -1 mod 16 is the easiest case b=15, not a special property of the endpoint mask.

## 2. Forward direction: group return and all splitting counts

Reduce c/2^a to k/2^s with k odd, s>=1 and 1<=k<2^s. Set N=2^s. The usual identity (kb-N)(kc'-N)=N^2 follows by multiplying the two-unit equation; the factors are strictly positive. Therefore all possibilities arise from ordered divisors 2^(s+t),2^(s-t) of N^2, -s<=t<=s, subject to integrality of
[
 b=(2^s+2^{s+t})/k,\qquad c'=(2^s+2^{s-t})/k.
]
Negative t only exchanges the denominators. Since k is odd, these are integral iff 2^t=-1 mod k (using the multiplicative inverse for negative t). For k=1 every t works and there are s+1 unordered splits. For k>1, if no such exponent exists the number is zero; otherwise let e be the least positive return to -1. Its multiplicative order is 2e, and all returns are odd multiples of e. The exact unordered split count is
[
 \left\lfloor\frac{s+e}{2e}\right\rfloor
]
when e<=s (zero automatically otherwise).

The group condition is fully primary: for k product of odd prime powers, let o_i be the order of 2 mod each prime-power slot. A common -1 return exists iff all o_i are even and have the same positive v2(o_i). Reason: on each cyclic unit group the unique involution is -1; the exponent must be congruent to o_i/2 mod o_i. If those valuations differ the congruences conflict on the smaller dyadic precision. If equal, lcm(o_i)/2 is odd times each o_i/2, so all hold. Thus e=lcm(o_i)/2 in the compatible case. This retains the named prime slots rather than only the parity of the total order.

## 3. Exact density obstruction

For a given s, a split odd k<2^s lies among divisors of 2^e+1 for some 1<=e<=s (plus k=1). Hence the number C_s of split reduced numerators is at most sum_{e<=s} tau(2^e+1). For each epsilon>0 the standard elementary divisor bound tau(m)<=C_epsilon m^epsilon gives C_s<=2^{epsilon*s+O_epsilon(log s)}. For clarity the divisor bound follows by choosing a prime cutoff depending on epsilon: for primes above the cutoff, (a+1)<=p^{epsilon*a}; for each of finitely many smaller primes the ratio has finite supremum over a. Multiplying gives the claim. Summing C_s for s<=a proves that only 2^{o(a)} of all numerators c<2^a split. In particular the limiting proportion is zero, even in the forward direction.

Compare the physical n=16 endpoint theorem [THM-367](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-367-lrc-n16-dyadic-endpoint-count.md): for owner u=2^a with a>=3, *every* odd lower protector p has exactly u/4 protected endpoints (both signs). Yet among odd p<u, only 2^{o(a)} have a two-unit split of p/u. Thus the proposed splitability feature has exponentially vanishing prevalence in an entire physically identical capacity layer. Literal example u=32: p=3 and p=19 are both 3 mod16, with the same dyadic valuation and endpoint capacity 8, but 3/32 splits (2^1=-1 mod3), whereas 19/32 does not (least -1 time 9>5). Equal marginal capacity is not equal mask either; the example rules out deriving Egyptian splitability from that capacity.

## Exact replay

4095 odd reduced numerators with s=1..12 directly checked against the entire divisor bank of N^2 and the modular return formula. For s through 24 the divisor-union counting yields C_s and cumulative count among all c<2^s:
1 1 1
2 2 3
3 3 6
4 4 10
5 6 16
6 8 24
7 10 34
8 11 45
9 16 61
10 20 81
11 22 103
12 24 127
13 26 153
14 32 185
15 39 224
16 40 264
17 42 306
18 54 360
19 56 416
20 58 474
21 65 539
22 71 610
23 73 683
24 79 762

Reproduction:
```js
function modpow(e,k){let x=1%k;for(let i=0;i<e;i++)x=(2*x)%k;return x}
let cum=0;
for(let s=1;s<=24;s++){
 let N=2**s,found=new Set([1]);
 for(let e=1;e<=s;e++){let x=2**e+1;for(let d=1;d*d<=x;d+=2)if(x%d===0){
  if(d<N)found.add(d);if(x/d<N)found.add(x/d);
 }}
 cum+=found.size;console.log(s,found.size,cum);
 if(s<=12)for(let k=1;k<N;k+=2){
  let dcount=0;for(let i=s;i<=2*s;i++)if((N+2**i)%k===0&&(N+2**(2*s-i))%k===0)dcount++;
  let e=null;for(let j=1;j<=s;j++)if(modpow(j,k)===(k-1)%k){e=j;break}
  let pred=k===1?s+1:e===null?0:Math.floor((s+e)/(2*e));
  if(dcount!==pred||found.has(k)!==(dcount>0))throw Error("split");
 }
}
```

Three archive lenses: [S397 exact reciprocal table](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lrc_egyptian_q_bridge_s397.out), [S391 physical CRT endpoint leaf masks](https://github.com/eliottcassidy2000/each-problem/commit/27d0e49c739c986a81451206d1222507ee7173a2), [S384 primary marked compatibility](https://github.com/eliottcassidy2000/each-problem/commit/85d1124aed27180bdb32c8826498a89d9457b4ae). The divisor equality and physical covering inequality remain different. The arithmetic feature is now completely priced for dyadic two-unit fractions; no general LRC, Egyptian-fraction conjecture or endpoint-debt conservation theorem follows.
