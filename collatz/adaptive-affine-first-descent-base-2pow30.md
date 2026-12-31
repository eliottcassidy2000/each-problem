# Verified finite base through 2^30 by adaptive affine first descent

Extends [Euler's verified two-million base](https://github.com/eliottcassidy2000/each-problem/commit/d7e7bda2ddcb7c45dbc41aa4b5904e03f98631ca) and the [one-sided terminal-majority upper certificate](https://github.com/eliottcassidy2000/each-problem/commit/3b738d87e2ac348035a06aed1fa7f38d118e3ef8). The finite base below is an independent exact computational certificate of convergence on that finite interval, not a proof of the infinite conjecture or a claim of a record computational bound.

**Result.** Every positive n<=1,073,741,824=2^30 reaches 1. Rather than simulate every root, split the integer interval into low-bit cylinders until its least surviving representative first descends. 27,851,029 visited nodes account for the 1,071,741,824 roots above the existing 2,000,000 base; only 12,747,638 physical singleton roots require continuation after the depth-30 tree. Maximum first-descent clock in those continuations was 395 at 217740015. Eighty-eight continuations using BigInt avoid precision loss. Largest height observed in the safe-number part of continuations was 4349579494307156 (not a maximum over BigInt paths or discarded cylinders).

## Exact affine representation and induction

Shortcut parity words of depth k are constant on a residue class modulo p=2^k. On a positive cylinder with least element n in [B+1,N], store y=T^k(n) and a=3^(odd steps). Then
```
T^k(n+p j)=y+a j
```
for every j>=0. If y<n, the affine slope a/p is strictly <1 because the offset in T^k is nonnegative. Hence every root in the entire cylinder descends below its own start at step k, and we can count it without simulation. Otherwise divide into children with least root n+b p and value z=y+b a, b=0,1. Its next shortcut determines the new value and multiplier and the modulus doubles. At depth 30 each surviving cylinder contains just one root <=N; finish that trajectory until its first strict drop. Every root counted above B thus reaches a smaller positive integer. Strong induction from the already verified B gives convergence through N.

Here is the exact number of roots certified at each depth k of the tree (not including the final singleton continuations):
```
0 0
1 535870912
2 267935456
3 0
4 66983864
5 66983864
6 0
7 25118949
8 29305440
9 0
10 12559476
11 0
12 7849672
13 11120368
14 0
15 5658304
16 7784260
17 0
18 3928910
19 0
20 2710582
21 4111363
22 0
23 2253329
24 3259985
25 0
26 1739945
27 2494926
28 0
29 1324581
30 0
```
The tree-certified count plus 12747638 equals 1071741824. This exact prefix accounting is a first-drop certificate, not a parity-independence heuristic.

## Clock sharpening

With B'=2^30 now verified, all actual failures stay above B'. For y=2000i, values with i<=536870 are immediate convergers. Otherwise write L_i=ceil(log2(y/B')), which is nonnegative and can be evaluated by integer comparison. Exact (3B'+1)^200 < 2^317 B'^200 gives log2(3+1/B')<317/200. Any failing prefix of length u satisfies J_u >= (200/317)(u-L_i), so its majority credit >= (83u-400 L_i)/317. Choosing
```
u = ceil((400 L_i+317m+1)/83)
```
makes the credit strictly greater than m for every failing i and every finite m. The one-sided terminal bit from before therefore retains its soundness with both a shorter clock (coefficient 400/83≈4.819277 for L_i and 317/83≈3.819277 for m) and the larger verified base subtracted from the clock. The corresponding monotone upper measure still need not vanish. As a simple consequence the original atomic failure mass is at most 1/(2^30+1), without any density assumption. The limiting log-start coefficient of this height-only clock is 2/(2−log2 3), not log2(3)/(2−log2 3).

## Replay

The independent two-million base was verified by the peer's memoized path script and independently rerun; peak 78457189112. The following direct DFS checks the new interval. For k<=30 and a root <=N, the upper bound (3/2)^30*(N+1) is below 2^53/3, and a<=3^30<2^53, so all intermediate affine prefix arithmetic is exact. Continuing trajectories switch to BigInt before any unsafe 3*x+1. In particular no floating logarithms are used in the certificate.

```js
const B=2_000_000,N=2**30,H=30;
let nodes=0,leaves=0,cert=0,leafCount=0,maxT=0,maxRoot=0,peak=0,big=0,first=Array(H+1).fill(0);
function go(n,y,a,p,k){
 if(n>N)return;nodes++;
 if(y<n){let c=Math.floor((N-n)/p)+1;cert+=c;first[k]+=c;return}
 if(k===H){if(p<=N-n)throw Error("terminal not singleton");leafCount++;leaves++;let x=y,t=k;while(x>=n){if(x>Math.floor((Number.MAX_SAFE_INTEGER-1)/3)){let z=BigInt(x),m=BigInt(n);while(z>=m){z=z%2n?(3n*z+1n)/2n:z/2n;if(++t>10000)throw Error("timeout")}big++;x=Number(z);break}x=x%2?(3*x+1)/2:x/2;t++;if(t>10000||!Number.isSafeInteger(x))throw Error("timeout");peak=Math.max(peak,x)}if(t>maxT){maxT=t;maxRoot=n}cert++;return}
 for(let b=0;b<=1;b++){const nn=n+b*p,z=y+b*a;if(nn>N)continue;let o=z%2,zz=o?(3*z+1)/2:z/2,aa=o?3*a:a;if(!Number.isSafeInteger(zz)||!Number.isSafeInteger(aa))throw Error("unsafe");go(nn,zz,aa,2*p,k+1)}
}
go(B+1,B+1,1,1,0);if(cert!==N-B||nodes!==27851029||leaves!==12747638||maxT!==395||maxRoot!==217740015||big!==88)throw Error("coverage");
if((3n*2n**30n+1n)**200n>=2n**317n*(2n**30n)**200n)throw Error("clock");
```

The implementation was executed to completion, including all 88 arbitrary-precision continuations. It checks strict first descent only; no claim that the observed max first-descent time is a uniform stopping-time bound above the verified finite interval.
